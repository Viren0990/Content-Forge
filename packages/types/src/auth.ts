// packages/schema/src/auth.ts
import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

// 1. Define the Zod Schema (For Frontend & Validation Logic)
export const RegisterSchema = z.object({
  email: z.string().email().trim().toLowerCase(),
  password: z.string().min(8).max(100),
  name: z.string().min(2),
});

// 2. Export the Type (For Frontend Props/State)
export type RegisterInput = z.infer<typeof RegisterSchema>;

// 3. Generate the NestJS DTO Class (For Backend Controllers)
// 🪄 THIS IS THE MAGIC PART 🪄
export class RegisterDto extends createZodDto(RegisterSchema) {}