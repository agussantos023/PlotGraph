// Conexión Drizzle-orm y Sqlite Tauri
import Database from "@tauri-apps/plugin-sql";
import { drizzle } from "drizzle-orm/sqlite-proxy";

type SqliteRow = Record<string, unknown>;

let dbInstance: ReturnType<typeof createDrizzleClient> | null = null;

function createDrizzleClient(sqlite: Database) {
	return drizzle(
		{
			async run(sql, params) {
				await sqlite.execute(sql, params);
				return {};

			},
			async all(sql, params, rowMode): Promise<any> {
				const rows = await sqlite.select<SqliteRow[]>(sql, params);

				if (rowMode === "object") return rows;

				return rows.map((row) => Object.values(row));

			},
			async get(sql, params, rowMode): Promise<any> {
				const rows = await sqlite.select<SqliteRow[]>(sql, params);
				const first = rows[0];

				if (!first) {
					return undefined;

				} else if (rowMode === "object") {
					return first;

				}
				return Object.values(first);
			},
		},
	);
}

export async function getDb() {
	if (!dbInstance) {
		const sqlite = await Database.load("sqlite:plotgraph.db");
		dbInstance = createDrizzleClient(sqlite);
	}
	return dbInstance;
}
