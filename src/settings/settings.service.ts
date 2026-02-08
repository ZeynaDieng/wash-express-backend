import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Setting } from './entities/setting.entity';
import { CreateSettingDto } from './dto/create-setting.dto';
import { UpdateSettingDto } from './dto/update-setting.dto';

@Injectable()
export class SettingsService {
    constructor(
        @InjectRepository(Setting)
        private settingsRepository: Repository<Setting>,
    ) { }

    create(createSettingDto: CreateSettingDto) {
        const setting = this.settingsRepository.create(createSettingDto);
        return this.settingsRepository.save(setting);
    }

    findAll() {
        return this.settingsRepository.find();
    }

    async findOne(id: string) {
        const setting = await this.settingsRepository.findOne({ where: { id } });
        if (!setting) {
            throw new NotFoundException(`Setting with ID ${id} not found`);
        }
        return setting;
    }

    async findByKey(key: string) {
        return this.settingsRepository.findOne({ where: { key } });
    }

    async update(id: string, updateSettingDto: UpdateSettingDto) {
        const setting = await this.findOne(id);
        Object.assign(setting, updateSettingDto);
        return this.settingsRepository.save(setting);
    }

    async remove(id: string) {
        const setting = await this.findOne(id);
        return this.settingsRepository.remove(setting);
    }
}
