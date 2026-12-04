# Laravel Rust To-Do

A small to-do app built with [Laravel for Rust](https://laravel.com/rust), Inertia, React, TypeScript and Tailwind. Data lives in SQLite.

Features: add a task, mark it done, rename it, delete it. Open tasks come first.

## Requirements

- Rust 1.99+
- Node.js 22+
- [Laravel CLI](https://laravel.com/rust/docs/installation) (optional, `cargo run --` works too)

## Getting started

```sh
cp .env.example .env
cargo run -- key:generate
npm install
cargo run -- migrate
laravel dev
```

Open http://127.0.0.1:8000.

## Tests

```sh
cargo test
cargo clippy --all-targets
npm run types:check
npm run check
```

## Layout

- `src/http/handlers/todos.rs` — index, store, update, destroy
- `src/models/todo.rs` — the `Todo` model and its factory
- `database/migrations` — schema, including the `todos` table
- `resources/js/pages/Todos/Index.tsx` — the page
- `tests/todos.rs` — feature tests
