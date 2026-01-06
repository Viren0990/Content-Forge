import { Transform } from 'class-transformer';
import { IsString, MaxLength, MinLength, IsEmail,  IsStrongPassword } from 'class-validator';

export class CreateUserDto {
  
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @Transform(({ value }) => value?.trim().toLowerCase())
  email: string;    

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  @MaxLength(70)
  @IsStrongPassword()
  password: string;
  

  @IsString()
  @MinLength(2, { message: 'Name must be at least 2 characters long' })   
  @MaxLength(50)
  @Transform(({ value }) => value?.trim())
  name: string;
}