Blog REST API
A complete Blog REST API built with Node.js, Express.js, MongoDB, and TypeScript featuring authentication, authorization, and clean API design.

✨ Features
✅ User authentication with JWT

✅ Role-based authorization

✅ CRUD operations for blog posts

✅ Soft delete functionality

✅ Pagination and filtering

✅ Input validation

✅ TypeScript support

✅ MongoDB with Mongoose

🏗️ Tech Stack
Runtime: Node.js

Framework: Express.js

Database: MongoDB with Mongoose ODM

Language: TypeScript

Authentication: JWT (JSON Web Tokens)

Password Hashing: bcryptjs

Validation: express-validator

Security: helmet, cors

🚀 Setup Instructions
Prerequisites
Node.js (v16 or higher)

npm or yarn

MongoDB Atlas account (or local MongoDB)

Installation
Clone the repository

bash
git clone <repository-url>
cd blog-api
Install dependencies

bash
npm install
Set up environment variables

bash
cp .env.example .env
Configure environment variables
Edit the .env file with your configuration:

env
PORT=3000
MONGODB_URI=mongodb+srv://blog_api:vXGAwivTv4Hw9c9g@cluster0.zfb50fd.mongodb.net/blogdb?retryWrites=true&w=majority
JWT_SECRET=mySuperSecretKey123!@#
JWT_EXPIRE=7d
NODE_ENV=development
Build and run the application

Development mode (with auto-reload):

bash
npm run dev
Production mode:

bash
npm run build
npm start
📁 Project Structure
text
src/
├── models/           # MongoDB models (User, Post)
├── controllers/      # Route controllers
├── middleware/       # Custom middleware (auth, validation)
├── routes/          # API route definitions
├── utils/           # Utility functions
├── types/           # TypeScript type definitions
└── app.ts           # Express application entry point
🔧 Required Environment Variables
Variable	Description	Example
PORT	Port number for the server	3000
MONGODB_URI	MongoDB connection string	mongodb+srv://user:pass@cluster.mongodb.net/dbname
JWT_SECRET	Secret key for JWT signing	your-super-secret-key-here
JWT_EXPIRE	JWT token expiration time	7d
NODE_ENV	Environment mode	development or production
🔐 API Endpoints
Authentication
POST /api/auth/register - Register a new user

POST /api/auth/login - Login user

GET /api/auth/me - Get current user (protected)

Posts
GET /api/posts - Get all posts (with filtering)

GET /api/posts/:slug - Get single post by slug

POST /api/posts - Create new post (protected)

PUT /api/posts/:id - Update post (author only)

DELETE /api/posts/:id - Delete post (soft delete, author only)

📝 Sample API Requests
1. Register User
bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
Response:

json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T10:00:00.000Z"
  }
}
2. Login User
bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
Response: Same as register response with JWT token.

3. Create Post (Protected)
bash
curl -X POST http://localhost:3000/api/posts \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Blog Post",
    "content": "This is the content of my first post...",
    "tags": ["blog", "first"],
    "status": "published"
  }'
Response:

json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "My First Blog Post",
    "slug": "my-first-blog-post",
    "content": "This is the content...",
    "author": "507f1f77bcf86cd799439011",
    "status": "published",
    "tags": ["blog", "first"],
    "createdAt": "2024-01-01T10:00:00.000Z",
    "updatedAt": "2024-01-01T10:00:00.000Z"
  }
}
4. Get All Posts (with filtering)
bash
# Get published posts with pagination
curl "http://localhost:3000/api/posts?page=1&limit=10"

# Search posts
curl "http://localhost:3000/api/posts?search=nodejs"

# Filter by tag
curl "http://localhost:3000/api/posts?tag=programming"

# Authenticated user can see drafts
curl "http://localhost:3000/api/posts?status=draft" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
5. Get Single Post
bash
curl "http://localhost:3000/api/posts/my-first-blog-post"
6. Update Post (Author Only)
bash
curl -X PUT http://localhost:3000/api/posts/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "status": "published"
  }'
7. Delete Post (Soft Delete)
bash
curl -X DELETE http://localhost:3000/api/posts/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
🔍 Filtering & Pagination
Query Parameters for GET /api/posts:
Parameter	Type	Description	Example
page	Integer	Page number (default: 1)	?page=2
limit	Integer	Items per page (1-100, default: 10)	?limit=20
search	String	Search in title or content	?search=javascript
tag	String	Filter by tag	?tag=nodejs
author	String	Filter by author ID	?author=507f1f77bcf86cd799439011
status	String	Filter by status (draft/published)	?status=draft
Note: status filter is only available for authenticated users and only shows their own posts.

🔐 Authentication & Authorization
Authentication Flow
Register or login to get JWT token

Include token in Authorization header: Bearer <token>

Token expires based on JWT_EXPIRE setting

Authorization Rules
✅ Any authenticated user can create posts

✅ Only the post author can update/delete their posts

✅ Public users can only view published posts

✅ Authenticated users may filter by status, but only see their own drafts

📊 Data Models
User Model
javascript
{
  name: String,        // Required
  email: String,       // Required, unique
  password: String,    // Required, hashed
  createdAt: Date      // Auto-generated
}
Post Model
javascript
{
  title: String,       // Required
  slug: String,        // Unique, auto-generated from title
  content: String,     // Required
  author: ObjectId,    // Reference to User
  status: String,      // 'draft' or 'published' (default: 'draft')
  tags: [String],      // Array of tags
  createdAt: Date,     // Auto-generated
  updatedAt: Date,     // Auto-updated
  deletedAt: Date      // Soft delete timestamp
}
🛡️ Error Handling
All error responses follow this format:

json
{
  "success": false,
  "message": "Error message"
}
Common HTTP Status Codes:

200: Success

201: Created

400: Bad Request (validation errors)

401: Unauthorized (invalid/missing token)

403: Forbidden (insufficient permissions)

404: Not Found

500: Internal Server Error

🧪 Testing the API
Using Postman
Import the Postman collection (if available)

Set environment variables in Postman:

base_url: http://localhost:3000

token: Your JWT token

Run requests in sequence: register → login → create post → etc.

Using curl
See the sample requests above for curl commands.

🚦 Development Scripts
bash
# Development (with auto-reload)
npm run dev

# Build TypeScript
npm run build

# Production
npm start

# Check TypeScript errors
npx tsc --noEmit
🐛 Troubleshooting
Common Issues
MongoDB Connection Error

Check your connection string format

Ensure IP is whitelisted in MongoDB Atlas

Verify network connectivity

JWT Errors

Ensure JWT_SECRET is set in .env

Token format: Authorization: Bearer <token>

Validation Errors

Check request body matches required schema

Ensure required fields are provided

TypeScript Errors

Run npx tsc --noEmit to check for TypeScript errors

Clear and rebuild: rm -rf dist/ && npm run build

📚 API Documentation
For detailed API documentation, check the API Documentation file or visit the API root endpoint:

bash
curl http://localhost:3000/
🤝 Contributing
Fork the repository

Create a feature branch

Commit your changes

Push to the branch

Create a Pull Request

📄 License
This project is licensed under the MIT License.

👨‍💻 Author
Olumide Olusan