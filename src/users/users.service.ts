import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUserDto) {
    try {
      return await this.prisma.user.create({ data: dto });
    } catch (e: any) {
      if (e.code === 'P2002')
        throw new ConflictException('Email already exists');
      throw e;
    }
  }

  findAll() {
    return this.prisma.user.findMany({ orderBy: { id: 'desc' } });
  }

  getHistory(userId: number) {
    return this.prisma.borrow.findMany({
      where: { userId },
      orderBy: { borrowDate: 'desc' },
      include: { book: true },
    });
  }
}
