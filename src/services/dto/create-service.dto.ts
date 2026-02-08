import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateServiceDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    price?: number;

    @IsString()
    @IsNotEmpty()
    category: string;

    @IsOptional()
    @IsString()
    icon?: string;

    @IsOptional()
    @IsString()
    unit?: string;

    @IsOptional()
    @IsString({ each: true })
    features?: string[];

    @IsOptional()
    @IsString()
    color?: string;

    @IsOptional()
    @IsString()
    badge?: string;
}
