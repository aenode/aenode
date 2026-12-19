import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { some } from '../src/lib/some.js';

type Column = {
  name: string;
  type: string;
};

type Relation = {
  name: string;
  type: string;
};
type Model = {
  name: string;
  columns: Column[];
  relations: Relation[];
};

class SQLColumn {
  constructor(protected readonly column: Column) {}

  sql() {
    return `${this.column.name} ${this.column.type}`;
  }
}

class SQLModel {
  constructor(protected readonly model: Model) {}

  protected columns() {
    return this.model.columns.map((col) => new SQLColumn(col).sql()).join(',');
  }
  sql() {
    return `

CREATE TABLE IF NOT EXISTS ${this.model.name}(
    id INTEGER PRIMARY KEY,
    ${this.columns()}
) STRICT;

    `;
  }
}
//
describe('some', () => {
  it('should some', async () => {
    const databaseURL = join(import.meta.dirname, './database.sqlite');
    const db = new DatabaseSync(databaseURL, {});

    // const databseDef = readFileSync(join(import.meta.dirname, 'database.sql'), {
    //   encoding: 'utf-8',
    // });

    const m = new SQLModel({
      name: 'users',
      columns: [
        { name: 'username', type: 'TEXT' },
        { name: 'is_active', type: 'INT' },
      ],
      relations: [],
    });

    db.exec(m.sql());

    db.exec('PRAGMA foreign_keys = ON;'); // off by default, per connection
    db.exec('PRAGMA journal_mode = WAL;');
    db.exec('PRAGMA synchronous = NORMAL;');

    db.exec(`INSERT INTO users(username) VALUES ('user@gmail.com')`);

    const result = db.prepare(`select * from 'users'`);

    console.log('result:  ', result.all());

    expect(some()).toEqual('some');
  });
});
