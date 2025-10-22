import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import type { IUserRequest, IUserUpdate } from './users.interface';
import { AuthGuard } from 'src/auth/auth.guard';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(AuthGuard)
  @Get()
  getUsers() {
    return this.usersService.getUsers();
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  getUser(@Param('id') id) {
    return this.usersService.getUser(id);
  }

  // @Post()
  // createUser(@Body() user: IUserRequest) {
  //   return this.usersService.createUser(user);
  // }

  @UseGuards(AuthGuard)
  @Put(':id')
  updateUser(@Param('id') id, @Body() user: CreateUserDto) {
    return this.usersService.updateUser(id, user);
  }

  @Roles('admin')
  @UseGuards(AuthGuard, RolesGuard)
  @Delete(':id')
  deleteUser(@Param('id') id) {
    return this.usersService.deleteUser(id);
  }
}
