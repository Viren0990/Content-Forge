import { IsString, IsNotEmpty } from "class-validator";

export class CreateJob{
    @IsString()
    @IsNotEmpty()
    originalName: string

    @IsString()
    @IsNotEmpty()
    s3Key: string
}