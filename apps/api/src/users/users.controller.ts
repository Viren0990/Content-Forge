import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { UsersService } from './users.service';
import { ZodValidationPipe } from 'nestjs-zod';
import { RegisterDto } from '@repo/types';

@Controller('users')
export class UsersController {
    constructor(
        private readonly usersService: UsersService
    ) {}

    @Post()
    @UsePipes(ZodValidationPipe)
    createUser(@Body() createUserDto: RegisterDto) {
        // Implementation for creating a user
        return this.usersService.createUser(createUserDto);
    }
}
