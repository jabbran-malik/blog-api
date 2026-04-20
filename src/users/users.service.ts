import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users :any[] = [];

  getUsers() {
    return this.users;
  }
  
  createUser(user: any) {
    this.users.push(user);
    return user;
  }
}