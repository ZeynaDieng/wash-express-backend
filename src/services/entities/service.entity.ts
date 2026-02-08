import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Service {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column('decimal', { precision: 10, scale: 2, nullable: true })
    price: number;

    @Column({ default: 'B2C' })
    category: string; // B2C or B2B

    @Column({ nullable: true })
    icon: string;

    @Column({ nullable: true })
    unit: string; // e.g., "FCFA / Mois"

    @Column('simple-array', { nullable: true })
    features: string[];

    @Column({ nullable: true })
    color: string;

    @Column({ nullable: true })
    badge: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
