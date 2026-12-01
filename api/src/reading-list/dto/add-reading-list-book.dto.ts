import { IsInt, Min } from 'class-validator';

export class AddReadingListBookDto {
  @IsInt()
  @Min(1)
  bookId!: number;
}
