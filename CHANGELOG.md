# Changelog

All notable changes to the LogiTrack Backend API project are documented below.

## [1.0.0-final] - 2026-06-29

### 1. Codebase Architecture Restructuring (MVC Pattern)
- **Refactoring:** Reorganized the flat directory structure (`app.js`, `routes.js`, and `models/`) into structured layers inside `src/`: `src/routes/`, `src/controllers/`, `src/services/`, `src/models/`, `src/middlewares/`, and `src/utils/`.
- **Reason:** Flat monolithic file structure was unmaintainable, difficult to scale, and mixed concerns across HTTP handling, authentication, schema management, database querying, and business logic.
- **Improvement:** Separated concerns into logical layers, making the application modular, readable, easier to test, and highly extensible.

### 2. Syntax Standardization (ES6+ & Promises to Async/Await)
- **Refactoring:** Replaced all `var` declarations with `const` (for constants and modules) or `let` (for variables reassigned). Converted promise `.then().catch()` chains to clean `async/await` syntax.
- **Reason:** Legacy `var` declarations lead to scope leakage and variables hoisting issues. Callback/thenable promise chains were prone to callback hell and complex error flow management.
- **Improvement:** Modernized codebase formatting, eliminated hoisting bugs, and made asynchronous operations read sequentially, significantly easing readability and maintenance.

### 3. Request Payload Schema Validation (Joi Middleware)
- **Refactoring:** Created `src/validators/` for auth and shipment schemas and wrapped body-accepting routes with a Joi-based `validate` middleware.
- **Reason:** Accepting unvalidated `req.body` directly using the spread operator created severe NoSQL parameter injection vulnerability (e.g. users modifying their roles or shipment owners).
- **Improvement:** Enforces strict payload validation, strips unknown variables (preventing parameter pollution), and returns unified `422 Unprocessable Entity` responses on invalid inputs.

### 4. Cryptographic Upgrades (Bcrypt Password Hashing)
- **Refactoring:** Replaced insecure `md5` hashing with `bcrypt` using 12 rounds on user registration and login password verification.
- **Reason:** MD5 is cryptographically broken, collision-prone, and susceptible to instant rainbow-table cracks.
- **Improvement:** High security for passwords against offline dictionary and brute force attacks.

### 5. Centralized Error Handling
- **Refactoring:** Extracted error handlers into `src/middlewares/error.middleware.js` and defined custom error classes (`NotFoundError`, `UnauthorizedError`, `ConflictError`, `AppError`) in `src/utils/errors.util.js`. Delegated try/catch errors to `next(err)`.
- **Reason:** Standard inline promise catches and lack of global handlers led to server crashes (unhandled rejections) and leaked sensitive internal stack traces to the API client.
- **Improvement:** Standardized API error responses and simplified controller code by removing duplicate try/catch blocks.

### 6. Broken Access Control Remediation
- **Refactoring:** Implemented ownership checks on DELETE `/shipments/:id` in `src/services/shipment.service.js`.
- **Reason:** Previously, any authenticated user could delete any shipment in the system using just the shipment ID due to missing authorization checks.
- **Improvement:** Enforces resource access boundaries so users can only access/delete their own shipments unless they are admins.

### 7. Performance Optimization (N+1 Query Fix)
- **Refactoring:** Replaced loop-bound query lookups in the list shipments endpoint (`getShipmentsForUser`) with Mongoose `.populate('userId')`.
- **Reason:** Querying the database inside a `for` loop created an N+1 query problem, severely throttling server responsiveness as database records scaled.
- **Improvement:** Reduced DB traffic to a single optimized join-like query, dropping execution time and load drastically.

### 8. Inline Code Audit Smell Tags Removal
- **Refactoring:** Removed all `// SMELL:` comments from the active project code after resolving the highlighted flaws.
- **Reason:** The audit phase is complete and the flaws are fully corrected.
- **Improvement:** Cleaner, production-ready codebase without technical debt markers.
