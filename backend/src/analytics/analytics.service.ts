import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Email } from '../imap/schemas/email.schema';
import * as dns from 'dns/promises';

@Injectable()
export class AnalyticsService {
  constructor(@InjectModel(Email.name) private emailModel: Model<Email>) {}

  /**
   * Process a single email for analytics
   */
  async processEmail(email: Email) {
    const fromAddress = email.from?.[0]?.address || '';
    const domain = fromAddress.split('@')[1] || null;

    // Calculate time delta
    const timeDelta = email.date ? Date.now() - new Date(email.date).getTime() : null;

    // Determine ESP by domain (simplified, can expand)
    const espMap: Record<string, string> = {
      'gmail.com': 'Google',
      'yahoo.com': 'Yahoo',
      'outlook.com': 'Microsoft',
    };
    const esp = domain && espMap[domain.toLowerCase()] ? espMap[domain.toLowerCase()] : 'Unknown';

    // Check mail server (DNS MX lookup)
    let mxRecords: string[] = [];
    try {
      if (domain) {
        const records = await dns.resolveMx(domain);
        mxRecords = records.map(r => r.exchange);
      }
    } catch (err) {
      mxRecords = [];
    }

    return {
      domain,
      esp,
      timeDelta,
      mxRecords,
    };
  }

  /**
   * Process all emails for a given accountId and return aggregated analytics
   */
  async aggregateAnalytics(accountId: string) {
    const emails = await this.emailModel.find({ accountId }).lean();

    const analytics = await Promise.all(
      emails.map(email => this.processEmail(email))
    );

    // Aggregate: count by ESP
    const espStats: Record<string, number> = {};
    analytics.forEach(a => {
      const esp = a.esp || 'Unknown';
      espStats[esp] = (espStats[esp] || 0) + 1;
    });

    return {
      totalEmails: emails.length,
      espStats,
      emails: analytics, // optionally return per-email analytics
    };
  }
}
