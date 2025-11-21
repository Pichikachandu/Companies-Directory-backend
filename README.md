# Companies Directory - Backend

A simple RESTful API for the Companies Directory application, built with Node.js, Express, and MongoDB. This backend provides a read-only endpoint for retrieving company data.

## Prerequisites

- Node.js (v14 or later)
- npm (v6 or later) or Yarn
- MongoDB (v4.4 or later)

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/companies-directory
   NODE_ENV=development
   ```

4. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

   The server will start on `http://localhost:5000` by default.

## Database Seeding

To populate the database with sample data, run:

```bash
node seed.js
```

This will create sample companies with realistic data for testing and development.

## API Documentation

### Base URL
`http://localhost:5000/api`

### Endpoints

#### Get All Companies
- **URL**: `/companies`
- **Method**: `GET`
- **Description**: Retrieves a list of all companies
- **Response**:
  ```json
  [
    {
      "_id": "company_id",
      "name": "Company Name",
      "description": "Company description",
      "location": "City, Country",
      "industry": "Industry",
      "companySize": "1-10",
      "foundedYear": 2020,
      "website": "https://example.com"
    },
    ...
  ]
  ```
- **Error Responses**:
  - `500` - Server error

## Project Structure

```
backend/
├── models/         # Mongoose models
├── routes/         # API routes
├── server.js       # Server entry point
└── seed.js         # Database seeder
```

## Technologies Used

- Node.js
- Express.js
- MongoDB with Mongoose
- dotenv (for environment variables)

## Environment Variables

- `PORT`: Port to run the server on (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `NODE_ENV`: Application environment (development/production)

## Error Handling

The API returns appropriate HTTP status codes and JSON responses for different scenarios:

- `200 OK`: Successful request
- `500 Internal Server Error`: Server error

## Development

- The server will automatically restart when you make changes (using nodemon)
- The API runs on http://localhost:5000 by default
