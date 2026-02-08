import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePackDto } from './dto/create-pack.dto';
import { UpdatePackDto } from './dto/update-pack.dto';
import { Pack } from './entities/pack.entity';

@Injectable()
export class PacksService {
    constructor(
        @InjectRepository(Pack)
        private packsRepository: Repository<Pack>,
    ) { }

    create(createPackDto: CreatePackDto) {
        const pack = this.packsRepository.create(createPackDto);
        return this.packsRepository.save(pack);
    }

    findAll() {
        return this.packsRepository.find();
    }

    async findOne(id: string) {
        const pack = await this.packsRepository.findOne({ where: { id } });
        if (!pack) throw new NotFoundException(`Pack #${id} not found`);
        return pack;
    }

    async update(id: string, updatePackDto: UpdatePackDto) {
        const pack = await this.findOne(id);
        Object.assign(pack, updatePackDto);
        return this.packsRepository.save(pack);
    }

    async remove(id: string) {
        const pack = await this.findOne(id);
        return this.packsRepository.remove(pack);
    }
}
