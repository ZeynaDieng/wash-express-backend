import { Repository } from 'typeorm';
import { Setting } from './entities/setting.entity';
import { CreateSettingDto } from './dto/create-setting.dto';
import { UpdateSettingDto } from './dto/update-setting.dto';
export declare class SettingsService {
    private settingsRepository;
    constructor(settingsRepository: Repository<Setting>);
    create(createSettingDto: CreateSettingDto): Promise<Setting>;
    findAll(): Promise<Setting[]>;
    findOne(id: string): Promise<Setting>;
    findByKey(key: string): Promise<Setting>;
    update(id: string, updateSettingDto: UpdateSettingDto): Promise<Setting>;
    remove(id: string): Promise<Setting>;
}
