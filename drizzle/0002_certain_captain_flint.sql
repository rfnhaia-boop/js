CREATE TABLE `servant_invitations` (
	`id` text PRIMARY KEY NOT NULL,
	`token_hash` text NOT NULL,
	`guest_name` text NOT NULL,
	`guest_email` text DEFAULT '' NOT NULL,
	`ministry` text NOT NULL,
	`journey` text DEFAULT '{}' NOT NULL,
	`status` text DEFAULT 'active' NOT NULL,
	`created_by` text NOT NULL,
	`created_at` text NOT NULL,
	`accepted_by` text DEFAULT '' NOT NULL,
	`accepted_at` text DEFAULT '' NOT NULL,
	`revoked_at` text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `servant_invitations_token_hash_unique` ON `servant_invitations` (`token_hash`);