import { Module, Global } from '@nestjs/common';
import { ImapService } from './imap.service';
import { ImapController } from './imap.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { MailAccount, MailAccountSchema } from './schemas/mail-account.schema';
import { Email, EmailSchema } from './schemas/email.schema';
import { AnalyticsModule } from '../analytics/analytics.module';
import { SearchModule } from '../search/search.module';


@Global()
@Module({
imports: [
MongooseModule.forFeature([
{ name: MailAccount.name, schema: MailAccountSchema },
{ name: Email.name, schema: EmailSchema },
]),
AnalyticsModule,
SearchModule,
],
providers: [ImapService],
controllers: [ImapController],
exports: [ImapService],
})
export class ImapModule {}