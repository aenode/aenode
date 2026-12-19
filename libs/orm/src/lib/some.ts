export function some() {
  return 'some';
}

export type OnRelation = 'CASCADE' | 'SET NULL' | 'NO ACTION' | 'RESTRICT';

export const Columns = {
  PRIMARY_KEY: 'INTEGER PRIMARY KEY',
  INTEGER: 'INTEGER',
  REAL: 'REAL',
  TEXT: 'TEXT',
  BLOB: 'BLOB',
  ANY: 'ANY',
  FOREIGN_KEY: (
    tableName: string,
    onDelete: OnRelation = 'SET NULL',
    onUpdate: OnRelation = 'CASCADE',
  ) =>
    `INTEGER NOT NULL REFERENCES ${tableName} (id) ON DELETE ${onDelete} ON UPDATE ${onUpdate}`,
} as const;

// NULL	null
// INTEGER	signed integer, 1 to 8 bytes
// REAL	8-byte float
// TEXT	string (UTF-8/16)
// BLOB	raw bytes
// \s

// Affinity	Rule: declared type contains...	Examples
// INTEGER	INT	INT, BIGINT, SMALLINT, INTEGER
// TEXT	CHAR, CLOB, or TEXT	VARCHAR(255), TEXT, CLOB
// BLOB	BLOB, or no type	BLOB, (none)
// REAL	REAL, FLOA, or DOUB	FLOAT, DOUBLE
// NUMERIC	anything else	NUMERIC, DECIMAL(10,2), BOOLEAN, DATE, DATETIME
