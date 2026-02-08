"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
const rxjs_1 = require("rxjs");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const transaction_entity_1 = require("./entities/transaction.entity");
let PaymentService = class PaymentService {
    constructor(httpService, configService, transactionRepo) {
        this.httpService = httpService;
        this.configService = configService;
        this.transactionRepo = transactionRepo;
    }
    async findAll() {
        return this.transactionRepo.find({
            order: { createdAt: 'DESC' }
        });
    }
    async initiatePayment(data) {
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
        const payTechUrl = this.configService.get('PAYTECH_URL') || 'https://paytech.sn/api/payment/request-payment';
        const apiKey = this.configService.get('PAYTECH_API_KEY');
        const apiSecret = this.configService.get('PAYTECH_SECRET_KEY');
        console.log('Payment Request Initiated');
        console.log('URL:', payTechUrl);
        console.log('API Key Present:', !!apiKey);
        console.log('API Secret Present:', !!apiSecret);
        console.log('Payload:', JSON.stringify(data));
        if (!apiKey || !apiSecret) {
            console.error('Missing API Keys');
            throw new common_1.HttpException('Configuration PayTech manquante (API_KEY ou API_SECRET)', common_1.HttpStatus.BAD_REQUEST);
        }
        const headers = {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'API_KEY': apiKey,
            'API_SECRET': apiSecret,
        };
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(payTechUrl, data, { headers }));
            if (response.data?.success === 1) {
                transaction.status = 'INITIALIZED';
                transaction.token = response.data.token;
                transaction.redirect_url = response.data.redirect_url;
                await this.transactionRepo.save(transaction);
            }
            else {
                transaction.status = 'FAILED';
                await this.transactionRepo.save(transaction);
            }
            return response.data;
        }
        catch (error) {
            transaction.status = 'ERROR';
            await this.transactionRepo.save(transaction);
            console.error('PayTech API Error Details:', {
                status: error.response?.status,
                data: error.response?.data,
                message: error.message
            });
            throw new common_1.HttpException(error.response?.data || 'Failed to communicate with PayTech', error.response?.status || common_1.HttpStatus.BAD_GATEWAY);
        }
    }
};
exports.PaymentService = PaymentService;
exports.PaymentService = PaymentService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(transaction_entity_1.Transaction)),
    __metadata("design:paramtypes", [axios_1.HttpService,
        config_1.ConfigService,
        typeorm_2.Repository])
], PaymentService);
//# sourceMappingURL=payment.service.js.map