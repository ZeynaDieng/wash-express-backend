import { IsString, IsNotEmpty, IsEmail, IsOptional } from 'class-validator';

export class CreateMessageDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsOptional()
    @IsString()
    subject?: string;

    @IsString()
    @IsNotEmpty()
    content: string;
}
