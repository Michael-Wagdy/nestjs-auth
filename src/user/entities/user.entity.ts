import { Column,ObjectIdColumn, BeforeInsert, UpdateDateColumn, CreateDateColumn, Entity } from "typeorm";
import * as bcrypt from 'bcrypt';
import { ObjectId } from 'mongodb'; 
@Entity('users')
export class User {
    @ObjectIdColumn({ name: '_id' })
    _id: ObjectId;
    get id(): string {
        return this._id.toString();
    }
    @Column()
    name: string;
    @Column({ unique: true })
    email: string;
    @Column()
    password: string;
    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;
    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updatedAt: Date;
    @BeforeInsert()
    async hashPassword() {
        this.password = await bcrypt.hash(this.password, 10);
    }
}

