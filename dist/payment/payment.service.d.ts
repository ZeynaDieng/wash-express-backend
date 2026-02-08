import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { CreatePaymentDto } from './payment.dto';
import { Repository } from 'typeorm';
import { Transaction } from './entities/transaction.entity';
export declare class PaymentService {
    private readonly httpService;
    private readonly configService;
    private readonly transactionRepo;
    constructor(httpService: HttpService, configService: ConfigService, transactionRepo: Repository<Transaction>);
    findAll(): Promise<Transaction[]>;
    initiatePayment(data: CreatePaymentDto): Promise<any>;
}
