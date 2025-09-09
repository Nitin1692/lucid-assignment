import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class MailAccount extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  host: string;

  @Prop({ required: true })
  port: number;

  @Prop({ default: false })
  secure: boolean;

  @Prop({ required: true, enum: ['PLAIN', 'LOGIN', 'OAUTH2'] })
  authType: 'PLAIN' | 'LOGIN' | 'OAUTH2';

  @Prop()
  user?: string;

  @Prop()
  pass?: string;

  // Explicitly declare type as Object for Mongoose
  @Prop({ type: Object, default: null })
  oauth2?: {
    accessToken: string;
    refreshToken?: string;
    clientId?: string;
    clientSecret?: string;
  };
}

export const MailAccountSchema = SchemaFactory.createForClass(MailAccount);
