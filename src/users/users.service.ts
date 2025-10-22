import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  IUser,
  IUserRequest,
  IUserResponse,
  IUserUpdate,
} from './users.interface';
import {
  FullUserResponseDto,
  ResponseUserDto,
} from 'src/dto/response-user.dto';
import { User } from 'src/schemas/user.schema';
import { CreateUserDto } from 'src/dto/create-user.dto';

@Injectable()
export class UsersService {
  users: IUser[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@app.com',
      password: '12345678',
      age: 30,
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@app.com',
      password: '12345678',
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@app.com',
      password: '12345678',
    },
  ];

  async getUsers(): Promise<FullUserResponseDto> {
    const users = (
      await User.find({}, { name: 1, email: 1, role: 1, age: 1 })
    ).map((user) => ({
      id: `${user._id}`,
      ...user.toObject(),
    }));

    return {
      status: 'success',
      message: 'Users fetched successfully',
      data: users,
    };
  }

  async getUser(id): Promise<FullUserResponseDto> {
    const user = await User.findById(id, {
      name: 1,
      email: 1,
      role: 1,
      age: 1,
    });

    if (!user) throw new NotFoundException('User not found');

    const newUser = { id: `${user._id}`, ...user.toObject() };

    return {
      status: 'success',
      message: 'User fetched successfully',
      data: newUser,
    };
  }

  // createUser(user: IUserRequest): IUserResponse {
  //   if (this.users.find((userEl) => userEl.email == user.email)) {
  //     throw new HttpException('User already exists', HttpStatus.BAD_REQUEST);
  //   }

  //   if (!user.password || !user.email || !user.name) {
  //     throw new HttpException(
  //       'Missing required fields',
  //       HttpStatus.BAD_REQUEST,
  //     );
  //   }

  //   const id = this.users[this.users.length - 1].id + 1;
  //   this.users.push({ ...user, id });

  //   const userWithoutPassword = { ...user, password: undefined };

  //   return {
  //     status: 'success',
  //     message: 'User created successfully',
  //     data: { ...userWithoutPassword, id },
  //   };
  // }

  async updateUser(
    id,
    user: Partial<CreateUserDto>,
  ): Promise<FullUserResponseDto> {
    user = {
      name: user.name,
      email: user.email,
      age: user.age,
    };

    const dbUser = await User.findByIdAndUpdate(
      id,
      {
        $set: user,
      },
      { new: true, select: { name: 1, email: 1, role: 1, age: 1 } },
    );
    if (!dbUser) throw new NotFoundException('User not found');

    const userWithoutPassword: ResponseUserDto = {
      id: `${dbUser._id}`,
      name: dbUser.name,
      email: dbUser.email,
      age: dbUser.age,
      role: dbUser.role,
    };

    return {
      status: 'success',
      message: 'User updated successfully',
      data: userWithoutPassword,
    };
  }

  async deleteUser(id): Promise<{
    status: string;
    message: string;
  }> {
    const user = await User.findById(id);
    if (!user) throw new NotFoundException('User not found');

    await User.findByIdAndDelete(id);

    return {
      status: 'success',
      message: 'User deleted successfully',
    };
  }
}
