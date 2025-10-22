import { DataSource } from 'typeorm';
import { User } from './src/user/entities/user.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: '',
  database: 'test',
  entities: [User],
  migrations: ['src/migrations/*.ts'],
  synchronize: false, // Important: Keep this false when using migrations
  logging: true,
});
