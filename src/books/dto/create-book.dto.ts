import { IsBoolean, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateBookDto {
  @IsString()
  title: string;

  @IsString()
  author: string;

  @IsInt()
  @Min(0)
  publishedYear: number;

  @IsString()
  genre: string;

  @IsOptional()
  @IsBoolean()
  isAvailable?: boolean; // prisma schemada default true qilingan
}
