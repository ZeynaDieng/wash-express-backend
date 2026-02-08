import { Repository } from 'typeorm';
import { CreatePackDto } from './dto/create-pack.dto';
import { UpdatePackDto } from './dto/update-pack.dto';
import { Pack } from './entities/pack.entity';
export declare class PacksService {
    private packsRepository;
    constructor(packsRepository: Repository<Pack>);
    create(createPackDto: CreatePackDto): Promise<Pack>;
    findAll(): Promise<Pack[]>;
    findOne(id: string): Promise<Pack>;
    update(id: string, updatePackDto: UpdatePackDto): Promise<Pack>;
    remove(id: string): Promise<Pack>;
}
