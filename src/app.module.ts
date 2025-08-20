import { Module } from '@nestjs/common';
import { BooksModule } from './books/books.module';
import { UsersModule } from './users/users.module';
import { BorrowModule } from './borrow/borrow.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, BooksModule, UsersModule, BorrowModule],
})
export class AppModule {}
