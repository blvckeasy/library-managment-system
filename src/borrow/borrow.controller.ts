import { Controller, Post, Body, Get } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { BorrowDto, ReturnDto } from './dto/borrow.dto';

@Controller('borrow')
export class BorrowController {
  constructor(private readonly borrowService: BorrowService) {}

  @Post()
  async borrowBook(@Body() dto: BorrowDto) {
    return this.borrowService.borrowBook(dto.userId, dto.bookId);
  }

  @Post('return')
  async returnBook(@Body() dto: ReturnDto) {
    return this.borrowService.returnBook(dto.borrowId);
  }

  @Get('borrowed')
  async getBorrowedBooks() {
    return this.borrowService.getBorrowedBooks();
  }
}
