import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Email extends Document {
  @Prop({ index: true, required: true })
  accountId: string;

  @Prop({ index: true, required: true })
  folder: string;

  @Prop({ required: true })
  uid: number;

  @Prop()
  messageId: string;

  // Explicitly declare type as Object for headers
  @Prop({ type: Object, default: {} })
  headers: Record<string, any>;

  @Prop()
  subject: string;

  // 'from' and 'to' are arrays of objects from mailparser
  @Prop({ type: Array, default: [] })
  from: { name?: string; address?: string }[];

  @Prop({ type: Array, default: [] })
  to: { name?: string; address?: string }[];

  @Prop()
  date: Date;

  @Prop({ type: [String], default: [] })
  flags: string[];

  @Prop({ type: String })
  bodyText: string;

  @Prop({ type: String })
  bodyHtml: string;
}

export const EmailSchema = SchemaFactory.createForClass(Email);
