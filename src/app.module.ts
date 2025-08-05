import { Module } from '@nestjs/common';
import { BookModule } from './book/book.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Book } from './book/book.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'enteraja',
      database: 'book_store',
      entities: [Book],
      synchronize: true, // Hanya untuk development
    }),
    BookModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
