# SmartKhedut Backend API Specification

## 1. Project Overview

SmartKhedut is an agriculture-focused mobile application for farmers, buyers, sellers, and administrators. The app includes product listing, marketplace, government schemes, weather, mandi pricing, crop scanner, community posts, and profile management.

The backend must support:
- User authentication and authorization
- Product marketplace APIs
- Marketplace listings APIs
- User profile and settings
- Admin panel operations
- Media uploads and notifications
- Agriculture data modules like schemes, weather, mandi prices, and news

---

## 2. App Modules and Required Backend APIs

### 2.1 Authentication
- Login
- Register
- OTP verification
- Forgot password
- Reset password
- Change password
- Logout
- Role-based access (farmer, buyer, seller, admin)

### 2.2 Home Screen
- Weather data
- Mandi rate data
- Government schemes
- News feed

### 2.3 Product Module
- All products listing
- Product filtering by category
- Search by product title or seller
- Product detail
- Add product
- Edit product
- Delete product
- Favorite product

### 2.4 Marketplace Categories
- Category list
- Listing by category
- Filter by price, search, and location
- Listing detail
- Save favorite listing
- Contact seller / WhatsApp lead
- Add listing

### 2.5 Profile Screen
- View profile
- Update profile
- Change password
- Notifications
- Saved listings
- My products
- Logout

### 2.6 Crop Scanner / Community
- Community posts list
- Create post
- Post detail
- Like post
- Comment on post
- Crop disease analysis
- Crop scan history

### 2.7 Admin Panel
- Dashboard summary
- Manage users
- Manage products
- Manage marketplace listings
- Manage schemes
- Manage news
- Manage notifications
- Report moderation

---

## 3. Authentication Flow

### Registration Flow
1. User enters full name, phone, email, password, location, and role.
2. Backend creates a user and sends OTP.
3. User verifies OTP.
4. After verification, profile becomes active.
5. User logs in with phone/email and password.
6. Backend returns access token and refresh token.

### Login Flow
- Endpoint: POST /api/v1/auth/login
- Input: phone/email + password
- Output: user object + JWT access token + refresh token

### Protected Routes
All user-specific endpoints must require:
- Authorization: Bearer <accessToken>

### Token Rules
- Access token expiry: 24 hours or configurable
- Refresh token expiry: 30 days
- Return 401 for invalid/expired token

---

## 4. API List

## 4.1 Authentication APIs

### 1. Register User
- Method: POST
- URL: /api/v1/auth/register

Request body:
{
  "fullName": "Ramesh Patel",
  "phone": "9876543210",
  "email": "ramesh@gmail.com",
  "password": "Test@123",
  "state": "Gujarat",
  "district": "Ahmedabad",
  "village": "Bopal",
  "userType": "farmer"
}

Response:
{
  "success": true,
  "message": "OTP sent successfully",
  "data": {
    "userId": "uuid",
    "otpSentTo": "9876543210",
    "isVerified": false
  }
}

### 2. Verify OTP
- Method: POST
- URL: /api/v1/auth/verify-otp

Request body:
{
  "userId": "uuid",
  "otp": "123456"
}

Response:
{
  "success": true,
  "message": "OTP verified successfully",
  "data": {
    "userId": "uuid",
    "verified": true
  }
}

### 3. Login
- Method: POST
- URL: /api/v1/auth/login

Request body:
{
  "phone": "9876543210",
  "password": "Test@123"
}

Response:
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "fullName": "Ramesh Patel",
      "phone": "9876543210",
      "role": "farmer",
      "state": "Gujarat"
    },
    "accessToken": "jwt_access_token",
    "refreshToken": "jwt_refresh_token"
  }
}

### 4. Forgot Password
- Method: POST
- URL: /api/v1/auth/forgot-password

Request body:
{
  "phone": "9876543210"
}

### 5. Verify Reset OTP
- Method: POST
- URL: /api/v1/auth/verify-reset-otp

Request body:
{
  "phone": "9876543210",
  "otp": "123456"
}

### 6. Reset Password
- Method: POST
- URL: /api/v1/auth/reset-password

Request body:
{
  "phone": "9876543210",
  "otp": "123456",
  "newPassword": "NewPass@123"
}

### 7. Change Password
- Method: PUT
- URL: /api/v1/user/change-password
- Auth required

Request body:
{
  "oldPassword": "OldPass@123",
  "newPassword": "NewPass@123"
}

### 8. Logout
- Method: POST
- URL: /api/v1/auth/logout
- Auth required

---

## 4.2 User Profile APIs

### 9. Get User Profile
- Method: GET
- URL: /api/v1/user/profile
- Auth required

Response:
{
  "success": true,
  "data": {
    "id": "uuid",
    "fullName": "Ramesh Patel",
    "phone": "9876543210",
    "email": "ramesh@gmail.com",
    "state": "Gujarat",
    "district": "Ahmedabad",
    "village": "Bopal",
    "role": "farmer",
    "avatarUrl": "https://...",
    "isVerified": true
  }
}

### 10. Update User Profile
- Method: PUT
- URL: /api/v1/user/profile
- Auth required

Request body:
{
  "fullName": "Ramesh Patel",
  "email": "ramesh@gmail.com",
  "state": "Gujarat",
  "district": "Ahmedabad",
  "village": "Bopal",
  "avatarUrl": "https://..."
}

### 11. Get User Products
- Method: GET
- URL: /api/v1/user/products
- Auth required

### 12. Get Saved Listings
- Method: GET
- URL: /api/v1/user/saved-listings
- Auth required

### 13. Get Notifications
- Method: GET
- URL: /api/v1/user/notifications
- Auth required

---

## 4.3 Product APIs

### 14. Get All Products
- Method: GET
- URL: /api/v1/products

Query params:
- category
- search
- sortBy = newest|priceLow|priceHigh
- page
- limit
- state
- district

Example:
GET /api/v1/products?category=vegetables&search=tomato&sortBy=newest&page=1&limit=20

Response:
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "prod_123",
        "title": "Fresh Tomato",
        "category": "vegetables",
        "price": 25,
        "unit": "kg",
        "quantity": 200,
        "seller": {
          "id": "user_1",
          "name": "Maheshbhai Parmar"
        },
        "location": "Vadodara, Gujarat",
        "imageUrls": ["https://example.com/1.jpg"],
        "rating": 4.3,
        "isVerified": true,
        "createdAt": "2026-08-11T10:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150
    }
  }
}

### 15. Get Product Details
- Method: GET
- URL: /api/v1/products/:id

### 16. Create Product
- Method: POST
- URL: /api/v1/products
- Auth required

Request body:
{
  "title": "Fresh Tomatoes",
  "description": "Freshly harvested and organic",
  "category": "vegetables",
  "price": 30,
  "quantity": 150,
  "unit": "kg",
  "location": "Ahmedabad, Gujarat",
  "imageUrls": ["https://example.com/1.jpg", "https://example.com/2.jpg"]
}

### 17. Update Product
- Method: PUT
- URL: /api/v1/products/:id
- Auth required

### 18. Delete Product
- Method: DELETE
- URL: /api/v1/products/:id
- Auth required

### 19. Favorite Product
- Method: POST
- URL: /api/v1/products/:id/favorite
- Auth required

---

## 4.4 Marketplace APIs

### 20. Get Marketplace Categories
- Method: GET
- URL: /api/v1/marketplace/categories

Response:
{
  "success": true,
  "data": [
    { "id": "tractor", "name": "Tractor", "emoji": "🚜" },
    { "id": "cow", "name": "Cow", "emoji": "🐄" },
    { "id": "crop", "name": "Crop", "emoji": "🌾" }
  ]
}

### 21. Get Marketplace Listings
- Method: GET
- URL: /api/v1/marketplace/listings

Query params:
- category
- search
- state
- district
- sortBy
- page
- limit

Example:
GET /api/v1/marketplace/listings?category=tractor&sortBy=priceLow&page=1&limit=20

Response:
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "mk_001",
        "title": "Mahindra 575 DI Tractor",
        "category": "tractor",
        "price": 450000,
        "currency": "INR",
        "negotiable": true,
        "condition": "used",
        "year": 2019,
        "location": "Ahmedabad",
        "sellerName": "Rameshbhai",
        "phone": "9876543210",
        "views": 234,
        "imageUrl": "https://example.com/tractor.jpg",
        "createdAt": "2026-08-11T10:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 50
    }
  }
}

### 22. Get Marketplace Listing Detail
- Method: GET
- URL: /api/v1/marketplace/listings/:id

### 23. Create Marketplace Listing
- Method: POST
- URL: /api/v1/marketplace/listings
- Auth required

Request body:
{
  "title": "Mahindra 575 DI Tractor",
  "category": "tractor",
  "price": 450000,
  "negotiable": true,
  "condition": "used",
  "year": 2019,
  "location": "Ahmedabad",
  "description": "Good condition, 4WD",
  "phone": "9876543210",
  "imageUrls": ["https://example.com/1.jpg"]
}

### 24. Save Listing
- Method: POST
- URL: /api/v1/marketplace/listings/:id/save
- Auth required

### 25. Contact Seller
- Method: POST
- URL: /api/v1/marketplace/listings/:id/contact
- Auth required

Request body:
{
  "message": "I want to know more about this tractor."
}

---

## 4.5 Home APIs

### 26. Get Weather
- Method: GET
- URL: /api/v1/weather

Query params:
- lat
- lon
- city

### 27. Get Mandi Prices
- Method: GET
- URL: /api/v1/mandi/prices

Query params:
- state
- district
- commodity
- market

### 28. Get Government Schemes
- Method: GET
- URL: /api/v1/schemes

Query params:
- state
- category
- search

### 29. Get News Feed
- Method: GET
- URL: /api/v1/news

Query params:
- category
- state
- page

---

## 4.6 Crop Scanner / Community APIs

### 30. Get Community Posts
- Method: GET
- URL: /api/v1/community/posts

### 31. Create Community Post
- Method: POST
- URL: /api/v1/community/posts
- Auth required

Request body:
{
  "title": "Crop issue in wheat field",
  "content": "Need recommendation for yellowing leaves",
  "imageUrls": ["https://example.com/post1.jpg"],
  "category": "crop-health"
}

### 32. Get Post Details
- Method: GET
- URL: /api/v1/community/posts/:id

### 33. Like Post
- Method: POST
- URL: /api/v1/community/posts/:id/like
- Auth required

### 34. Comment on Post
- Method: POST
- URL: /api/v1/community/posts/:id/comment
- Auth required

Request body:
{
  "comment": "This looks like a nutrient deficiency issue."
}

### 35. Crop Disease Scan
- Method: POST
- URL: /api/v1/crop-scan/analyze

Request body:
{
  "imageUrl": "https://example.com/leaf.jpg",
  "cropType": "wheat",
  "location": "Mehsana"
}

Response:
{
  "success": true,
  "data": {
    "diseaseName": "Leaf Rust",
    "confidence": 92,
    "recommendation": "Use recommended fungicide and avoid excessive moisture",
    "severity": "medium"
  }
}

### 36. Crop Scan History
- Method: GET
- URL: /api/v1/crop-scan/history
- Auth required

---

## 4.7 Admin APIs

### 37. Admin Login
- Method: POST
- URL: /api/v1/admin/auth/login

### 38. Dashboard Summary
- Method: GET
- URL: /api/v1/admin/dashboard/summary
- Auth required (admin only)

Response:
{
  "success": true,
  "data": {
    "totalUsers": 1200,
    "activeFarmers": 780,
    "productsToday": 150,
    "marketListings": 340,
    "schemesPublished": 20
  }
}

### 39. Get Users
- Method: GET
- URL: /api/v1/admin/users

### 40. Update User Status
- Method: PUT
- URL: /api/v1/admin/users/:id/status

### 41. Get Products for Admin
- Method: GET
- URL: /api/v1/admin/products

### 42. Approve / Reject Product
- Method: PUT
- URL: /api/v1/admin/products/:id/approve

### 43. Delete Product from Admin Panel
- Method: DELETE
- URL: /api/v1/admin/products/:id

### 44. Get Marketplace Listings for Admin
- Method: GET
- URL: /api/v1/admin/marketplace/listings

### 45. Approve Marketplace Listing
- Method: PUT
- URL: /api/v1/admin/marketplace/listings/:id/approve

### 46. Manage Government Schemes
- Method: GET /api/v1/admin/schemes
- Method: POST /api/v1/admin/schemes
- Method: PUT /api/v1/admin/schemes/:id
- Method: DELETE /api/v1/admin/schemes/:id

### 47. Manage News
- Method: GET /api/v1/admin/news
- Method: POST /api/v1/admin/news
- Method: PUT /api/v1/admin/news/:id
- Method: DELETE /api/v1/admin/news/:id

### 48. Send Notification
- Method: POST
- URL: /api/v1/admin/notifications/send

### 49. Manage Reports
- Method: GET /api/v1/admin/reports
- Method: PUT /api/v1/admin/reports/:id/resolve

---

## 5. Data Models

### User
- id
- fullName
- phone
- email
- passwordHash
- role
- state
- district
- village
- avatarUrl
- isVerified
- createdAt
- updatedAt

### Product
- id
- title
- description
- category
- price
- quantity
- unit
- location
- sellerId
- imageUrls
- views
- rating
- isVerified
- createdAt

### Marketplace Listing
- id
- title
- category
- price
- negotiable
- condition
- year
- location
- sellerId
- phone
- description
- imageUrls
- views
- status
- createdAt

### Scheme
- id
- title
- description
- state
- category
- link
- isActive
- publishDate

### News
- id
- title
- summary
- category
- source
- link
- publishedAt

---

## 6. Response Format

### Success Response
{
  "success": true,
  "message": "Data fetched successfully",
  "data": {}
}

### Error Response
{
  "success": false,
  "message": "Invalid token",
  "error": {
    "code": "UNAUTHORIZED",
    "details": "Token expired"
  }
}

---

## 7. Security Requirements

- Use JWT authentication
- Hash passwords using bcrypt
- Validate all inputs
- Use OTP with expiration of 5 minutes
- Rate limit auth endpoints
- Use CORS restrictions
- Restrict admin APIs to admin role only
- Use signed URLs or S3 uploads for media
- Log suspicious activity
- Return 401 for invalid token and 403 for forbidden user roles

---

## 8. Recommended Backend Stack

- Node.js
- Express.js or NestJS
- MongoDB or PostgreSQL
- JWT
- Multer or S3 for uploads
- Redis for caching/OTP/session validation
- SMS / OTP provider
- Nodemailer for email flows

---

## 9. Suggested Priority Order

### Phase 1 (Must have)
- Auth APIs
- User profile APIs
- Product APIs
- Marketplace categories APIs
- Schemes API
- Weather and mandi APIs
- Admin dashboard basic APIs

### Phase 2 (Important)
- Community posts
- Crop disease scan
- Notifications
- Favorite listing and saved products

### Phase 3 (Enhancement)
- Advanced admin moderation
- Analytics and dashboard reports
- Better notification scheduling

---

## 10. Final Note for Backend Team

The app is currently using app screens such as:
- AllProduct
- MarketplaceCategories
- Profile
- Home
- GovtSchemesModule
- CropScanner
- Notification
- HelpCenter
- Authentication

All these screens require a structured backend with user auth, dynamic content, listings, profile data, and admin management. The key architecture should be:
- User app APIs for end-user flows
- Admin APIs for moderation and content management
- Shared services for upload, reports, OTP, and notification systems

This backend should be designed to support both mobile app usage and future admin panel development.
