import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsJSON } from 'class-validator';

export class CreatePageDto {
    @IsString()
    @IsNotEmpty()
    slug: string;

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsOptional()
    content?: any;

    @IsOptional()
    @IsBoolean()
    isPublished?: boolean;
}
