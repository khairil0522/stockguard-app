<p>
  <img src="docs/stockguard-logo.png" alt="StockGuard" width="60">
  &nbsp;&nbsp;
</p> 

# StockGuard

### Inventory Management & Stock Reservation API

**StockGuard** is an inventory management, stock reservation, and booking platform built to manage product data, monitor stock levels, maintain accurate inventory movements, and support reservation workflows.

The project focuses on backend engineering practices, data integrity, transaction management, concurrency control, and reliable stock management using a modern Python-based technology stack.

---

## 🚀 Project Overview 

StockGuard provides an API-driven inventory management system with a web-based frontend.

Its main objectives are:

- Maintain consistent inventory quantities.
- Support stock adjustments and reservation workflows.
- Manage users, roles, and permissions.
- Provide secure and structured access control.
- Maintain data integrity through database constraints and transaction handling.


## ✨ Prerequisites

StockGuard supports two development environments: Local Development and Docker.

### Local Development

| Software | Version / Requirement |
|---|---|
| Python | 3.14.6 |
| PostgreSQL | Required |
| Redis / Memurai | Required |
| Node.js | 24.22.1 |
| npm | 12.2.3 |
| Git | Required |

### Docker Environment

| Software | Version |
|---|---|
| Docker | 29.10.1 |
| Docker Compose | 5.8.1 |

### Optional Tools

| Software | Version |
|---|---|
| pgAdmin 4 | 9.18 |


## ✨ Features


### Dashboard & Analytics

- [x] Dashboard overview
- [x] Total active products statistics
- [x] Total on-hand stock statistics
- [x] Reserved stock statistics
- [x] Low-stock items statistics
- [x] Stock movement chart with configurable period
- [x] Low-stock product monitoring
- [x] Recent activity monitoring
- [x] Product performance analytics
- [x] Daily, weekly, monthly, and yearly performance periods
- [x] Customer dashboard
- [x] Outstanding booking tracking
- [x] Customer purchase summary
- [x] Active booking tracking
- [x] Recent customer bookings
- [x] Role-based dashboard component visibility
- [x] Application health monitoring (SUPERADMIN only)

### Product Management

- [x] Create new products
- [x] Retrieve product list
- [x] Retrieve product details
- [x] View product inventory information
- [x] Update product information
- [x] Soft delete products using `is_active`
- [x] Reactivate inactive products
- [x] Duplicate SKU prevention

### Product Image Storage

- [x] Upload product image to private AWS S3 bucket
- [x] Image validation (JPEG, PNG, WebP, maximum size 5MB)
- [x] Store S3 object key in PostgreSQL
- [x] Generate temporary presigned URL
- [x] Delete product image without deleting product

### Inventory Management

- [x] Automatic inventory initialization when creating a product
- [x] Stock increase
- [x] Stock decrease
- [x] Available stock calculation
- [x] Reserved stock validation
- [x] Stock movement history
- [x] Stock adjustment reason tracking
- [x] Previous and new stock tracking
- [x] Database row locking using `SELECT FOR UPDATE`
- [x] Prevent stock decrease below reserved quantity
- [x] Inventory consistency validation

### Stock Reservation & Booking

- [x] Booking creation
- [x] Booking item management
- [x] Stock reservation during booking
- [x] Available stock validation
- [x] Booking expiration timestamp
- [x] Booking confirmation
- [x] Booking cancellation
- [x] Booking expiration logic
- [x] Automatic reservation release on cancellation
- [x] Automatic reservation release on expiration
- [x] Customer booking ownership filtering
- [x] Admin booking overview
- [x] Booking retrieval with items
- [x] Booking quantity consistency validation
- [x] Reservation integrity validation
- [x] Fraud/security detection during booking lifecycle
- [x] Booking status management

### Authentication & Authorization

- [x] JWT-based authentication
- [x] Authenticated user profile retrieval
- [x] User registration
- [x] User creation
- [x] User retrieval
- [x] User update
- [x] User soft deactivation
- [x] User blocking
- [x] Role-Based Access Control (RBAC)
- [x] Backend permission enforcement
- [x] Role and permission assignment workflows
- [x] Multi-role user support
- [x] Protected system role handling
- [x] SUPERADMIN wildcard permission support
- [x] Public customer registration
- [x] Profile management
- [x] Avatar selection
- [x] Change password
- [x] Authentication audit logging
- [x] Forgot password
- [x] Password reset via email
- [ ] Remember me
- [ ] Security Notification

### User & Role Management

- [x] User model
- [x] Role model
- [x] Permission model
- [x] User-role association model
- [x] Role-permission association model
- [x] Customer profile model (`UserCustomer`)
- [x] ORM relationships using SQLAlchemy
- [x] Role listing and detail retrieval
- [x] Custom role creation
- [x] Role update
- [x] Role activation/deactivation
- [x] Protected system role handling
- [x] Retrieve all permissions for a role
- [x] Show permission assignment status
- [x] Assign permissions to a role
- [x] Bulk permission assignment
- [x] Remove permissions from a role
- [x] Prevent duplicate role-permission assignments
- [x] Return `assigned=true/false` state for frontend dual-list UI

### Audit Trail & Security Monitoring

- [x] Record important user and business activities
- [x] Authentication audit logging
- [x] User activity and security audit logging
- [x] Product audit logging
- [x] Stock adjustment audit logging
- [x] Booking audit logging
- [x] RBAC audit logging
- [x] Role assignment audit trail
- [x] Role-permission assignment/removal audit trail
- [x] Support `USER` and `SYSTEM` actors
- [x] Store before/after state for audited changes
- [x] Transaction-aware audit logging
- [x] Security event logging
- [x] Fraud detection event logging
- [x] Audit severity classification
- [x] Event metadata storage

### Caching & Background Processing

- [x] Redis integration
- [x] Product list caching using cache-aside strategy
- [x] Cache hit/miss handling
- [x] Cache invalidation after product updates
- [x] Booking cache invalidation
- [x] Role-based booking cache invalidation
- [x] APScheduler integration
- [x] Automatic processing of expired pending bookings
- [x] Reservation release during booking expiration

### Workspace Settings

- [x] Workspace settings API
- [x] Retrieve workspace settings
- [x] Update workspace settings
- [x] Workspace name configuration
- [x] Timezone configuration
- [x] Currency configuration
- [x] Low-stock threshold configuration
- [x] Reservation expiration configuration
- [x] Alert delivery preferences

### Data Validation & Integrity

- [x] Duplicate SKU prevention
- [x] Non-negative stock validation
- [x] Reserved quantity cannot exceed on-hand quantity
- [x] Insufficient stock protection
- [x] Database constraints
- [x] Transaction handling
- [x] Row-level locking for concurrent stock adjustments
- [x] Row-level locking for stock reservations
- [x] Booking reservation consistency validation

### Frontend

- [x] Operational dashboard
- [x] Customer dashboard
- [x] Product listing
- [x] Product creation
- [x] Product detail
- [x] Product information
- [x] Product update
- [x] Product deactivation (soft delete)
- [x] Product reactivation
- [x] Product image management
- [x] Inventory overview
- [x] Inventory detail
- [x] Product-specific stock movement history
- [x] Stock adjustment form
- [x] Product selection for stock adjustment
- [x] INCREASE / DECREASE selection
- [x] Stock adjustment submission
- [x] Submission loading state and double-submit prevention
- [x] Success and error notifications
- [x] Form reset after successful adjustment
- [x] Role-based dashboard visibility
- [x] Responsive dashboard layout
- [x] Workspace settings interface
- [x] User registration interface
- [x] Customer product catalog
- [x] User profile management
- [x] Profile information update
- [x] Avatar selection with local assets
- [x] Avatar synchronization between Profile and Header
- [x] Change Password interface
- [x] Password visibility toggle
- [x] Responsive profile layout
- [x] Standalone error pages (403, 404, 500, 503)
- [x] Protected frontend routes based on authentication and permissions
- [x] Forgot Password interface
- [x] Reset Password interface
- [x] Password reset token validation
- [x] Password reset form validation
- [x] Invalid and expired reset link handling

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Backend | Python, FastAPI |
| ORM | SQLAlchemy 2.0 |
| Database | PostgreSQL |
| Migration | Alembic |
| Validation | Pydantic |
| Frontend | React |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| HTTP Client | Axios |
| API Documentation | Swagger UI |
| Storage | AWS S3 |
| AWS SDK | Boto3 |
| Containerization | Docker, Docker Compose |
| Cache | Redis | 

---

## 🏗️ Architecture

StockGuard follows a layered backend architecture using FastAPI and SQLAlchemy 2.0 asynchronous database access.
The architecture separates HTTP request handling, business logic, database access, and external service integrations to maintain clear responsibilities between application components.

![StockGuard Software Architecture](docs/architecture.png)

### Request Data Flow

The following diagram illustrates the end-to-end request and response flow from the React frontend through the FastAPI application layers to PostgreSQL and back to the client.

![General Request Data Flow](docs/request-data.png)

### Booking and Inventory Reservation Flow

StockGuard uses database row-level locking with `SELECT FOR UPDATE` to protect inventory consistency during concurrent booking requests.
The inventory record is locked before checking available stock and updating the reserved quantity.

![Booking and Inventory Flow](docs/booking-inventory-flow.png)

### Repository Layer Architecture

![Repository Architecture](docs/repository-layer.png)

### Product Image Request Flow

Product image operations are handled through ProductService and delegated to StorageService for private object storage operations in AWS S3.

![Product Image Request](docs/product-image-request.png)

### Product Image Metadata

Product image files are stored in AWS S3, while PostgreSQL stores the `image_key` used to reference the corresponding object.
Temporary access is provided through presigned URLs.

![Product Image Metadata](docs/product-image-metadata.png)

### Product Caching Flow

StockGuard uses Redis as a cache layer for frequently accessed product list data.

![Product Caching Data](docs/caching-data.png)

The product list cache follows a cache-aside strategy:

1. Check whether the requested data exists in Redis.
2. Return cached data when available.
3. Retrieve data from PostgreSQL when the cache is missing.
4. Store the retrieved data in Redis.
5. Invalidate related cache entries after successful product write operations.

### Booking Business Logic

Booking access rules and lifecycle operations are handled in the service layer rather than directly in the router.
The booking service determines the booking scope based on the authenticated user's role.

![Booking Business Logic](docs/booking-business-logic.png)

The router is responsible for HTTP request routing, authentication dependencies, and passing the authenticated user's identity to the service layer.
Business rules remain centralized in the service layer.

### Audit Trail Flow

![Audit Trail Flow](docs/audit-trail-flow.png)

StockGuard records audit events at the service layer.
Audit records are persisted together with the corresponding business changes within the same database transaction where applicable. This helps maintain consistency between business operations and their audit records.


### Backend Responsibilities

| Layer | Responsibility |
|---|---|
| Main Application | FastAPI application setup, middleware, and router registration |
| Router Aggregator | Combines versioned API routers under `/api/v1` |
| Feature Router | Handles HTTP endpoints and response mapping |
| Schema | Request validation and response serialization |
| Service | Business logic, transactions, and database operations |
| Repository | Encapsulates database queries and data-access operations |
| Model | Database structure and relationships |
| Database | Persistent data storage |
| Errors | Centralized application exception handling and error responses |
| Storage Service | Handles object storage operations such as upload, delete, and presigned URL generation |
| Cache Layer | Handles Redis caching and cache invalidation for frequently accessed data |


### Repository Layer

The Repository layer encapsulates database query and data-access operations used by the service layer.

The service layer remains responsible for business rules, transaction boundaries, and audit logging.

![Repository Layer](docs/repository-flow.png)

Repositories are organized by domain rather than using a single generic repository for all entities.

Examples include:
- ProductRepository
- InventoryRepository
- BookingRepository
- UserRepository
- RoleRepository
- PermissionRepository
- StockMovementRepository
- DashboardRepository
- WorkspaceSettingRepository
- DashboardCustomerRepository

### Async Database Architecture

StockGuard uses SQLAlchemy 2.0 with `AsyncSession` for asynchronous database access.

The database session is provided through FastAPI dependency injection:

```python
async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as db:
        yield db
```

Database I/O operations use `await`, while SQLAlchemy query construction remains synchronous. 

Examples:

```python
result = await db.scalars(statement)
items = result.all()
```

and:

```python
inventory = await db.scalar(
    select(Inventory)
    .where(Inventory.product_id == product_id)
    .with_for_update()
)
```

#### Transaction Handling Convention

StockGuard uses explicit transaction handling for service-layer write operations.
For simple write operations, the application uses:

```python
db.add(entity)
await db.commit()
await db.refresh(entity)
```

For operations involving multiple related database changes that must succeed or fail together, the application uses an explicit transaction boundary:

```python
async with db.begin():
    ...
```

For protected CRUD endpoints that use require_permission(...), avoid opening a new transaction with async with db.begin() when the authorization dependency has already executed database queries using the same AsyncSession.

Transaction handling must therefore account for the session's existing transaction state and the atomicity requirements of each business operation.


---

## 📦 Core Data Concepts

### Product

Products represent items managed by the inventory system.
Each product contains information such as:

| Field | Description |
|---|---|
| `id` | Unique product identifier |
| `sku` | Unique product SKU |
| `name` | Product name |
| `unit_price` | Product unit price |
| `min_stock` | Minimum stock threshold |
| `description` | Optional product description |
| `is_active` | Product activation status |
| `image_key` | Optional image storage key |
| `created_at` | Creation timestamp |
| `updated_at` | Last updated timestamp |

Database constraints enforce:

```sql
unit_price >= 0
min_stock >= 0
```

Products support soft deactivation through the `is_active` field. Deactivated products remain stored in the database.
Product images are referenced through `image_key`, which stores the image storage key rather than the image URL.

### Inventory

Inventory stores stock information for each product.

| Field | Description |
|---|---|
| `product_id` | Product reference and primary key |
| `on_hand` | Physical stock quantity |
| `reserved_qty` | Quantity reserved for transactions |
| `available_qty` | Stock available for new reservations |
| `updated_at` | Last updated timestamp |

Available stock is calculated using:

```python
available_qty = on_hand - reserved_qty
```

`available_qty` is a Python property, not a database column.
Database constraints enforce the following rules:

```sql
on_hand >= 0
reserved_qty >= 0
reserved_qty <= on_hand
```

### StockMovement

Stock movements record inventory adjustments and provide a historical record of stock changes.
Each movement contains:

| Field | Description |
|---|---|
| `id` | Unique movement identifier |
| `product_id` | Reference to affected product |
| `movement_type` | Type of stock movement |
| `quantity` | Adjusted quantity |
| `previous_on_hand` | Stock quantity before adjustment |
| `new_on_hand` | Stock quantity after adjustment |
| `reason` | Reason for the adjustment |
| `created_at` | Movement creation timestamp |

Supported movement types in the application include INCREASE and DECREASE.
Database constraints enforce:

```sql
quantity > 0
previous_on_hand >= 0
new_on_hand >= 0
```

### Booking

A booking represents a product reservation made by a customer.
Each booking contains:

| Field | Description |
|---|---|
| `id` | Unique booking identifier |
| `user_id` | User who owns the booking |
| `booking_code` | Unique booking reference |
| `booking_status` | Current booking status |
| `expired_at` | Booking expiration timestamp |
| `created_by` | User who performed the booking creation  |
| `created_at` | Creation timestamp |
| `updated_at` | Last updated timestamp |

Booking statuses:

- `PENDING`
- `CONFIRMED`
- `CANCELLED`
- `EXPIRED`

### Booking Items 

Booking Items represent individual products included in a booking.

| Field | Description |
|---|---|
| `id` | Unique booking item identifier |
| `booking_id` | Reference to the parent booking |
| `product_id` | Reference to the reserved product |
| `qty` | Reserved quantity |
| `unit_price` | Product price captured at booking time |
| `created_at` | Creation timestamp |
| `updated_at` | Last updated timestamp |

Database constraints enforce:

```sql
qty > 0
unit_price >= 0
```

The unit_price field preserves the product price at the time the booking is created.

### Booking and Inventory Flow

Booking creation:
1. Lock the relevant inventory row.
2. Check available stock.
3. Validate the requested quantity.
4. Increase reserved_qty.
5. Create the booking and its booking items within a database transaction.

Booking confirmation:
1. Lock the relevant inventory rows.
2. Reduce reserved_qty.
3. Reduce on_hand.
4. Update the booking status to CONFIRMED.

Booking cancellation or expiration:
1. Release the reserved quantity.
2. Reduce reserved_qty.
3. Update the booking status accordingly.

These operations maintain inventory consistency during concurrent booking requests.

### User Management & Role-Based Access Control (RBAC)

The RBAC system controls access to application resources through roles and permissions.

Core entities:
| Model | Responsibility |
|---|---|
| `User` | Stores user identity and authentication-related data |
| `Role` | Defines user roles such as ADMIN, STAFF, and CUSTOMER |
| `Permission` | Defines application permissions |
| `UserRole` | Associates users with roles |
| `RolePermission` | Associates roles with permissions |

Association tables connect users to roles and roles to permissions.

`User`
Users represent application accounts.

| Field | Description |
|---|---|
| `id` | Unique user identifier |
| `username` | Unique username |
| `email` | Unique email address |
| `full_name` | User's full name |
| `password_hash` | Hashed password |
| `is_active` | Account activation status |
| `is_block` | Account blocking status |
| `created_by` | User who created the account |
| `avatar_key` | Optional avatar storage key |
| `avatar_color` | Optional avatar color |
| `created_at` | Creation timestamp |
| `updated_at` | Last updated timestamp |

Users can have assigned roles and an optional customer profile.

`Role`
Roles group permissions and determine the level of access granted to users.
| Field | Description |
|---|---|
| `id` | Unique role identifier |
| `name` | Unique role name |
| `description` | Optional role description |
| `is_active` | Role activation status |
| `is_system` | Indicates a system-defined role |
| `created_at` | Creation timestamp |
| `updated_at` | Last updated timestamp |

`Permission`
Permissions represent individual application access capabilities.
| Field | Description |
|---|---|
| `id` | Unique permission identifier |
| `code` | Unique permission code |
| `name` | Permission name |
| `description` | Optional permission description |
| `created_at` | Creation timestamp |

`UserRole`
The user_roles association model connects users with roles.

It also records:

- `assigned_by`: User who assigned the role.
- `assigned_at`: Role assignment timestamp.

The combination of `user_id` and `role_id` forms the composite primary key.

`RolePermission`

The role_permissions association model connects roles with permissions.
The combination of `role_id` and `permission_id` forms the composite primary key.
Foreign key relationships use cascading deletion for role and permission associations.

### Audit Trail

The audit trail records important application activities and changes.
It provides traceability for user actions and system-generated events, supporting operational monitoring and accountability.

Each audit record contains:
| Field | Description |
|---|---|
| `id` | Unique audit record identifier |
| `actor_type` | Actor category: USER or SYSTEM |
| `user_id` | Associated user, when applicable |
| `event_type` | ACTIVITY, SECURITY, or FRAUD |
| `action` | Recorded action |
| `entity_type` | Affected entity type |
| `entity_id` | Affected entity identifier |
| `description` | Optional event description |
| `event_metadata` | Optional JSONB event metadata |
| `severity` | INFO, LOW, MEDIUM, HIGH, or CRITICAL |
| `created_at` | Event timestamp |

Audit records support traceability of user activities and system-generated events.

### WorkspaceSetting

Workspace settings store application-wide configuration. Settings are organized into General, Inventory, Notifications, Access & Security, and System categories.
The model uses an integer primary key with a default value of 1.

| Category | Configuration |
|---|---|
| General | Workspace name, contact email, timezone, language, date format, currency |
| Inventory | Default warehouse, SKU prefix, low-stock threshold, stock control, reservation expiration |
| Notification | Low-stock alerts, Booking updates, stock-adjustment summaries, security alerts, delivery method |
| Access and security | Default role, session timeout, two-step verification, permission change logging |
| System | Activity log retention, default landing page, demo data visibility |

### Customer Profile 

Customer profiles store additional customer information associated with application users.
| Field | Description |
|---|---|
| `id` | Unique customer profile identifier |
| `user_id` | Unique reference to the associated user |
| `phone_number` | Optional contact number |
| `address` | Optional customer address |
| `company_name` | Optional company name |
| `created_at` | Creation timestamp |
| `updated_at` | Last updated timestamp |

Each user can have at most one customer profile through a one-to-one relationship.

## Authentication & Authorization

StockGuard uses JWT-based authentication and backend-enforced authorization.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login` | Authenticate user and obtain JWT access token |
| POST | `/auth/register` | Register new customer |
| GET | `/auth/me` | Get authenticated user information |
| GET | `/auth/roles` | Get authenticated user's roles |
| GET | `/auth/permissions` | Get authenticated user's permissions |
| PATCH | `/auth/me` | Update authenticated user profile |
| PATCH | `/auth/change-password` | Change authenticated user's password |
| POST | `/auth/forgot-password` | Request a password reset link via email |
| POST | `/auth/validate-reset-token` | Validate a password reset token |
| POST | `/auth/reset-password` | Reset password using a valid reset token |

Authentication uses the HTTP Bearer token scheme.

### Password Reset

StockGuard implements an email-based password reset workflow to allow users to securely recover access to their accounts.

The password reset process includes:

1. Users submit their registered email address.
2. The backend generates a cryptographically secure random reset token.
3. Only the SHA-256 hash of the reset token is stored in PostgreSQL.
4. The raw reset token is delivered through email.
5. Reset tokens have a configurable expiration time.
6. Previously issued active reset tokens are invalidated when a new reset request is generated.
7. The backend validates the token before allowing a password update.
8. Successfully used tokens are marked as consumed and cannot be reused.
9. Password reset operations are recorded through the authentication audit mechanism.

The reset workflow also handles invalid, expired, and unavailable account scenarios without exposing whether an email address exists in the system.

### Authorization

Authorization is enforced at the backend using role-based permissions.

The `require_permission()` dependency checks whether the authenticated user has the required permission before the endpoint executes.

Examples:

- `dashboard.read`

A valid JWT without the required permission results in HTTP `403 Forbidden`.

Invalid, expired, malformed, or inactive-user authentication attempts result in HTTP `401 Unauthorized`.

A user with the `*` permission is treated as having full permission access.

### Customer Profile

`UserCustomer` stores customer-specific profile information separately from the common `User` identity.

This keeps common identity and authentication-related data in `User`, while customer-specific information is maintained in a dedicated profile.

Current customer profile fields include:

- `phone_number`
- `address`
- `company_name`

A customer profile belongs to one `User`, while each `User` can have zero or one `UserCustomer` profile.

---

## 🔌 API Overview

Base URL:

- **Local:** `http://localhost:8000/api/v1`
- **Docker:** `http://localhost:8001/api/v1`

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/login` | Authenticate user and obtain JWT access token |
| POST | `/auth/register` | Register new customer |
| GET | `/auth/me` | Get authenticated user information |
| GET | `/auth/roles` | Get authenticated user's roles |
| GET | `/auth/permissions` | Get authenticated user's permissions |
| PATCH | `/auth/me` | Update authenticated user profile |
| PATCH | `/auth/change-password` | Change authenticated user's password |
| POST | `/auth/forgot-password` | Request a password reset link via email |
| POST | `/auth/validate-reset-token` | Validate a password reset token |
| POST | `/auth/reset-password` | Reset password using a valid reset token |

### Role Management

| Method | Endpoint | Permission | Description |
|---|---|---|---|
| GET | `/roles/` | `role.read` | Retrieve roles |
| GET | `/roles/{role_id}` | `role.read` | Retrieve role |
| POST | `/roles/` | `role.create` | Create custom role |
| PATCH | `/roles/{role_id}` | `role.update` | Update role |
| PATCH | `/roles/{role_id}/status` | `role.status` | Activate/deactivate role |

### Role-Permission Management

| Method | Endpoint | Permission | Description |
|---|---|---|---|
| GET | `/roles/{role_id}/permissions` | `permission.manage` | Retrieve permissions and assignment status |
| POST | `/roles/{role_id}/permissions` | `permission.manage` | Assign permissions |
| DELETE | `/roles/{role_id}/permissions` | `permission.manage` | Remove permissions |

### Product Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create product |
| GET | `/products` | Retrieve active products |
| GET | `/products/{product_id}` | Retrieve product details and inventory |
| PUT | `/products/{product_id}` | Update product information |
| PATCH | `/products/{product_id}/status` | Activate or deactivate product |

Product deactivation is implemented as a soft delete using `is_active`.

### Product Caching

`GET /products` uses Redis caching for the product list.

The cache follows a cache-aside strategy:

- Cache hit returns data directly from Redis.
- Cache miss retrieves data from PostgreSQL and stores the result in Redis.
- Product write operations invalidate the `products:page={page}:size={limit}` and `products:keys` cache entries after a successful database commit.

### Product Image Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | `/products/{product_id}/image` | Upload/replace product image |
| GET | `/products/{product_id}/image` | Generate temporary presigned URL |
| DELETE | `/products/{product_id}/image` | Remove product image |


### Stock Adjustment

| Method | Endpoint | Description |
|---|---|---|
| POST | `/stocks/products/{product_id}/stock-adjustments` | Create a stock adjustment |

Supported movement types:

| Movement | Description |
|---|---|
| `INCREASE` | Add stock quantity |
| `DECREASE` | Reduce stock quantity |

### Stock Movement

| Method | Endpoint | Description |
|---|---|---|
| GET | `/stocks/` | Retrieve latest stock movements |
| GET | `/stocks/{product_id}` | Retrieve stock movements by product |

Stock adjustments are validated against inventory state to prevent invalid stock operations.

### Booking

| Method | Endpoint | Description |
|---|---|---|
| POST | `/bookings` | Create a new booking |
| GET | `/bookings` | Retrieve bookings based on user role |
| POST | `/bookings/{booking_id}/confirm` | Confirm a pending booking |
| POST | `/bookings/{booking_id}/cancel` | Cancel a pending booking |
| POST | `/bookings/{booking_id}/expire` | Expire a pending booking |

Booking behavior:

- `CUSTOMER` can only retrieve their own bookings.
- `ADMIN` and `SUPERADMIN` can retrieve all bookings.
- Booking creation automatically reserves inventory.
- Booking confirmation converts reserved stock into consumed stock.
- Booking cancellation releases reserved stock.
- Booking expiration releases reserved stock.

### User Management

| Method | Endpoint | Permission | Description |
|---|---|---|---|
| GET | `/users` | `user.read` | Retrieve users |
| GET | `/users/{user_id}` | `user.read` | Retrieve user details |
| POST | `/users` | `user.create` | Create user |
| PATCH | `/users/{user_id}` | `user.update` | Update user profile |
| PATCH | `/users/{user_id}/role` | `user.assign` | Assign user role |
| DELETE | `/users/{user_id}` | `user.status` | Soft deactivate user |

### Role Assignment Rules

- `SUPERADMIN` cannot create or assign `SUPERADMIN`.
- `ADMIN` cannot create or assign `ADMIN`.
- `ADMIN` cannot create or assign `SUPERADMIN`.
- `ADMIN` can manage `CUSTOMER` and custom roles.
- `SUPERADMIN` can manage `ADMIN`, `CUSTOMER`, and custom roles.
- `SUPERADMIN` is treated as a protected system-level role.

### Dashboard

| Method | Endpoint | Permission | Description |
|---|---|---|---|
| GET | `/dashboard/stats` | `dashboard.read` | Retrieve dashboard statistics |
| GET | `/dashboard/stock-movement` | `dashboard.read` | Retrieve stock movement chart data |
| GET | `/dashboard/low-stock` | `dashboard.read` | Retrieve low-stock products |
| GET | `/dashboard/recent-activities` | `dashboard.read` | Retrieve recent audit activities |
| GET | `/dashboard/health` | `dashboard.manage` | Retrieve application health status |
| GET | `/dashboard/product-performance` | `dashboard.read` | Retrieve product sales performance |
| GET | `/dashboard/customer` | `dashboard.customer` | Retrieve customer dashboard data |

Retrieve outstanding bookings, purchase summary, active booking, and recent bookings for the authenticated customer.

### Workspace Settings

| Method | Endpoint | Permission | Description |
|---|---|---|---|
| GET | `/workspace-settings` | `dashboard.manage` | Retrieve workspace settings |
| PATCH | `/workspace-settings` | `dashboard.manage` | Update workspace settings |

---

## 🔐 Data Integrity & Concurrency

StockGuard uses database-level constraints, transaction handling, and row-level locking to protect inventory consistency.

One important implementation is row-level locking:

```python
select(Inventory).where(
    Inventory.product_id == product_id
).with_for_update()
```

This helps prevent concurrent stock operations from modifying the same inventory record without proper synchronization.

Database transactions are used for stock adjustments and other operations that require atomicity:

```python
async with db.begin():
    # Perform related database operations
```
> **Transaction convention:** Simple protected CRUD operations use explicit `commit()` and `refresh()` after database writes. `async with db.begin()` is reserved for operations that require an explicit atomic transaction boundary, such as multi-step inventory operations.

The system also validates that:

```text
on_hand >= 0
reserved_qty >= 0
reserved_qty <= on_hand
```

For stock decreases, the system prevents the operation when the resulting stock would fall below the reserved quantity.

### Booking Concurrency Control

Booking creation also uses row-level locking on the related inventory record.

```python
select(Inventory).where(
    Inventory.product_id == product_id
).with_for_update()
```

The inventory row is locked before checking and updating reserved_qty.

This ensures that concurrent booking requests cannot reserve the same available stock incorrectly.

Booking creation and reservation updates are handled atomically so that a failed booking does not leave partial reservation data behind.

---

## 🐳 Docker Environment

StockGuard supports a containerized development environment using Docker Compose.

### Services

| Service | Container | Host Port | Container Port |
|---|---|---:|---:|
| FastAPI | `stockguard-api` | `8001` | `8000` |
| PostgreSQL | `stockguard-postgres` | `5433` | `5432` |
| Redis | `stockguard-redis` | `6379` | `6379` |

Add the following instruction to the Dockerfile to disable Python output buffering and ensure logs are emitted in real time:

```dockerfile
ENV PYTHONUNBUFFERED=1
```

### Service Communication

Inside the Docker network, services communicate using their container/service names rather than `localhost`.

![Docker Environment](docs/docker-env.png)

The host machine accesses the API through:

http://localhost:8001

PostgreSQL remains accessible from the host through port 5433, while Redis uses port 6379.

### Background Scheduler

StockGuard uses APScheduler to automatically process expired pending bookings.

The scheduler periodically checks bookings where:

- `booking_status` is `PENDING`.
- `expired_at` is earlier than or equal to the current UTC time.

When a booking expires:

1. Booking status is changed from `PENDING` to `EXPIRED`.
2. Reserved inventory is released.
3. Booking audit activity is recorded.
4. Related Redis caches are invalidated.

The scheduler uses UTC consistently to avoid timezone mismatch between booking expiration timestamps and scheduler execution time.

The scheduler has been verified in both local and Docker environments.


## 🖥️ Running the Application

### Local Development

#### Backend Setup

Make sure PostgreSQL and Redis are running before starting the backend.

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment:

```bash
venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Configure the required environment variables in the `.env` file.

Run database migrations:

```bash
alembic upgrade head
```

Start the FastAPI development server:

```bash
uvicorn app.main:app --reload
```

The backend API will be available at:

- API: `http://localhost:8000`
- Swagger UI: `http://localhost:8000/docs`

#### Frontend Setup

Make sure the backend API is running before starting the frontend.
Navigate to the frontend directory:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend application will be available at:
- Frontend: `http://localhost:5173`

### Docker Environment

Build and start the application using Docker Compose:

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker compose ps
```

View backend API logs:

```bash
docker compose logs -f api
```

The backend API will be available at:

- API: `http://localhost:8001`
- Swagger UI: `http://localhost:8001/docs`

To stop the services:

```bash
docker compose down
```

> **Note:** Do not use `docker compose down -v` if you want to preserve PostgreSQL data stored in Docker volumes.

#### Environment Variables

Create a `.env` file in the backend root directory and configure the following environment variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection URL. |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | JWT access token expiration time in minutes. |
| `JWT_SECRET_KEY` | Secret key used to sign and verify JWT access tokens. |
| `JWT_ALGORITHM` | Algorithm used for JWT signing and verification. |
| `POSTGRES_PASSWORD` | PostgreSQL database password. |
| `AWS_ACCESS_KEY_ID` | AWS access key ID for S3 integration. |
| `AWS_SECRET_ACCESS_KEY` | AWS secret access key for S3 integration. |
| `AWS_REGION` | AWS region where the S3 bucket is located. |
| `AWS_S3_BUCKET` | S3 bucket name used for product image storage. |
| `REDIS_URL` | Redis connection URL used for caching. |

Use `.env.example` as a reference when configuring the environment.

Never commit actual credentials, secret keys, or passwords to version control.

---

## 🗺️ Roadmap

### Foundation

- [x] Initial backend setup
- [x] PostgreSQL integration
- [x] SQLAlchemy 2.0 integration
- [x] Async database session refactor
- [x] Alembic migration setup
- [x] Docker containerization
- [x] Docker Compose development environment

### Caching

- [x] Redis integration
- [x] Product list cache
- [x] Cache-aside strategy
- [x] Cache invalidation

### Product & Inventory

- [x] Product CRUD
- [x] Inventory initialization
- [x] Stock adjustment
- [x] Stock movement tracking
- [x] Dashboard
- [x] Product management frontend
- [x] Product detail frontend
- [x] Product update and deactivation frontend
- [x] Product reactivation frontend
- [x] Stock adjustment frontend

### Product Image Storage

- [x] Upload product image to private AWS S3 bucket
- [x] Image validation (JPEG, PNG, WebP, Max size 5MB)
- [x] Store S3 object key in PostgreSQL
- [x] Generate temporary presigned URL
- [x] Delete product image without deleting product

### User Management & RBAC

- [x] User Management database models
- [x] Role database model
- [x] Permission database model
- [x] User-role association
- [x] Role-permission association
- [x] UserCustomer profile model
- [x] Initial User Management and RBAC migration
- [x] UserCustomer migration
- [x] User registration
- [x] User authentication
- [x] User retrieval
- [x] User creation
- [x] User update
- [x] User soft deactivation
- [x] Backend authorization enforcement
- [x] Role and permission management workflows
- [x] Role management API
- [x] User role assignment API
- [x] Role-permission management API
- [x] Permission assignment/removal
- [x] Audit trail foundation
- [x] Authentication audit logging
- [x] User activity and security audit logging
- [x] Product audit logging
- [x] Stock adjustment audit logging
- [x] Booking audit logging
- [x] RBAC audit logging
- [x] Role assignment audit trail
- [x] Role-permission assignment/removal audit trail
- [x] User blocking
- [x] Customer registration page
- [x] Profile management page
- [x] Profile update integration
- [x] Avatar selection using local assets
- [x] Avatar synchronization between Profile and Header
- [x] Change password functionality
- [x] Frontend route protection using permissions
- [x] Role-based sidebar menu visibility
- [x] Standalone authorization and error pages (403, 404, 500, 503)
- [x] Forgot password functionality
- [x] Password reset token generation and hashing
- [x] Password reset token expiration
- [x] Previous reset token invalidation
- [x] One-time password reset token validation
- [x] Email-based password reset using SMTP
- [x] Password reset frontend integration
- [x] Password reset validation and error handling
- [ ] Extended audit logging for remaining business modules

### Reservation & Booking

- [x] Stock reservation workflow
- [x] Booking creation
- [x] Booking item management
- [x] Booking confirmation
- [x] Booking cancellation
- [x] Booking expiration logic
- [x] Customer booking ownership enforcement
- [x] Admin booking overview
- [x] Booking retrieval with items
- [x] Automatic booking expiration scheduler with APScheduler
- [x] UTC-based expiration handling
- [x] Automatic reservation release when booking expires
- [x] Scheduler execution verified in Docker environment
- [x] Booking lifecycle implementation
- [x] Booking lifecycle security validation

### Dashboard & Workspace

- [x] Admin dashboard statistics
- [x] Stock movement analytics
- [x] Low-stock monitoring
- [x] Recent activity monitoring
- [x] Application health monitoring
- [x] Product performance analytics
- [x] Customer dashboard
- [x] Workspace settings

### Testing

- [x] Unit testing for stock adjustment logic
- [x] Validation and error handling tests
- [ ] Booking integration testing
- [ ] Automated integration testing

---

## 🎯 Project Goals

StockGuard is also a practical engineering project focused on:

- RESTful API design
- Clean separation of concerns
- Database transaction management
- Asynchronous database access
- Concurrency control
- Inventory consistency
- Role-Based Access Control (RBAC)
- Backend and frontend integration
- Scalable application architecture
- Object storage integration (AWS S3)
- Secure temporary file access
- Audit trail and business activity tracking
- Repository pattern for database access separation
- Domain-oriented data access
- Redis caching and cache invalidation
- Profile management
- Avatar selection
- Change password
- Customer catalog
- Frontend authentication

---

## 📌 Project Status

**Active Development**

StockGuard currently has the core Product Management, Inventory Management, Stock Adjustment, Reservation & Booking, Dashboard, User Management, Role Management, and RBAC modules implemented.

The Booking module supports stock reservation, booking creation, confirmation, cancellation, expiration logic, customer ownership filtering, and role-based booking retrieval.

JWT authentication and backend authorization enforcement have been implemented, including user role assignment and role-permission management.

AWS S3 product image storage has been implemented, including private bucket storage, image validation, object key persistence, presigned URL access, and product image deletion.

An audit trail has been implemented for important authentication, user, product, stock adjustment, booking, and RBAC activities. Audit records are persisted within the same transaction as the corresponding business operation where applicable.

Redis caching has been implemented for frequently accessed Product data using a cache-aside strategy.

The Product list cache uses the `products:page={page}:size={limit}` Redis key and `products:keys`. Cache invalidation is performed after successful Product write operations to prevent stale cached data.

Docker Compose has also been configured to run the FastAPI API, PostgreSQL, and Redis services as a containerized development environment.

The frontend authentication and user management features have also been implemented, including customer registration, profile management, avatar selection and synchronization, and change password functionality. Frontend route protection is integrated with the backend RBAC system, using role-based menu visibility and permission-based access control.


The authentication module also supports email-based password recovery. Password reset tokens are securely generated, hashed before database storage, and validated against their expiration and usage status. Previously issued active tokens are invalidated when a new reset request is created.

The password reset workflow has been integrated with the React frontend and SMTP email delivery. Token validation, password updates, login using the new password, and rejection of previously used tokens have been verified.
---

*Built with Python, FastAPI, PostgreSQL, AWS S3, Boto3, Docker, Redis and React.*
