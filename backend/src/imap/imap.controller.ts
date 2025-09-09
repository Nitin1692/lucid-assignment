import { Controller, Post, Body, Get, Param, Patch, UsePipes, ValidationPipe, Logger, Query } from '@nestjs/common';
import { ImapService } from './imap.service';
import { CreateAccountDto } from './dtos/create-account.dto';

@Controller('imap')
export class ImapController {
    private readonly logger = new Logger(ImapController.name);

    constructor(private readonly imapService: ImapService) { }

    // ----------------------
    // Create a new email account
    // ----------------------
    @Post('accounts')
    @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    async createAccount(@Body() dto: CreateAccountDto) {
        try {
            const account = await this.imapService.createAccount(dto);
            return { ok: true, data: account };
        } catch (err) {
            this.logger.error('Failed to create account', err);
            return { ok: false, error: err.message };
        }
    }

    // ----------------------
    // List all accounts
    // ----------------------
    @Get('accounts')
    async listAccounts() {
        try {
            const accounts = await this.imapService.listAccounts();
            return { ok: true, data: accounts };
        } catch (err) {
            this.logger.error('Failed to list accounts', err);
            return { ok: false, error: err.message };
        }
    }

    // ----------------------
    // Connect to an IMAP account
    // ----------------------
    @Post('connect/:accountId')
    async connect(@Param('accountId') accountId: string) {
        try {
            const result = await this.imapService.connectAccount(accountId);
            return { ok: true, data: result };
        } catch (err) {
            this.logger.error('Failed to connect account', err);
            return { ok: false, error: err.message };
        }
    }

    // ----------------------
    // Enqueue background sync job
    // ----------------------
    @Post('sync/:accountId')
    async enqueueSync(@Param('accountId') accountId: string) {
        try {
            const result = await this.imapService.enqueueSync(accountId);
            return { ok: true, data: result };
        } catch (err) {
            this.logger.error('Failed to enqueue sync', err);
            return { ok: false, error: err.message };
        }
    }

    // ----------------------
    // Pause sync
    // ----------------------
    @Patch('pause/:accountId')
    async pauseSync(@Param('accountId') accountId: string) {
        try {
            const result = await this.imapService.pauseSync(accountId);
            return { ok: true, data: result };
        } catch (err) {
            this.logger.error('Failed to pause sync', err);
            return { ok: false, error: err.message };
        }
    }

    // ----------------------
    // Resume sync
    // ----------------------
    @Patch('resume/:accountId')
    async resumeSync(@Param('accountId') accountId: string) {
        try {
            const result = await this.imapService.resumeSync(accountId);
            return { ok: true, data: result };
        } catch (err) {
            this.logger.error('Failed to resume sync', err);
            return { ok: false, error: err.message };
        }
    }

    // ----------------------
    // Optional: Get synced emails for an account
    // ----------------------
    @Get('emails/:accountId')
    async getEmails(
        @Param('accountId') accountId: string,
        @Query('page') page = '1',
        @Query('limit') limit = '50',
    ) {
        const pageNum = Number(page);
        const limitNum = Number(limit);
        const skip = (pageNum - 1) * limitNum;

        const emails = await this.imapService.getEmails(accountId, limitNum, skip);
        return { ok: true, data: emails };
    }

}
