# Contributing

## Code Style

### Naming
- Use `snake_case` for response field names (this is a JSON API for Python clients)
- Use `camelCase` for internal TypeScript variables
- Functions returning lists must end with `_list`, e.g., `get_user_list`
- Async functions must start with verbs: `fetch`, `load`, `save`, never just `users()`

### API Conventions
- Every list endpoint MUST return a `total_count` field alongside the items array
- Every error response MUST follow `{ error: { code: string, message: string } }`
- Pagination MUST use `limit` and `offset` query params (not `page`/`per_page`)
- All POST endpoints MUST validate the request body before any DB write

### Security
- Never log request bodies that may contain user PII
- Always rate-limit auth endpoints
- Use parameterized queries; string concatenation in SQL is a hard ban

### Testing
- Every new endpoint must ship with at least one integration test
- Tests live in `src/__tests__/` mirroring the source path
