import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { ReadingListController } from './reading-list.controller.js';
import { ReadingListService } from './reading-list.service.js';

@Module({
  imports: [AuthModule],
  controllers: [ReadingListController],
  providers: [ReadingListService],
})
export class ReadingListModule {}
