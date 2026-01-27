import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findByAuth0Id(auth0Id: string) {
    return this.prisma.user.findUnique({
      where: { auth0Id },
    });
  }

  async findOrCreate(data: { auth0Id: string; email: string; name?: string; avatar?: string }) {
    let user = await this.findByAuth0Id(data.auth0Id);

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          auth0Id: data.auth0Id,
          email: data.email,
          name: data.name,
          avatar: data.avatar,
        },
      });
    }

    return user;
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async update(id: string, data: { name?: string; avatar?: string; role?: string }) {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }
}
