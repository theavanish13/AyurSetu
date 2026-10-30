# AyurSetu REST API Standards & Specification Guidelines

**Version:** 1.0.0  
**Effective Date:** October 2026  
**Scope:** Centralized NestJS REST API (`apps/api`) & API Consumers (`apps/web`, `apps/admin`)

---

## 1. Protocol & Versioning

* **Protocol:** HTTPS only.
* **Global Prefix:** All endpoints must be prefixed with `/api/v1`.
* **URI Casing:** Resource endpoints must use lowercase, plural, kebab-case:
  * Preferred: `/api/v1/service-applications`, `/api/v1/product-categories`
  * Avoid: `/api/v1/serviceApplication`, `/api/v1/products_list`

---

## 2. HTTP Verbs & Semantics

| HTTP Verb | Usage | Idempotent | Expected Status Code |
|---|---|---|---|
| `GET` | Retrieve resource or collection | Yes | `200 OK` |
| `POST` | Create a new resource or execute an action | No | `201 Created` or `200 OK` |
| `PATCH` | Partially update an existing resource | No | `200 OK` |
| `PUT` | Replace an entire resource | Yes | `200 OK` |
| `DELETE` | Delete or soft-delete a resource | Yes | `200 OK` or `204 No Content` |

---

## 3. Standard Response Envelopes

### 3.1 Single Resource Success Response
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "id": "c7a8b5e2-8921-4d3e-9081-3f412e8c1b2a",
    "name": "Ashwagandha Extract 500mg",
    "status": "APPROVED",
    "createdAt": "2026-10-30T10:00:00.000Z"
  },
  "timestamp": "2026-10-30T10:00:00.000Z"
}
```

### 3.2 Paginated Collection Success Response
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": "c7a8b5e2-8921-4d3e-9081-3f412e8c1b2a",
      "name": "Ashwagandha Extract 500mg"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "totalItems": 142,
    "totalPages": 8,
    "hasNextPage": true,
    "hasPrevPage": false
  },
  "timestamp": "2026-10-30T10:00:00.000Z"
}
```

### 3.3 Error Response Envelope
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request",
  "errors": [
    {
      "field": "licenseNumber",
      "rule": "isNotEmpty",
      "message": "AYUSH manufacturing license number is required"
    }
  ],
  "timestamp": "2026-10-30T10:00:00.000Z",
  "path": "/api/v1/manufacturers/verify"
}
```

---

## 4. Query Parameters: Pagination, Filtering & Sorting

* **Pagination:**
  * `page`: 1-based integer (default: `1`).
  * `limit`: Number of items per page (default: `20`, maximum: `100`).
* **Sorting:**
  * `sort`: Field name with direction prefix or suffix (`sort=createdAt:desc` or `sort=-createdAt`).
* **Filtering:**
  * Direct field equality: `?status=SUBMITTED&category=HERBAL`
  * Search queries: `?q=ashwagandha`
  * Date range filters: `?startDate=2026-01-01&endDate=2026-12-31`

---

## 5. Authentication & Tenant Headers

* **Bearer Token:** All authenticated endpoints require the `Authorization` header:
  ```
  Authorization: Bearer <JWT_ACCESS_TOKEN>
  ```
* **Tenant / Organization Header:** When performing operations in the context of an organization, clients must pass:
  ```
  X-Organization-Id: <ORGANIZATION_UUID>
  ```
  The backend guard validates that the user is an active member with appropriate role permissions in that organization.

---

## 6. OpenAPI / Swagger Documentation

Every NestJS controller method must provide:
* `@ApiOperation({ summary: '...', description: '...' })`
* `@ApiResponse({ status: 200, description: '...', type: ResponseDto })`
* `@ApiResponse({ status: 400, description: 'Validation failed' })`
* `@ApiResponse({ status: 401, description: 'Unauthorized' })`
* `@ApiResponse({ status: 403, description: 'Forbidden resource' })`
* Interactive documentation must always be accessible at `http://localhost:4000/docs`.
