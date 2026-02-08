import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreatePaymentDto {
    @IsString()
    item_name: string;

    @IsNumber()
    item_price: number;

    @IsString()
    currency: string;

    @IsString()
    ref_command: string;

    @IsString()
    command_name: string;

    @IsString()
    env: string;

    @IsOptional()
    @IsString()
    ipn_url?: string;

    @IsOptional()
    @IsString()
    success_url?: string;

    @IsOptional()
    @IsString()
    cancel_url?: string;

    @IsOptional()
    custom_field?: any;
}
