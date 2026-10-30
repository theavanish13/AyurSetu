# AyurSetu Central API Specification

## Standards & Conventions

- **Base URL**: `/api/v1`
- **Protocol**: RESTful HTTP/JSON
- **Authentication**: Bearer JWT tokens (`Authorization: Bearer <token>`)
- **Interactive Documentation**: Swagger UI at `/docs`

## Standard Envelope Format

### Success

```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2026-10-30T10:00:00.000Z"
}
```

### Error

```json
{
  "success": false,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Detailed error message",
    "details": { ... }
  },
  "path": "/api/v1/resource",
  "timestamp": "2026-10-30T10:00:00.000Z"
}
```

## Endpoints

- `GET /api/v1/health`: Real-time system health and database heartbeat.
- `POST /api/v1/auth/login`: Issue access and refresh tokens.
- `POST /api/v1/auth/register`: Onboard users and organizations.
- `GET /api/v1/regulatory/cases`: List regulatory consultancy cases.
- `GET /api/v1/products`: Search and browse verified AYUSH products.
