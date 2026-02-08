import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Content {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    key: string;

    @Column('simple-json')
    data: any;

    @Column({ nullable: true })
    description: string;

    @UpdateDateColumn()
    updatedAt: Date;
}
