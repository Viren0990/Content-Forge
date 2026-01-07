import { Body, Controller, Post, UsePipes, UseGuards, Req, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { ZodValidationPipe } from 'nestjs-zod';
import { RegisterDto } from '@repo/types';
import { AuthGuard } from '@nestjs/passport';
import { use } from 'passport';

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

    @Get()
    @UseGuards(AuthGuard('jwt'))
    async findById(@Req() req){
        return this.usersService.findByIdPublic(req.user.id)
    }
}
