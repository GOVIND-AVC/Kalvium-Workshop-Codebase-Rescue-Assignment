# Codebase Audit

## Summary
- Total smells found: 13
- Critical: 2 | High: 5 | Medium: 6

## Issues

| File | Issue | Severity | Explanation |
|------|-------|----------|-------------|
| src/routes.js | MD5 password hashing | CRITICAL | Not a password algorithm; instantly crackable. |
| src/routes.js | Broken Access Control | CRITICAL | Missing authorization check on DELETE /shipments/:id, allowing anyone to delete any shipment. |
| src/routes.js | NoSQL Injection (Registration) | HIGH | Spread operator usage allows object parameter injection of fields like role: 'admin'. |
| src/routes.js | NoSQL Injection (Login) | HIGH | Unvalidated email search query parameter permits NoSQL query injections. |
| src/routes.js | Reusable Middleware | HIGH | Duplicate inline authentication logic on multiple routes instead of a centralized middleware. |
| src/routes.js | N+1 Query Issue | HIGH | Executing user details query inside a loop over shipments, causing severe performance issues. |
| src/routes.js | Uncontrolled Object Assignment | HIGH | Direct assignment via spread in POST /shipments allows overriding restricted properties. |
| src/routes.js | Improper Status Code | MEDIUM | Returns status code 200 instead of 201 Created for resource registration. |
| src/routes.js | Silent DB Failures | MEDIUM | Missing error handling callback/catch on database query in loop. |
| src/routes.js | Missing Promise Catch | MEDIUM | User findById is missing an error catch block in GET /profile. |
| src/routes.js | Dead Code Bloat | MEDIUM | Large empty loops added solely to bloat the file's line count. |
| src/app.js | Deprecated Mongoose Options | MEDIUM | Using deprecated options in Mongoose connection that fail in Mongoose 6+. |
| models/User.js | Schema Password Field Security | HIGH | Schema setup lacks enforcement of password security or highlights insecure MD5 as standard. |
