CREATE TABLE `book_tags` (
	`book_id` text NOT NULL,
	`tag_id` text NOT NULL,
	CONSTRAINT `book_tags_pk` PRIMARY KEY(`book_id`, `tag_id`),
	CONSTRAINT `fk_book_tags_book_id_books_id_fk` FOREIGN KEY (`book_id`) REFERENCES `books`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_book_tags_tag_id_tags_id_fk` FOREIGN KEY (`tag_id`) REFERENCES `tags`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `books` (
	`id` text PRIMARY KEY,
	`title` text NOT NULL,
	`cover_path` text,
	`total_chapters` integer NOT NULL,
	`current_chapter` integer NOT NULL,
	`rating` integer
);
--> statement-breakpoint
CREATE TABLE `character_tags` (
	`character_id` text NOT NULL,
	`tag_id` text NOT NULL,
	CONSTRAINT `character_tags_pk` PRIMARY KEY(`character_id`, `tag_id`),
	CONSTRAINT `fk_character_tags_character_id_characters_id_fk` FOREIGN KEY (`character_id`) REFERENCES `characters`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_character_tags_tag_id_tags_id_fk` FOREIGN KEY (`tag_id`) REFERENCES `tags`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `characters` (
	`id` text PRIMARY KEY,
	`book_id` text NOT NULL,
	`name` text NOT NULL,
	`avatar_path` text,
	`first_chapter` integer NOT NULL,
	CONSTRAINT `fk_characters_book_id_books_id_fk` FOREIGN KEY (`book_id`) REFERENCES `books`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `relationships` (
	`source_character_id` text NOT NULL,
	`target_character_id` text NOT NULL,
	`chapter` integer NOT NULL,
	`label` text NOT NULL,
	CONSTRAINT `relationships_pk` PRIMARY KEY(`source_character_id`, `target_character_id`, `chapter`),
	CONSTRAINT `fk_relationships_source_character_id_characters_id_fk` FOREIGN KEY (`source_character_id`) REFERENCES `characters`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_relationships_target_character_id_characters_id_fk` FOREIGN KEY (`target_character_id`) REFERENCES `characters`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `tags` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`type` text NOT NULL,
	`color` text
);
