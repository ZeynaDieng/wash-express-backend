import { PacksService } from './packs.service';
import { CreatePackDto } from './dto/create-pack.dto';
import { UpdatePackDto } from './dto/update-pack.dto';
export declare class PacksController {
    private readonly packsService;
    constructor(packsService: PacksService);
    create(createPackDto: CreatePackDto): Promise<import("./entities/pack.entity").Pack>;
    findAll(): Promise<import("./entities/pack.entity").Pack[]>;
    findOne(id: string): Promise<import("./entities/pack.entity").Pack>;
    update(id: string, updatePackDto: UpdatePackDto): Promise<import("./entities/pack.entity").Pack>;
    remove(id: string): Promise<import("./entities/pack.entity").Pack>;
}
