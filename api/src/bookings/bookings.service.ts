import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, data: CreateBookingDto) {
    if (data.startTime >= data.endTime) {
      throw new BadRequestException('startTime must be earlier than endTime');
    }

    const space = await this.prisma.space.findUnique({
      where: { id: data.spaceId },
      select: { id: true, isActive: true },
    });
    if (!space) {
      throw new NotFoundException(`Space ${data.spaceId} not found`);
    }
    if (!space.isActive) {
      throw new ConflictException('This space is not available');
    }

    const date = new Date(`${data.date}T00:00:00.000Z`);
    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: data.spaceId,
        date,
        status: { not: BookingStatus.CANCELLED },
        startTime: { lt: data.endTime },
        endTime: { gt: data.startTime },
      },
      select: { id: true },
    });
    if (conflict) {
      throw new ConflictException('This space is already booked for that time');
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: data.spaceId,
        date,
        startTime: data.startTime,
        endTime: data.endTime,
      },
      include: { space: true },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
      include: {
        user: { select: { id: true, name: true, email: true } },
        space: { select: { id: true, name: true, capacity: true } },
      },
    });
  }
}
