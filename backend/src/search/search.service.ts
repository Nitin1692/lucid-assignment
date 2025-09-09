import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Email } from '../imap/schemas/email.schema';

@Injectable()
export class SearchService {
  constructor(@InjectModel(Email.name) private emailModel: Model<Email>) {
    // Ensure text index exists on subject, bodyText, bodyHtml
    this.emailModel.collection.createIndex(
      { subject: 'text', bodyText: 'text', bodyHtml: 'text' },
      { name: 'email_text_index' },
    ).catch(err => console.error('Failed to create text index', err));
  }

  /**
   * Index an email (optional if using MongoDB text index, MongoDB automatically indexes the fields)
   */
  async indexEmail(email: Email) {
    // You can update a specific email document if needed
    await this.emailModel.updateOne(
      { _id: email._id },
      { $set: { subject: email.subject, bodyText: email.bodyText, bodyHtml: email.bodyHtml } },
      { upsert: true },
    );
    return true;
  }

  /**
   * Search emails by a text query with optional pagination
   */
  async search(query: string, limit = 50, skip = 0) {
    return this.emailModel
      .find({ $text: { $search: query } }, { score: { $meta: 'textScore' } })
      .sort({ score: { $meta: 'textScore' } })
      .skip(skip)
      .limit(limit)
      .lean();
  }
}
