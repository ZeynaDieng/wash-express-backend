import { IsString, IsNotEmpty, IsNumber, IsArray, IsHexColor } from 'class-validator';

export class CreatePackDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    mise: number;

    @IsNumber()
    gain: number;

    @IsString()
    @IsNotEmpty()
    carence: string;

    @IsString()
    @IsNotEmpty()
    color: string;

    @IsArray()
    @IsString({ each: true })
    features: string[];
}
