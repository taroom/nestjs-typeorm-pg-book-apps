import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from './book.entity';
import { Repository } from 'typeorm';
import { CreateBookDto, UpdateBookDto } from './book.controller';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book) private bookRepository: Repository<Book>,
  ) {}

  findAll(): Promise<Book[]> {
    return this.bookRepository.find();
  }

  findOne(id: number): Promise<Book> {
    return this.bookRepository.findOne({ where: { id } });
  }

  create(createProductDto: CreateBookDto): Promise<Book> {
    const product = this.bookRepository.create(createProductDto);
    return this.bookRepository.save(product);
  }

  async update(id: number, updateProductDto: UpdateBookDto): Promise<Book> {
    await this.bookRepository.update(id, updateProductDto);
    return this.bookRepository.findOne({ where: { id } });
  }

  async remove(id: number): Promise<void> {
    await this.bookRepository.delete(id);
  }
}
