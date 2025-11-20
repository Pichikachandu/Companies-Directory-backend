# Companies Directory - Backend

A RESTful API for the Companies Directory application, built with Node.js, Express, and MongoDB. This backend provides endpoints for managing company data, including CRUD operations and advanced filtering.

## Features

- RESTful API design
- MongoDB database integration
- Advanced filtering and search capabilities
- Pagination support
- Error handling and input validation
- Environment-based configuration
- CORS support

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
- **Query Parameters**:
  - `page` (optional): Page number (default: 1)
  - `limit` (optional): Items per page (default: 12)
  - `industry` (optional): Filter by industry
  - `companySize` (optional): Filter by company size
  - `fundingStage` (optional): Filter by funding stage
  - `companyType` (optional): Filter by company type
  - `locationId` (optional): Filter by location ID
  - `search` (optional): Search query (searches name, description, industry, etc.)
  - `sort` (optional): Sort field (e.g., `name`, `-foundedYear` for descending)

#### Get Single Company
- **URL**: `/companies/:id`
- **Method**: `GET`
- **URL Parameters**:
  - `id`: Company ID

#### Create Company
- **URL**: `/companies`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "name": "Company Name",
    "description": "Company description",
    "location": "City, Country",
    "locationId": "city-country",
    "industry": "Industry",
    "companySize": "1-10",
    "fundingStage": "Seed",
    "fundingAmount": 1000000,
    "employeeCount": 5,
    "foundedYear": 2020,
    "website": "https://example.com",
    "technologies": ["React", "Node.js"]
  }
  ```

#### Update Company
- **URL**: `/companies/:id`
- **Method**: `PUT`
- **URL Parameters**:
  - `id`: Company ID
- **Request Body**: Same as Create Company

#### Delete Company
- **URL**: `/companies/:id`
- **Method**: `DELETE`
- **URL Parameters**:
  - `id`: Company ID

## Project Structure

```
backend/
├── config/         # Configuration files
├── controllers/    # Route controllers
├── models/         # Mongoose models
├── routes/         # API routes
├── seed/           # Database seed data
├── utils/          # Utility functions
├── app.js          # Express application
├── server.js       # Server entry point
└── seed.js         # Database seeder
```

## Technologies Used

- Node.js
- Express.js
- MongoDB with Mongoose
- dotenv (for environment variables)
- CORS
- Helmet (security headers)
- Morgan (HTTP request logger)

## Environment Variables

- `PORT`: Port to run the server on (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `NODE_ENV`: Application environment (development/production)

## Error Handling

The API returns appropriate HTTP status codes and JSON responses for different scenarios:

- `200 OK`: Successful request
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request data
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
- `DELETE /api/companies/:id` - Delete a company

## Development

- The server will automatically restart when you make changes (using nodemon)
- The API runs on http://localhost:5000 by default
