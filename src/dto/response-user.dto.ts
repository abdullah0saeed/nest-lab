import {
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class ResponseUserDto {
  @IsString()
  id: string;

  @IsString()
  @MinLength(3)
  @MaxLength(20)
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsInt()
  age?: number;

  @IsString()
  role: string;
}

export class FullUserResponseDto {
  status: string;
  message: string;
  token?: string;
  data: ResponseUserDto | ResponseUserDto[];
}
