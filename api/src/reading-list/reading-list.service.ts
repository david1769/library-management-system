import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ReadingListService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId: string) {
    const items = await this.prisma.readingListItem.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
      include: { book: { include: { genre: true } } },
    });
    return items.map(({ book }) => book);
  }

  async merge(userId: string, bookIds: number[]) {
    const uniqueBookIds = [...new Set(bookIds)];
    const existingBooks = await this.prisma.book.findMany({
      where: { id: { in: uniqueBookIds } },
      select: { id: true },
    });
    const existingBookIds = new Set(existingBooks.map(({ id }) => id));
    const missingBookIds = uniqueBookIds.filter(
      (bookId) => !existingBookIds.has(bookId),
    );
    if (missingBookIds.length > 0) {
      throw new NotFoundException(
        `Books not found: ${missingBookIds.join(', ')}`,
      );
    }

    if (uniqueBookIds.length > 0) {
      await this.prisma.readingListItem.createMany({
        data: uniqueBookIds.map((bookId) => ({ userId, bookId })),
        skipDuplicates: true,
      });
    }

    return this.findAll(userId);
  }

  async add(userId: string, bookId: number) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book) {
      throw new NotFoundException(`Book ${bookId} not found`);
    }

    await this.prisma.readingListItem.createMany({
      data: [{ userId, bookId }],
      skipDuplicates: true,
    });
    return this.findAll(userId);
  }

  async remove(userId: string, bookId: number) {
    await this.prisma.readingListItem.deleteMany({
      where: { userId, bookId },
    });
    return this.findAll(userId);
  }

  async clear(userId: string) {
    await this.prisma.readingListItem.deleteMany({ where: { userId } });
    return [];
  }
}
