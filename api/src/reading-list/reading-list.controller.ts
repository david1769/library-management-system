import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AddReadingListBookDto } from './dto/add-reading-list-book.dto.js';
import { MergeReadingListDto } from './dto/merge-reading-list.dto.js';
import { ReadingListService } from './reading-list.service.js';

interface AuthenticatedRequest extends Request {
  user: { id: string };
}

@Controller('reading-list')
@UseGuards(JwtAuthGuard)
export class ReadingListController {
  constructor(private readonly readingListService: ReadingListService) {}

  @Get()
  findAll(@Req() request: AuthenticatedRequest) {
    return this.readingListService.findAll(request.user.id);
  }

  @Post('merge')
  merge(
    @Req() request: AuthenticatedRequest,
    @Body() data: MergeReadingListDto,
  ) {
    return this.readingListService.merge(request.user.id, data.bookIds);
  }

  @Post()
  add(
    @Req() request: AuthenticatedRequest,
    @Body() data: AddReadingListBookDto,
  ) {
    return this.readingListService.add(request.user.id, data.bookId);
  }

  @Delete(':bookId')
  remove(
    @Req() request: AuthenticatedRequest,
    @Param('bookId', ParseIntPipe) bookId: number,
  ) {
    return this.readingListService.remove(request.user.id, bookId);
  }

  @Delete()
  clear(@Req() request: AuthenticatedRequest) {
    return this.readingListService.clear(request.user.id);
  }
}
