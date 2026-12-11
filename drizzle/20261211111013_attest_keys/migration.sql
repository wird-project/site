CREATE TABLE `attest_key` (
	`key_id` text PRIMARY KEY,
	`public_key` text NOT NULL,
	`sign_count` integer NOT NULL,
	`environment` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
