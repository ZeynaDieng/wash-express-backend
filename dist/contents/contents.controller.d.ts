import { ContentsService } from './contents.service';
export declare class ContentsController {
    private readonly contentsService;
    constructor(contentsService: ContentsService);
    findAll(): Promise<import("./entities/content.entity").Content[]>;
    findOne(key: string): Promise<import("./entities/content.entity").Content>;
    update(key: string, body: any): Promise<import("./entities/content.entity").Content>;
}
