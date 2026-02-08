import { Repository } from 'typeorm';
import { Content } from './entities/content.entity';
export declare class ContentsService {
    private contentRepository;
    constructor(contentRepository: Repository<Content>);
    findAll(): Promise<Content[]>;
    findOne(key: string): Promise<Content>;
    update(key: string, data: any): Promise<Content>;
}
