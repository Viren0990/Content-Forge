import { IsIn, IsNotEmpty,  IsString } from "class-validator";  

export class PreSignedUrl {
    @IsString()
    @IsNotEmpty()
    fileName: string;

    @IsString()
    @IsNotEmpty()
    @IsIn(['video/mp4', 'video/quicktime', 'video/webm'], {
        message: 'Only mp4, mov, and webm videos are allowed'
    })
    contentType: string;
}