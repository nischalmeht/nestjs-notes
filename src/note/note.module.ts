import { Module } from '@nestjs/common';
import { NoteController } from './note.controller';
import { PrismaService } from 'src/prisma.service';
import { NoteService } from './note.service';

@Module({
  controllers: [NoteController],
  providers:[PrismaService, NoteService]
})
export class NoteModule {}
