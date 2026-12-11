CREATE TABLE `ministry_shifts` (
	`id` text PRIMARY KEY NOT NULL,
	`ministry` text NOT NULL,
	`title` text NOT NULL,
	`service_date` text NOT NULL,
	`start_time` text DEFAULT '' NOT NULL,
	`notes` text DEFAULT '' NOT NULL,
	`created_by` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
ALTER TABLE `servo_members` ADD `role` text DEFAULT 'member' NOT NULL;