import {
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { PrismaClientKnownRequestError } from 'generated/prisma/internal/prismaNamespace';
import { PrismaService } from 'src/prisma.service';
@Injectable()
export class NoteService {
    constructor(private readonly prismaService: PrismaService) {}
async findOne(id: number, userId: number) {
    const note = await this.prismaService.note.findFirst({ where: { id } });

    if (!note) {
      throw new NotFoundException('Not found.');
    }

    if (note?.userId !== userId) {
      throw new ForbiddenException('Not allowed!');
    }

    return note;
  }

  async remove(id: number, userId: number) {
    try {
      return await this.prismaService.note.delete({ where: { id, userId } });
    } catch (err: unknown) {
      if (err instanceof PrismaClientKnownRequestError) {
        if (err.code === 'P2025') {
          throw new ForbiddenException();
        }
      }

      throw err;
    }
  }
}
