import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { CreatePaymentDto } from './payment.dto';
import { firstValueFrom } from 'rxjs';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from './entities/transaction.entity';

@Injectable()
export class PaymentService {
    constructor(
        private readonly httpService: HttpService,
        private readonly configService: ConfigService,
        @InjectRepository(Transaction)
        private readonly transactionRepo: Repository<Transaction>,
    ) { }

    async findAll(): Promise<Transaction[]> {
        return this.transactionRepo.find({
            order: { createdAt: 'DESC' }
        });
    }

    async initiatePayment(data: CreatePaymentDto): Promise<any> {
        // Save initial transaction
        const transaction = this.transactionRepo.create({
            item_name: data.item_name,
            item_price: data.item_price,
            currency: data.currency,
            ref_command: data.ref_command,
            command_name: data.command_name,
            custom_field: data.custom_field,
            status: 'PENDING'
        });
        await this.transactionRepo.save(transaction);
        const payTechUrl = this.configService.get<string>('PAYTECH_URL') || 'https://paytech.sn/api/payment/request-payment';
        const apiKey = this.configService.get<string>('PAYTECH_API_KEY');
        const apiSecret = this.configService.get<string>('PAYTECH_SECRET_KEY');

        console.log('Payment Request Initiated');
        console.log('URL:', payTechUrl);
        console.log('API Key Present:', !!apiKey);
        console.log('API Secret Present:', !!apiSecret);
        console.log('Payload:', JSON.stringify(data));

        if (!apiKey || !apiSecret) {
            console.error('Missing API Keys');
            throw new HttpException('Configuration PayTech manquante (API_KEY ou API_SECRET)', HttpStatus.BAD_REQUEST);
        }

        const headers = {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'API_KEY': apiKey,
            'API_SECRET': apiSecret,
        };

        try {
            const response = await firstValueFrom(
                this.httpService.post(payTechUrl, data, { headers }),
            );

            // Update transaction with result
            if (response.data?.success === 1) {
                transaction.status = 'INITIALIZED';
                transaction.token = response.data.token;
                transaction.redirect_url = response.data.redirect_url;
                await this.transactionRepo.save(transaction);
            } else {
                transaction.status = 'FAILED';
                await this.transactionRepo.save(transaction);
            }

            return response.data;
        } catch (error) {
            transaction.status = 'ERROR';
            await this.transactionRepo.save(transaction);
            console.error('PayTech API Error Details:', {
                status: error.response?.status,
                data: error.response?.data,
                message: error.message
            });

            throw new HttpException(
                error.response?.data || 'Failed to communicate with PayTech',
                error.response?.status || HttpStatus.BAD_GATEWAY,
            );
        }
    }
}
