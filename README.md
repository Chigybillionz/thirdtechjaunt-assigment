# GigFlow Pro Onboarding API

A robust Service Provider Management System API built with Node.js, Express, and MongoDB.

##  Project Overview

GigFlow is a platform connecting independent contractors (freelancers) with local clients. This API handles professional profiles, skill categorization, and a verification workflow.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (Atlas or Compass)
- npm or yarn

### Installation

1. **Clone or extract the project**

```bash
cd assigment2
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Update `MONGODB_URI` with your MongoDB connection string
   - Set your desired `PORT` (default: 5000)

```bash
# .env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/gigflow?retryWrites=true&w=majority
```

4. **Start the server**

```bash
npm start
```

Server will run on `http://localhost:5000`

## Data Model

| Field         | Type    | Details                                     |
| :------------ | :------ | :------------------------------------------ |
| fullName      | String  | Required, trim whitespace                   |
| email         | String  | Required, Unique, lowercase                 |
| phoneNumber   | String  | Required                                    |
| skillCategory | String  | e.g., 'Web Dev', 'Plumbing', 'Design', etc. |
| gender        | String  | Enum: ['Male', 'Female', 'Other']           |
| address       | String  | Provider's base of operations               |
| isVerified    | Boolean | Default: false                              |

## 🔌 API Endpoints

### Create Provider

```http
POST /providers
Content-Type: application/json

{
  "fullName": "okorie chigozie",
  "email": "okoriechigozie99@gmail.com",
  "phoneNumber": "+234",
  "skillCategory": "Web Dev",
  "gender": "Male",
  "address": "123 Main Street, enugu statte nigeria"
}
```

### Get All Providers

```http
GET /providers
```

**With Skill Filter:**

```http
GET /providers?skill=Web%20Dev
```

### Get Specific Provider

```http
GET /providers/:id
```

### Update Provider

```http
PATCH /providers/:id
Content-Type: application/json

{
  "fullName": "okorie chigozie",
  "phoneNumber": "+2347081104"
}
```

### Verify Provider

```http
PATCH /providers/:id/verify
```

### Delete Provider

```http
DELETE /providers/:id
```

## 🔒 Features

✅ **Custom Verification Route** - Dedicated endpoint to verify providers  
✅ **Skill Search** - Filter providers by skill category  
✅ **Duplicate Prevention** - 409 Conflict for existing emails  
✅ **Global Error Handling** - Graceful 404 and 500 responses  
✅ **Data Validation** - Mongoose schema validation  
✅ **Timestamps** - Automatic createdAt and updatedAt fields

## 📁 Project Structure

```
assigment2/
├── models/
│   └── ServiceProvider.js      # Mongoose schema
├── routes/
│   └── providers.js            # API endpoints
├── middleware/
│   └── errorHandler.js         # Global error handling
├── server.js                   # Main server file
├── package.json                # Dependencies
├── .env                        # Environment variables (local)
├── .env.example                # Environment template
├── sample_verified_provider.json # Sample data
└── README.md                   # This file
```

## 🧪 Testing with Postman/cURL

### Create a Provider

```bash
curl -X POST http://localhost:5000/providers \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "phoneNumber": "+1-234-567-8900",
    "skillCategory": "Web Dev",
    "gender": "Male",
    "address": "123 Main Street"
  }'
```

### Get All Providers

```bash
curl http://localhost:5000/providers
```

### Filter by Skill

```bash
curl http://localhost:5000/providers?skill=Web%20Dev
```

### Verify a Provider

```bash
curl -X PATCH http://localhost:5000/providers/<PROVIDER_ID>/verify
```

## 🛠️ Error Handling

The API returns standardized error responses:

**Duplicate Email (409)**

```json
{
  "success": false,
  "message": "Profile already exists with this email"
}
```

**Not Found (404)**

```json
{
  "success": false,
  "message": "Provider not found"
}
```

**Validation Error (400)**

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": ["Full name is required", "Email is required"]
}
```

**Server Error (500)**

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

## 📝 Sample Verified Provider

See `sample_verified_provider.json` for a complete example of a verified provider object.

## 👨‍💻 Author

Junior Backend Developer at GigFlow

## 📄 License

ISC
