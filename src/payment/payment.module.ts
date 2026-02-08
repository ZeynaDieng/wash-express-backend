import { Module } from '@nestjs/common';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Transaction } from './entities/transaction.entity';

@Module({
    imports: [
        HttpModule,
        ConfigModule,
        TypeOrmModule.forFeature([Transaction])
    ],
    controllers: [PaymentController],
    providers: [PaymentService],
})
export class PaymentModule { }
