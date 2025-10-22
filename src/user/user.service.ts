import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { ObjectId } from 'mongodb';

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private userRepository: Repository<User>) {}
  async create(createUserDto: CreateUserDto) {
    const user =  this.userRepository.create(createUserDto);
    return await this.userRepository.save(user);
  }


  async findOne(id: string | ObjectId) {
    if (typeof id === 'string') {
      id = new ObjectId(id);
    }
  return await this.userRepository.findOne({ where: { _id: id } });
}
    


  async findByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOne({ where: { email } });
  }
}
