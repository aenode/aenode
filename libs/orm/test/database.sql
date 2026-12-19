CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL DEFAULT (datetime ('now'))
) STRICT;

CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    title TEXT NOT NULL
) STRICT;

CREATE INDEX IF NOT EXISTS idx_posts_user ON posts (user_id);

CREATE VIEW IF NOT EXISTS user_post_counts AS
SELECT u.id, u.email, COUNT(p.id) AS post_count
FROM users u
    LEFT JOIN posts p ON p.user_id = u.id
GROUP BY
    u.id;