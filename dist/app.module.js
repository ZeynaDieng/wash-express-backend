"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const payment_module_1 = require("./payment/payment.module");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const pages_module_1 = require("./pages/pages.module");
const services_module_1 = require("./services/services.module");
const packs_module_1 = require("./packs/packs.module");
const products_module_1 = require("./products/products.module");
const messages_module_1 = require("./messages/messages.module");
const settings_module_1 = require("./settings/settings.module");
const upload_module_1 = require("./upload/upload.module");
const contents_module_1 = require("./contents/contents.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'sqlite',
                database: 'db.sqlite',
                entities: [__dirname + '/**/*.entity{.ts,.js}'],
                synchronize: true,
            }),
            payment_module_1.PaymentModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            pages_module_1.PagesModule,
            services_module_1.ServicesModule,
            packs_module_1.PacksModule,
            products_module_1.ProductsModule,
            messages_module_1.MessagesModule,
            settings_module_1.SettingsModule,
            upload_module_1.UploadModule,
            contents_module_1.ContentsModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map