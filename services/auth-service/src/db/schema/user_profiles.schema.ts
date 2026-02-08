import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const userProfiles = pgTable('user_profiles', {
  id: uuid('id').primaryKey(), // = userId từ Auth Service (logic reference)
  
  displayName: varchar('display_name', { length: 100 }),
  avatar: text('avatar'),
  bio: text('bio'),

  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});
