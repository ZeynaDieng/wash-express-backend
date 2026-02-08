import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './payment.dto';
import { Response } from 'express';
export declare class PaymentController {
    private readonly paymentService;
    constructor(paymentService: PaymentService);
    findAll(): Promise<import("./entities/transaction.entity").Transaction[]>;
    requestPayment(createPaymentDto: CreatePaymentDto, res: Response): Promise<Response<any, Record<string, any>>>;
}
