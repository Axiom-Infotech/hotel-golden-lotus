import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
export const orders = sqliteTable('orders', {
 id:text('id').primaryKey(), name:text('name').notNull(), phone:text('phone').notNull(),
 fulfillment:text('fulfillment').notNull(), address:text('address').notNull(), notes:text('notes').notNull(),
 items:text('items').notNull(), total:integer('total').notNull(), status:text('status').notNull().default('New'), createdAt:text('created_at').notNull()
});
