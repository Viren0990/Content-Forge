import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';


export const RegisterSchema = z.object({
   email: z.string().email("Invalid email address"),
  name: z.string().min(2, "Username must be at least 2 chars"),
  password: z.string().min(8, "Password must be at least 8 chars")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[a-z]/, "Must contain at least one lowercase letter")
    .regex(/[\d_]/, "Must contain at least one number")
    .regex(/[\W_]/, "Must contain at least one special character")
});


export type RegisterInput = z.infer<typeof RegisterSchema>;


export class RegisterDto extends createZodDto(RegisterSchema) {}



//------------------Signin Schema-----------------//
export const signinSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 chars"),
})  
export type SigninInput = z.infer<typeof signinSchema>;

export class SignInDto extends createZodDto(signinSchema) {}

//----------------Create Job--------------------//
export const createJobSchema = z.object({
    originalName: z.string(),
    s3Key: z.string(),
})

export class CreateJob extends createZodDto(createJobSchema){}