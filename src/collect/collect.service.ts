/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma';
import { CreateCollectDto } from './dto/create-collect.dto';

@Injectable()
export class CollectService {
  constructor(private readonly prisma: PrismaService) {}
  async createBetaUser(createCollectDto: CreateCollectDto) {
    const { username, email, domain, comment } = createCollectDto;
    await this.prisma.betaUser.create({
      data: {
        username,
        email,
        domain,
        comment,
      },
    });
    return 'Beta user saved successfully';
  }
}
