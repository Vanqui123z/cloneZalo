import { Module } from '@nestjs/common';
import { db } from './drizzle';

@Module({
	providers: [
		{
			provide: 'DRIZZLE_DB',
			useValue: db,
		},
	],
	exports: ['DRIZZLE_DB'],
})
export class DbModule {}
