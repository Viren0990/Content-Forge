import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@repo/database';
import { RegisterDto } from '@repo/types';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { Prisma } from '@prisma/client';
import { use } from 'passport';


@Injectable()
export class UsersService {
    constructor(
        private readonly prisma: PrismaService, 
        private readonly configService: ConfigService
    ) {}

    async createUser(createUserDto: RegisterDto) {
        const BCRYPT_SALT_ROUNDS = Number(this.configService.get<string>('BCRYPT_SALT_ROUNDS')) || 10;
        const hashedPassword = await bcrypt.hash(createUserDto.password, BCRYPT_SALT_ROUNDS);
        try{
            const user = await this.prisma.user.create({
                data: {
                    email: createUserDto.email,
                    password: hashedPassword,
                    name: createUserDto.name,
                }
            })
            return {
                success: true, 
                user: { id: user.id, email: user.email, name: user.name }
            };
        }catch(error){
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new ConflictException('Email already exists');
                }
            }
            throw new InternalServerErrorException();
        }
    }

    async findById(id: string) {
        const user = await this.prisma.user.findUnique({
            where: {id}
        })

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return { success: true, user: { id: user.id, email: user.email, name: user.name, hashedRefreshToken: user.hashedRefreshToken } };  
    }

    async findByEmail(email: string) {
        return await this.prisma.user.findUnique({
            where: {email}
        })
        //NOTE : Returning the full user object including password for internal use, it is not exposed as an API
    }

    async update(userId: string, data: Prisma.UserUpdateInput) {
        await this.prisma.user.update({
            where: { id: userId },
            data: data,
        });
    }

    async findByIdPublic(userId:string){
        return await this.prisma.user.findUnique({
            where: {id:userId},
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true
            }
        },
    )
    }
}
