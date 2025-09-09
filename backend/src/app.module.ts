import { MongooseModule } from '@nestjs/mongoose';
import { ImapModule } from './imap/imap.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { SearchModule } from './search/search.module';
import { Module } from '@nestjs/common';


@Module({
imports: [
MongooseModule.forRoot('mongodb+srv://nj5930595:YCORpV7AMRZF3soD@fomofactory.kas6lb3.mongodb.net/',{dbName: 'lucid'}),
ImapModule,
AnalyticsModule,
SearchModule,
],
})
export class AppModule {}