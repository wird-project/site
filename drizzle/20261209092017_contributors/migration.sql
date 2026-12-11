CREATE TABLE `contributor_grant` (
	`user_id` text NOT NULL,
	`language` text NOT NULL,
	`kind` text NOT NULL,
	CONSTRAINT `contributor_grant_pk` PRIMARY KEY(`user_id`, `language`, `kind`),
	CONSTRAINT `fk_contributor_grant_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
ALTER TABLE `user` ADD `terms_accepted_at` integer;