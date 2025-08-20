import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma';

@Injectable()
export class BorrowService {
  private readonly logger = new Logger(BorrowService.name);

  constructor(private prisma: PrismaService) {}

  async borrowBook(userId: number, bookId: number) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });

    if (!book) throw new NotFoundException('Kitob topilmadi');
    if (!book.isAvailable)
      throw new BadRequestException('Kitob hozirda mavjud emas');

    const borrow = await this.prisma.borrow.create({
      data: {
        userId,
        bookId,
        borrowDate: new Date(),
      },
    });

    await this.prisma.book.update({
      where: { id: bookId },
      data: { isAvailable: false },
    });

    this.logger.log(
      `Kitob ijaraga berildi: bookId=${bookId}, userId=${userId}`,
    );

    return borrow;
  }

  async returnBook(borrowId: number) {
    const borrow = await this.prisma.borrow.findUnique({
      where: { id: borrowId },
    });

    if (!borrow) throw new NotFoundException('Ijaraga olish yozuvi topilmadi');
    if (borrow.returnDate)
      throw new BadRequestException('Kitob allaqachon qaytarilgan');

    const updatedBorrow = await this.prisma.borrow.update({
      where: { id: borrowId },
      data: {
        returnDate: new Date(),
      },
    });

    await this.prisma.book.update({
      where: { id: borrow.bookId },
      data: { isAvailable: true },
    });

    this.logger.log(
      `Kitob qaytarildi: bookId=${borrow.bookId}, userId=${borrow.userId}`,
    );

    return updatedBorrow;
  }

  async getBorrowedBooks() {
    return this.prisma.borrow.findMany({
      where: { returnDate: null },
      include: { book: true, user: true },
    });
  }

  async getUserHistory(userId: number) {
    return this.prisma.borrow.findMany({
      where: { userId },
      include: { book: true },
    });
  }
}
