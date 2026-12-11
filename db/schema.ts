import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core';

export const maranataMembers=sqliteTable('maranata_members',{
 userId:text('user_id').primaryKey(),
 name:text('name').notNull(),
 email:text('email').notNull(),
 phone:text('phone').notNull().default(''),
 city:text('city').notNull(),
 invitationKind:text('invitation_kind').notNull().default('open'),
 invitedName:text('invited_name').notNull().default(''),
 consentVersion:text('consent_version').notNull(),
 createdAt:text('created_at').notNull(),
 checklist:text('checklist').notNull().default('[]'),
});

export const servoMembers=sqliteTable('servo_members',{
 userId:text('user_id').primaryKey(),name:text('name').notNull(),email:text('email').notNull(),ministry:text('ministry').notNull(),experience:text('experience').notNull(),status:text('status').notNull().default('pending'),role:text('role').notNull().default('member'),createdAt:text('created_at').notNull(),
});
export const communicationPosts=sqliteTable('communication_posts',{
 id:text('id').primaryKey(),authorId:text('author_id').notNull(),authorName:text('author_name').notNull(),title:text('title').notNull(),caption:text('caption').notNull().default(''),format:text('format').notNull().default('feed'),plannedDate:text('planned_date').notNull().default(''),status:text('status').notNull().default('draft'),imageKey:text('image_key').notNull().default(''),version:integer('version').notNull().default(1),createdAt:text('created_at').notNull(),updatedAt:text('updated_at').notNull(),
});
export const servantInvitations=sqliteTable('servant_invitations',{
 id:text('id').primaryKey(),tokenHash:text('token_hash').notNull().unique(),guestName:text('guest_name').notNull(),guestEmail:text('guest_email').notNull().default(''),ministry:text('ministry').notNull(),journey:text('journey').notNull().default('{}'),status:text('status').notNull().default('active'),createdBy:text('created_by').notNull(),createdAt:text('created_at').notNull(),acceptedBy:text('accepted_by').notNull().default(''),acceptedAt:text('accepted_at').notNull().default(''),revokedAt:text('revoked_at').notNull().default(''),
});
export const ministryShifts=sqliteTable('ministry_shifts',{
 id:text('id').primaryKey(),ministry:text('ministry').notNull(),title:text('title').notNull(),serviceDate:text('service_date').notNull(),startTime:text('start_time').notNull().default(''),notes:text('notes').notNull().default(''),createdBy:text('created_by').notNull(),createdAt:text('created_at').notNull(),
});
