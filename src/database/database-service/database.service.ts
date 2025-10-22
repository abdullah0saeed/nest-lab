import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import mongoose from 'mongoose';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    try {
      const mongoUri = process.env.MONGODB_URI!;
      await mongoose.connect(mongoUri);
      console.log('Connected to MongoDB');
    } catch (error) {
      console.log('error in database connection', error);
    }
  }
  async onModuleDestroy() {
    await mongoose.disconnect();
  }
}
