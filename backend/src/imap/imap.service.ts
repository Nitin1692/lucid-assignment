import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MailAccount } from './schemas/mail-account.schema';
import { Email } from './schemas/email.schema';
import { ImapFlow } from 'imapflow';
import { Queue, Worker, Job } from 'bullmq';
import IORedis from 'ioredis';
import { simpleParser } from 'mailparser';
import * as dns from 'dns/promises';

interface PoolEntry {
    client: ImapFlow;
    locks: number;
    paused: boolean;
}

@Injectable()
export class ImapService {
    private readonly logger = new Logger(ImapService.name);
    private pool = new Map<string, PoolEntry>();

    private connection = new IORedis(process.env.REDIS_URL || 'rediss://red-d30p6kfdiees7386s930:LT7P6CUqHEEbUsZAFat46mL65yYk0Ghk@singapore-keyvalue.render.com:6379', {
        maxRetriesPerRequest: null,
    });
    private imapQueue: Queue;
    private imapWorker: Worker;

    constructor(
        @InjectModel(MailAccount.name) private accountModel: Model<MailAccount>,
        @InjectModel(Email.name) private emailModel: Model<Email>,
    ) {
        this.imapQueue = new Queue('imap', { connection: this.connection });

        this.imapWorker = new Worker(
            'imap',
            async (job: Job<{ accountId: string }> | undefined) => {
                if (!job?.data) return;
                await this.processJob(job);
            },
            { connection: this.connection, concurrency: 2 },
        );

        this.imapWorker.on('failed', (job, err) =>
            this.logger.error(`Job ${job?.id} failed: ${err.message}`),
        );
    }

    async createAccount(dto: any) {
        const acc = new this.accountModel(dto);
        return acc.save();
    }

    async listAccounts() {
        return this.accountModel.find().lean();
    }

    async connectAccount(accountId: string) {
        const account = await this.accountModel.findById(accountId);
        if (!account) throw new Error('Account not found');
        if (this.pool.has(accountId)) return { ok: true, msg: 'Already connected' };

        const cfg: any = {
            host: account.host,
            port: account.port,
            secure: !!account.secure,
            auth:
                account.authType === 'OAUTH2' && account.oauth2
                    ? { user: account.user, accessToken: account.oauth2.accessToken }
                    : { user: account.user, pass: account.pass },
            logger: false,
        };

        const client = new ImapFlow(cfg);
        client.on('error', err => this.logger.error('IMAP client error', err));
        await client.connect();

        this.pool.set(accountId, { client, locks: 0, paused: false });
        return { ok: true };
    }

    async enqueueSync(accountId: string) {
        await this.imapQueue.add(
            'sync',
            { accountId },
            { attempts: 3, backoff: { type: 'exponential', delay: 60000 } },
        );
        return { ok: true, queued: true };
    }

    async pauseSync(accountId: string) {
        const entry = this.pool.get(accountId);
        if (!entry) throw new Error('Not connected');
        entry.paused = true;
        return { ok: true };
    }

    async resumeSync(accountId: string) {
        const entry = this.pool.get(accountId);
        if (!entry) throw new Error('Not connected');
        entry.paused = false;
        return { ok: true };
    }

    async getEmails(accountId: string, limit = 100, skip = 0) {
    return this.emailModel
        .aggregate([
        { $match: { accountId } },
        { $sort: { date: -1 } },
        { $skip: skip },
        { $limit: limit },
        ])
        .allowDiskUse(true);  // ⚠ this enables disk-based sorting
    }

    private async processJob(job: Job<{ accountId: string }>) {
        const { accountId } = job.data;
        const entry = this.pool.get(accountId);
        if (!entry || entry.paused) return;

        const client = entry.client;

        try {
            const mailboxes = await client.list(); // await Promise to get array
            for (const mailbox of mailboxes) {
                await client.mailboxOpen(mailbox.path);

                for await (const message of client.fetch('1:*', { envelope: true, source: true, flags: true })) {
                    const parsed = await simpleParser(message.source);

                    await this.emailModel.updateOne(
                        { accountId, uid: message.uid },
                        {
                            accountId,
                            folder: mailbox.path,
                            uid: message.uid,
                            messageId: parsed.messageId,
                            headers: parsed.headers,
                            subject: parsed.subject,
                            from: parsed.from?.value,
                            to: parsed.to?.value,
                            date: parsed.date,
                            flags: message.flags ? Array.from(message.flags) : [],
                            bodyText: parsed.text,
                            bodyHtml: parsed.html,
                        },
                        { upsert: true },
                    );

                    // Example: domain check stub
                    const domain = parsed.from?.value[0]?.address?.split('@')[1];
                    if (domain) {
                        try {
                            await dns.lookup(domain);
                        } catch {
                            // ignore
                        }
                    }
                }
            }
        } catch (err) {
            this.logger.error(`Error processing account ${accountId}: ${err.message}`);
            throw err;
        }
    }
}
