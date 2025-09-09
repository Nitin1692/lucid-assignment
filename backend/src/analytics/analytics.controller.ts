import { Controller, Get, Param } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  /**
   * Get analytics for a specific account
   */
  @Get(':accountId')
  async getAnalytics(@Param('accountId') accountId: string) {
    try {
      const data = await this.analyticsService.aggregateAnalytics(accountId);
      return { ok: true, data };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }
}
