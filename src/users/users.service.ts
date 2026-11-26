import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

export interface User {
  userId: string;
  userName: string;
  dateOfBirth: string;
  email: string;
}

@Injectable()
export class UsersService {
  private nextId = 1006;

  private users: User[] = [
    { userId: '1001', userName: 'Ada Obi', dateOfBirth: '1998-03-12', email: 'ada.obi@example.com' },
    { userId: '1002', userName: 'Tunde Bello', dateOfBirth: '1995-07-24', email: 'tunde.bello@example.com' },
    { userId: '1003', userName: 'Chioma Eze', dateOfBirth: '2000-11-05', email: 'chioma.eze@example.com' },
    { userId: '1004', userName: 'Musa Danjuma', dateOfBirth: '1993-01-30', email: 'musa.danjuma@example.com' },
    { userId: '1005', userName: 'Joy Okafor', dateOfBirth: '1999-09-18', email: 'joy.okafor@example.com' },
  ];

  findAll(): User[] {
    return this.users;
  }

  findOne(userId: string): User {
    const user = this.users.find((u) => u.userId === userId);
    if (!user) {
      throw new NotFoundException(`User with id ${userId} not found`);
    }
    return user;
  }

  findByDateOfBirth(dateOfBirth: string): User {
    const user = this.users.find((u) => u.dateOfBirth === dateOfBirth);
    if (!user) {
      throw new NotFoundException(`No user born on ${dateOfBirth}`);
    }
    return user;
  }

  create(createUserDto: CreateUserDto) {
    const user: User = { userId: String(this.nextId++), ...createUserDto };
    this.users.push(user);
    return { message: 'User was created successfully', user };
  }
}