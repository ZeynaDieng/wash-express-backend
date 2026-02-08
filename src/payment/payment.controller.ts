import { Controller, Post, Get, Body, Res, HttpStatus } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './payment.dto';
import { Response } from 'express';

@Controller('payment')
export class PaymentController {
    constructor(private readonly paymentService: PaymentService) { }

    @Get()
    async findAll() {
        return this.paymentService.findAll();
    }

    @Post('paytech/request')
    @Post('paytech/request')
    async requestPayment(@Body() createPaymentDto: CreatePaymentDto, @Res() res: Response) {
        const result = await this.paymentService.initiatePayment(createPaymentDto);
        return res.status(HttpStatus.OK).json(result);
    }
}
