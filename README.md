# Job Board Portal

A comprehensive job board platform built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring separate interfaces for employers and employees.

## 🚀 Features

### For Job Seekers (Employees)
- **Smart Job Search**: Advanced filtering by location, skills, experience, and job type
- **Profile Management**: Create and maintain professional profiles with skills, experience, and education
- **Application Tracking**: Monitor job application status and receive feedback
- **Resume Upload**: Upload and manage resumes and cover letters
- **Job Alerts**: Get notified about relevant job opportunities

### For Employers
- **Job Posting**: Create detailed job listings with requirements and benefits
- **Candidate Search**: Find qualified candidates by skills, location, and experience
- **Application Management**: Review, shortlist, and manage job applications
- **Company Profiles**: Build and maintain company brand presence
- **Analytics Dashboard**: Track job performance and application metrics

### Platform Features
- **User Authentication**: Secure JWT-based authentication system
- **Role-based Access Control**: Different permissions for employees and employers
- **Responsive Design**: Mobile-first approach with modern UI/UX
- **Real-time Updates**: Live application status updates
- **Search & Filtering**: Advanced search with pagination and sorting
- **File Management**: Secure file uploads for resumes and documents

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express-validator
- **Password Hashing**: bcryptjs
- **File Upload**: Multer
- **Email**: Nodemailer

### Frontend
- **Framework**: React 18 with React Router v6
- **Styling**: Tailwind CSS with custom components
- **Forms**: React Hook Form with validation
- **HTTP Client**: Axios for API communication
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **State Management**: React Context API

### Database Models
- **User**: Employee and employer profiles with role-based fields
- **Company**: Company information and verification status
- **Job**: Job postings with requirements and application tracking
- **Application**: Job applications with status and feedback

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (local or cloud instance)
- **npm** or **yarn**
- **Git**

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd job-board-portal
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/job-board
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
NODE_ENV=development
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📁 Project Structure

```
job-board-portal/
├── backend/                 # Node.js/Express backend
│   ├── models/             # Database models
│   ├── routes/             # API route handlers
│   ├── middleware/         # Custom middleware
│   ├── server.js           # Main server file
│   └── package.json        # Backend dependencies
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   └── App.js          # Main app component
│   ├── public/             # Static files
│   └── package.json        # Frontend dependencies
└── README.md               # This file
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/job-board
JWT_SECRET=your-super-secret-jwt-key
PORT=5000
NODE_ENV=development
```

#### Frontend
The frontend automatically proxies API requests to the backend during development.

### Database Setup
1. Install MongoDB locally or use MongoDB Atlas
2. Create a database named `job-board`
3. Update the `MONGODB_URI` in your backend `.env` file

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Job Endpoints
- `GET /api/jobs` - Get all jobs with filters
- `POST /api/jobs` - Create new job (employers only)
- `GET /api/jobs/:id` - Get job by ID
- `PUT /api/jobs/:id` - Update job (owner only)

### Application Endpoints
- `POST /api/applications` - Apply for a job (employees only)
- `GET /api/applications/my-applications` - Get user's applications
- `PUT /api/applications/:id/status` - Update application status

## 🎨 UI Components

### Design System
- **Color Palette**: Primary, secondary, success, warning, and error colors
- **Typography**: Inter font family with consistent sizing
- **Spacing**: Consistent spacing scale using Tailwind CSS
- **Components**: Reusable button, input, card, and badge components

### Responsive Design
- **Mobile-First**: Base styles for mobile devices
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch-Friendly**: Optimized for mobile interactions

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **Input Validation**: Server-side validation with express-validator
- **CORS Protection**: Configured CORS for API security
- **Role-based Access**: Different permissions for user types

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Build and deploy to your preferred hosting service
3. Configure MongoDB connection for production

### Frontend Deployment
1. Run `npm run build` to create production build
2. Deploy the `build` folder to your hosting service
3. Configure API endpoints for production

### Recommended Hosting
- **Backend**: Heroku, DigitalOcean, AWS, or Railway
- **Frontend**: Netlify, Vercel, or AWS S3
- **Database**: MongoDB Atlas or self-hosted MongoDB

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📱 Mobile Support

- **Responsive Design**: Optimized for all screen sizes
- **Touch Interactions**: Mobile-friendly navigation and forms
- **Progressive Web App**: PWA capabilities for mobile users

## 🔄 Development Workflow

1. **Feature Development**: Create feature branches from main
2. **Code Review**: Submit pull requests for review
3. **Testing**: Ensure all tests pass before merging
4. **Deployment**: Deploy to staging/production environments

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the individual README files in backend/ and frontend/
- **Issues**: Report bugs and feature requests via GitHub Issues
- **Discussions**: Use GitHub Discussions for questions and ideas

## 🙏 Acknowledgments

- **MongoDB**: For the excellent database solution
- **Express.js**: For the robust backend framework
- **React**: For the powerful frontend library
- **Tailwind CSS**: For the utility-first CSS framework
- **Open Source Community**: For the amazing tools and libraries

---

**Built with ❤️ using the MERN stack**
