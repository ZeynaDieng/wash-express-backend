import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Transaction {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    item_name: string;

    @Column('decimal')
    item_price: number;

    @Column()
    currency: string;

    @Column()
    ref_command: string;

    @Column({ nullable: true })
    command_name: string;

    @Column({ default: 'PENDING' })
    status: string;

    @Column({ nullable: true })
    token: string;

    @Column({ nullable: true })
    redirect_url: string;

    @Column('json', { nullable: true })
    custom_field: any;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
