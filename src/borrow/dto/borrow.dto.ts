import { IsInt } from 'class-validator';

export class BorrowDto {
  @IsInt()
  userId: number;

  @IsInt()
  bookId: number;
}

export class ReturnDto {
  @IsInt()
  borrowId: number;
}
