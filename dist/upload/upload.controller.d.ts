import { Response } from 'express';
export declare class UploadController {
    uploadFile(file: Express.Multer.File): {
        url: string;
        filename: string;
        originalname: string;
    };
    seeUploadedFile(image: any, res: Response): void;
}
