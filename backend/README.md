# Job Board Backend

A comprehensive backend API for a job board portal built with Node.js, Express, and MongoDB.

## Features

- **User Authentication**: JWT-based authentication for employees and employers
- **Job Management**: CRUD operations for job postings with advanced filtering
- **Application System**: Complete job application workflow
- **User Profiles**: Detailed profiles for both employees and employers
- **Company Management**: Company profiles and verification system
- **Search & Filtering**: Advanced search with pagination
- **Role-based Access Control**: Different permissions for employees and employers

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express-validator
- **Password Hashing**: bcryptjs
- **File Upload**: Multer
- **Email**: Nodemailer

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd job-board-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/job-board
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/change-password` - Change password

### Jobs
- `GET /api/jobs` - Get all jobs with filters
- `GET /api/jobs/:id` - Get job by ID
- `POST /api/jobs` - Create new job (employers only)
- `PUT /api/jobs/:id` - Update job (owner only)
- `DELETE /api/jobs/:id` - Delete job (owner only)
- `GET /api/jobs/employer/my-jobs` - Get employer's jobs

### Applications
- `POST /api/applications` - Apply for a job (employees only)
- `GET /api/applications/my-applications` - Get user's applications
- `GET /api/applications/job/:jobId` - Get job applications (employers only)
- `PUT /api/applications/:id/status` - Update application status
- `GET /api/applications/:id` - Get application details
- `DELETE /api/applications/:id` - Withdraw application

### Users
- `GET /api/users/search` - Search for users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/skills` - Update skills (employees only)
- `PUT /api/users/experience` - Update experience (employees only)
- `PUT /api/users/education` - Update education (employees only)

### Companies
- `POST /api/companies` - Create company (employers only)
- `GET /api/companies/:id` - Get company profile
- `PUT /api/companies/:id` - Update company (owner only)
- `GET /api/companies/search` - Search companies
- `GET /api/companies/my-company` - Get user's company

## Database Models

### User
- Basic info (name, email, password)
- User type (employee/employer)
- Profile details (phone, location, profile picture)
- Employee-specific fields (skills, experience, education, resume)
- Employer-specific fields (company reference, verification status)

### Company
- Company details (name, description, industry)
- Location and contact information
- Size and founding year
- Social media links
- Verification status

### Job
- Job details (title, description, requirements)
- Location and type (remote/onsite/hybrid)
- Salary and benefits
- Application tracking
- Status management

### Application
- Application details (cover letter, resume)
- Status tracking (pending, reviewed, shortlisted, rejected, hired)
- Feedback and interview scheduling
- Timestamps and audit trail

## Authentication & Authorization

- **JWT Tokens**: 7-day expiration
- **Role-based Access**: Different permissions for employees and employers
- **Protected Routes**: Middleware-based route protection
- **Password Security**: bcrypt hashing with salt rounds

## Search & Filtering

- **Text Search**: Full-text search across job titles and descriptions
- **Location Filtering**: City, state, and country-based filtering
- **Job Type Filtering**: Full-time, part-time, contract, etc.
- **Experience Filtering**: Minimum and maximum experience requirements
- **Pagination**: Configurable page size with navigation

## Error Handling

- **Validation Errors**: Input validation with detailed error messages
- **HTTP Status Codes**: Proper status codes for different scenarios
- **Error Logging**: Console logging for debugging
- **User-friendly Messages**: Clear error messages for end users

## Development

### Scripts
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm test` - Run tests (to be implemented)

### File Structure
```
backend/
├── models/          # Database models
├── routes/          # API route handlers
├── middleware/      # Custom middleware
├── server.js        # Main server file
├── package.json     # Dependencies and scripts
└── README.md        # This file
```

## Production Considerations

- **Environment Variables**: Use proper environment configuration
- **JWT Secret**: Use strong, unique JWT secrets
- **Database Security**: Implement proper database access controls
- **Rate Limiting**: Add rate limiting for API endpoints
- **Logging**: Implement proper logging system
- **Monitoring**: Add health checks and monitoring
- **SSL/TLS**: Use HTTPS in production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.
