import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Book } from './book.entity';
import { BookController } from './book.controller';
import { BookService } from './book.service';

@Module({
  imports: [TypeOrmModule.forFeature([Book])], // Ini akan menyediakan BookRepository
  controllers: [BookController],
  providers: [BookService],
  exports: [BookService], // Jika service perlu digunakan di module lain
})
export class BookModule {}
