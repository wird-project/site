PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_attest_key` (
	`key_id` text PRIMARY KEY,
	`public_key` text NOT NULL,
	`sign_count` integer NOT NULL,
	`environment` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`last_used_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_attest_key`(`key_id`, `public_key`, `sign_count`, `environment`, `created_at`, `last_used_at`) SELECT `key_id`, `public_key`, `sign_count`, `environment`, `created_at`, `created_at` FROM `attest_key`;--> statement-breakpoint
DROP TABLE `attest_key`;--> statement-breakpoint
ALTER TABLE `__new_attest_key` RENAME TO `attest_key`;--> statement-breakpoint
PRAGMA foreign_keys=ON;