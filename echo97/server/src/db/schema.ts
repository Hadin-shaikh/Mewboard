import { pgTable, varchar, timestamp, boolean, serial } from 'drizzle-orm/pg-core';

export const tasks = pgTable('tasks', {
  id: serial('id').primaryKey(),
  taskId: varchar('task_id', { length: 255 }).notNull().unique(),
  type: varchar('type', { length: 50 }).notNull(), // 'routine' | 'medicine' | 'cognitive'
  title: varchar('title', { length: 255 }).notNull(),
  description: varchar('description', { length: 1000 }),
  schedule: varchar('schedule', { length: 10 }), // e.g., "09:00"
  completed: boolean('completed').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Task = typeof tasks.$inferSelect;
export type NewTask = typeof tasks.$inferInsert;
