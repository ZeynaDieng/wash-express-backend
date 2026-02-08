import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Pack {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column('decimal', { precision: 10, scale: 2 })
    mise: number;

    @Column('decimal', { precision: 10, scale: 2 })
    gain: number;

    @Column()
    carence: string; // e.g., "21 Jours"

    @Column()
    color: string;

    @Column('simple-array')
    features: string[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
