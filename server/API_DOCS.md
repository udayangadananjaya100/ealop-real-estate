# 🌐 Ealop Real Estate API Documentation

> RESTful API for commercial property management platform

**Base URL:** `http://localhost:5000/api`

---

## 🔐 Authentication

Most endpoints require JWT authentication. Include the token in headers:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 📋 Table of Contents

- [Properties](#properties)
- [Authentication](#auth)
- [Contact/Inquiries](#contact)
- [Response Format](#response-format)
- [Error Codes](#error-codes)

---

## 🏢 Properties

### List Properties
```http
GET /api/properties
```

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 12) |
| `type` | string | Filter by type (Hotel/Office/Warehouse/Factory/Retail) |
| `district` | string | Filter by district |
| `minPrice` | number | Minimum price |
| `maxPrice` | number | Maximum price |
| `status` | string | Filter by status (available/sold/pending) |
| `featured` | boolean | Show only featured properties |
| `search` | string | Search in title/location/description |
| `sortBy` | string | Sort field (price/area/roi/date/featured) |
| `order` | string | Sort order (asc/desc) |

**Response:**
```json
{
  "success": true,
  "count": 50,
  "page": 1,
  "pages": 5,
  "properties": [
    {
      "id": "1",
      "title": "Luxury Hotel - Colombo",
      "type": "Hotel",
      "location": "Colombo 03",
      "district": "Colombo",
      "price": 850000000,
      "area": 45000,
      "roi": {
        "yearlyReturn": 7.2,
        "rentalYield": 6.8
      },
      "featured": true
    }
  ]
}
```

---

### Get Property by ID
```http
GET /api/properties/:id
```

**Response:**
```json
{
  "success": true,
  "property": {
    "id": "1",
    "title": "Luxury Hotel - Colombo",
    "description": "Premium 5-star hotel...",
    "features": ["Pool", "Gym", "Restaurant"],
    "images": [],
    "coordinates": [6.9271, 79.8612]
  }
}
```

---

### Get Property Statistics
```http
GET /api/properties/stats
```

**Response:**
```json
{
  "success": true,
  "stats": {
    "total": 50,
    "byType": {
      "Hotel": 15,
      "Office": 18
    },
    "byDistrict": {
      "Colombo": 25,
      "Gampaha": 15
    },
    "totalValue": 25000000000,
    "averagePrice": 500000000,
    "averageROI": "6.50"
  }
}
```

---

### Calculate Property ROI
```http
POST /api/properties/:id/roi
```

**Request Body:**
```json
{
  "monthlyRent": 5000000,
  "monthlyExpenses": 1000000
}
```

**Response:**
```json
{
  "success": true,
  "propertyId": "1",
  "propertyTitle": "Luxury Hotel",
  "roi": {
    "monthlyIncome": 5000000,
    "yearlyIncome": 60000000,
    "netMonthlyIncome": 4000000,
    "yearlyReturn": 7.2,
    "paybackPeriod": 14
  },
  "acquisitionCost": {
    "stampDuty": 42500000,
    "registration": 850000
  }
}
```

---

### Create Property (Admin)
```http
POST /api/properties
Authorization: Bearer TOKEN
```

**Request Body:**
```json
{
  "title": "New Property",
  "type": "Office",
  "location": "Colombo 07",
  "district": "Colombo",
  "price": 150000000,
  "area": 5000,
  "description": "Modern office space",
  "features": ["Parking", "Security"],
  "roi": {
    "expectedRent": 800000,
    "occupancyRate": 95,
    "yearlyReturn": 6.4
  },
  "featured": false
}
```

**Response:**
```json
{
  "success": true,
  "message": "Property created successfully",
  "property": { /* created property */ }
}
```

---

### Update Property (Admin)
```http
PUT /api/properties/:id
Authorization: Bearer TOKEN
```

---

### Delete Property (Admin)
```http
DELETE /api/properties/:id
Authorization: Bearer TOKEN
```

**Response:**
```json
{
  "success": true,
  "message": "Property deleted successfully"
}
```

---

## 🔑 Auth

### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+94771234567"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### Login
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "admin@ealop.lk",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "name": "Admin User",
    "email": "admin@ealop.lk",
    "role": "admin"
  }
}
```

---

### Get Current User
```http
GET /api/auth/me
Authorization: Bearer TOKEN
```

---

### Update Profile
```http
PUT /api/auth/profile
Authorization: Bearer TOKEN
```

**Request Body:**
```json
{
  "name": "Updated Name",
  "phone": "+94771234567",
  "currentPassword": "oldpass",
  "newPassword": "newpass"
}
```

---

## 💬 Contact

### Submit Inquiry
```http
POST /api/contact
```

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+94771234567",
  "subject": "Property Inquiry",
  "propertyType": "Hotel",
  "propertyId": "1",
  "message": "I'm interested in this property..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for your inquiry! We will get back to you within 24 hours.",
  "inquiryId": "uuid"
}
```

---

### List Inquiries (Admin)
```http
GET /api/contact
Authorization: Bearer TOKEN
```

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `status` | string | Filter by status (new/read/replied/closed) |
| `priority` | string | Filter by priority (low/normal/high) |
| `search` | string | Search in name/email/subject/message |

**Response:**
```json
{
  "success": true,
  "count": 25,
  "stats": {
    "total": 100,
    "new": 15,
    "read": 30,
    "replied": 40,
    "closed": 15
  },
  "inquiries": [
    {
      "id": "uuid",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "subject": "Property Inquiry",
      "message": "...",
      "status": "new",
      "priority": "normal",
      "createdAt": "2026-01-05T08:00:00.000Z"
    }
  ]
}
```

---

### Get Inquiry (Admin)
```http
GET /api/contact/:id
Authorization: Bearer TOKEN
```

---

### Update Inquiry (Admin)
```http
PUT /api/contact/:id
Authorization: Bearer TOKEN
```

**Request Body:**
```json
{
  "status": "replied",
  "priority": "high",
  "note": "Contacted via phone"
}
```

---

### Delete Inquiry (Admin)
```http
DELETE /api/contact/:id
Authorization: Bearer TOKEN
```

---

## 📝 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error Type",
  "message": "Detailed error message"
}
```

---

## ❌ Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Invalid/missing token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 500 | Internal Server Error |

---

## 🔒 Security

- All passwords are hashed using bcrypt
- JWT tokens expire after 30 days
- Admin-only endpoints require `role: "admin"`
- CORS enabled for specific origins
- Input validation on all endpoints

---

## 📊 Rate Limiting

Currently no rate limiting implemented.  
Recommended for production: 100 requests/15min per IP

---

## 🧪 Testing

Test the API using:
- **Browser:** http://localhost:5000/api
- **Postman:** Import collection
- **cURL:** See examples below

### cURL Examples

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@ealop.lk","password":"admin123"}'
```

**Get Properties:**
```bash
curl http://localhost:5000/api/properties?limit=5
```

**Create Property (with token):**
```bash
curl -X POST http://localhost:5000/api/properties \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"Test Property","type":"Office","location":"Colombo","price":100000000}'
```

---

**API Version:** 1.0.0  
**Last Updated:** January 2026  
**Status:** ✅ Production Ready
