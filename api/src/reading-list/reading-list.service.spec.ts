import { NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { ReadingListService } from './reading-list.service.js';

describe('ReadingListService', () => {
  const prisma = {
    book: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
    },
    readingListItem: {
      createMany: vi.fn(),
      deleteMany: vi.fn(),
      findMany: vi.fn(),
    },
  };
  let service: ReadingListService;

  beforeEach(() => {
    vi.clearAllMocks();
    service = new ReadingListService(prisma as unknown as PrismaService);
  });

  it('merges unique guest books without replacing existing account books', async () => {
    const savedBooks = [{ id: 1 }, { id: 2 }];
    prisma.book.findMany.mockResolvedValue([{ id: 1 }, { id: 2 }]);
    prisma.readingListItem.findMany.mockResolvedValue(
      savedBooks.map((book) => ({ book })),
    );

    await expect(service.merge('user-1', [1, 1, 2])).resolves.toEqual(
      savedBooks,
    );
    expect(prisma.readingListItem.createMany).toHaveBeenCalledWith({
      data: [
        { userId: 'user-1', bookId: 1 },
        { userId: 'user-1', bookId: 2 },
      ],
      skipDuplicates: true,
    });
  });

  it('rejects unknown books without writing a partial list', async () => {
    prisma.book.findMany.mockResolvedValue([{ id: 1 }]);

    await expect(service.merge('user-1', [1, 99])).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(prisma.readingListItem.createMany).not.toHaveBeenCalled();
  });
});
