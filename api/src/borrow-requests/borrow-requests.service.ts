import { Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { calculateFine } from './fine-calculator.js';

const LOAN_PERIOD_DAYS = 14;
const FINE_RATE_PER_DAY = 10;
const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, bookId: number) {
    const book = await this.prisma.book.findUnique({
      where: { id: bookId },
      select: { id: true },
    });
    if (!book) {
      throw new NotFoundException(`Book ${bookId} not found`);
    }

    const requestedAt = new Date();
    const dueDate = new Date(
      requestedAt.getTime() + LOAN_PERIOD_DAYS * MILLISECONDS_PER_DAY,
    );
    return this.prisma.borrowRequest.create({
      data: { userId, bookId, requestedAt, dueDate },
      include: {
        book: { select: { id: true, title: true, author: true, isbn: true } },
      },
    });
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      orderBy: { requestedAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, email: true } },
        book: { select: { id: true, title: true, author: true, isbn: true } },
      },
    });
  }

  async updateStatus(id: string, status: BorrowStatus, returnDate?: string) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
      select: { id: true, dueDate: true },
    });
    if (!request) {
      throw new NotFoundException(`Borrow request ${id} not found`);
    }

    const data =
      status === BorrowStatus.RETURNED
        ? (() => {
            const returnedAt = returnDate ? new Date(returnDate) : new Date();
            return {
              status,
              returnDate: returnedAt,
              fineAmount: calculateFine(
                request.dueDate,
                returnedAt,
                FINE_RATE_PER_DAY,
              ),
            };
          })()
        : { status };

    return this.prisma.borrowRequest.update({
      where: { id },
      data,
      include: {
        user: { select: { id: true, name: true, email: true } },
        book: { select: { id: true, title: true, author: true, isbn: true } },
      },
    });
  }
}
