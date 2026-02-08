import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Content } from './entities/content.entity';

@Injectable()
export class ContentsService {
    constructor(
        @InjectRepository(Content)
        private contentRepository: Repository<Content>,
    ) { }

    findAll() {
        return this.contentRepository.find();
    }

    findOne(key: string) {
        return this.contentRepository.findOne({ where: { key } });
    }

    async update(key: string, data: any) {
        let content = await this.findOne(key);
        if (!content) {
            content = this.contentRepository.create({ key, data });
        } else {
            content.data = data;
        }
        return this.contentRepository.save(content);
    }
}
