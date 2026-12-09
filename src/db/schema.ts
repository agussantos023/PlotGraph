import { int, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const booksTable = sqliteTable("books", {
	id: text("id").primaryKey(),
	title: text("title").notNull(),
	coverPath: text("cover_path"),
	totalChapters: int("total_chapters").notNull(),
	currentChapter: int("current_chapter").notNull(),
	rating: int("rating"),
});

export const tagsTable = sqliteTable("tags", {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
	type: text("type").notNull(),
	color: text("color"),
});

export const charactersTable = sqliteTable("characters", {
	id: text("id").primaryKey(),
	bookId: text("book_id")
		.notNull()
		.references(() => booksTable.id, { onDelete: "cascade" }),
	name: text("name").notNull(),
	avatarPath: text("avatar_path"),
	firstChapter: int("first_chapter").notNull(),
});

export const bookTagsTable = sqliteTable(
	"book_tags",
	{
		bookId: text("book_id")
			.notNull()
			.references(() => booksTable.id, { onDelete: "cascade" }),
		tagId: text("tag_id")
			.notNull()
			.references(() => tagsTable.id, { onDelete: "cascade" }),
	},
	(table) => [primaryKey({ columns: [table.bookId, table.tagId] })]
);

export const characterTagsTable = sqliteTable(
	"character_tags",
	{
		characterId: text("character_id")
			.notNull()
			.references(() => charactersTable.id, { onDelete: "cascade" }),
		tagId: text("tag_id")
			.notNull()
			.references(() => tagsTable.id, { onDelete: "cascade" }),
	},
	(table) => [primaryKey({ columns: [table.characterId, table.tagId] })]
);

export const relationshipsTable = sqliteTable(
	"relationships",
	{
		sourceCharacterId: text("source_character_id")
			.notNull()
			.references(() => charactersTable.id, { onDelete: "cascade" }),
		targetCharacterId: text("target_character_id")
			.notNull()
			.references(() => charactersTable.id, { onDelete: "cascade" }),
		chapter: int("chapter").notNull(),
		label: text("label").notNull(),
	},
	(table) => [
		primaryKey({
			columns: [table.sourceCharacterId, table.targetCharacterId, table.chapter],
		}),
	]
);
