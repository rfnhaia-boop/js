CREATE TABLE `maranata_members` (
	`user_id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`phone` text DEFAULT '' NOT NULL,
	`city` text NOT NULL,
	`invitation_kind` text DEFAULT 'open' NOT NULL,
	`invited_name` text DEFAULT '' NOT NULL,
	`consent_version` text NOT NULL,
	`created_at` text NOT NULL,
	`checklist` text DEFAULT '[]' NOT NULL
);
