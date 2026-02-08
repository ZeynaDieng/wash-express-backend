export declare class CreatePaymentDto {
    item_name: string;
    item_price: number;
    currency: string;
    ref_command: string;
    command_name: string;
    env: string;
    ipn_url?: string;
    success_url?: string;
    cancel_url?: string;
    custom_field?: any;
}
