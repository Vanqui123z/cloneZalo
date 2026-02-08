import {
  pgTable,
  uuid,
  smallint,
  timestamp,
} from 'drizzle-orm/pg-core';

export const friends = pgTable('friends', {
  id: uuid('id').defaultRandom().primaryKey(),

  userId: uuid('user_id').notNull(),
  friendId: uuid('friend_id').notNull(),

  status: smallint('status').default(0),
  // 0 = pending
  // 1 = accepted
  // 2 = blocked (tuỳ design)

  createdAt: timestamp('created_at').defaultNow(),
});
