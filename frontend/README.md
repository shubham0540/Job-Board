# Job Board Frontend

A modern, responsive React frontend for the Job Board Portal with separate interfaces for employees and employers.

## Features

- **Modern UI/UX**: Built with Tailwind CSS for beautiful, responsive design
- **Authentication System**: Complete login/register functionality with JWT
- **Role-based Access**: Different interfaces for employees and employers
- **Job Management**: Browse, search, and apply for jobs
- **Application Tracking**: Monitor job applications and status
- **Responsive Design**: Mobile-first approach with responsive components
- **Form Validation**: React Hook Form with comprehensive validation
- **State Management**: Context API for global state management

## Tech Stack

- **Framework**: React 18 with React Router v6
- **Styling**: Tailwind CSS with custom components
- **Forms**: React Hook Form with validation
- **HTTP Client**: Axios for API communication
- **Icons**: Lucide React for beautiful icons
- **Notifications**: React Hot Toast for user feedback
- **State Management**: React Context API with useReducer

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running (see backend README)

## Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
frontend/
├── public/                 # Static files
├── src/
│   ├── components/         # Reusable components
│   │   ├── auth/          # Authentication components
│   │   ├── layout/        # Layout components
│   │   ├── jobs/          # Job-related components
│   │   └── ui/            # UI components
│   ├── contexts/          # React contexts
│   ├── pages/             # Page components
│   ├── hooks/             # Custom hooks
│   ├── utils/             # Utility functions
│   ├── App.js             # Main app component
│   └── index.js           # Entry point
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind configuration
└── README.md              # This file
```

## Key Components

### Authentication Components
- **PrivateRoute**: Protects routes based on authentication and user roles
- **Login**: User login form with validation
- **Register**: User registration with role selection

### Layout Components
- **Navbar**: Main navigation with search and user menu
- **Footer**: Site footer with links and information

### Job Components
- **JobCard**: Individual job listing display
- **JobList**: List of jobs with filtering
- **JobDetail**: Detailed job view with application form
- **PostJob**: Job posting form for employers

### Application Components
- **ApplicationCard**: Individual application display
- **ApplicationList**: List of user's applications
- **ApplicationForm**: Job application submission

## Pages

### Public Pages
- **Home**: Landing page with hero section and features
- **Jobs**: Browse and search jobs
- **Job Detail**: View specific job details

### Protected Pages
- **Dashboard**: User dashboard based on role
- **Profile**: User profile management
- **Post Job**: Create new job postings (employers)
- **My Applications**: Track job applications (employees)
- **Company Profile**: Company information (employers)
- **Search Candidates**: Find potential employees (employers)

## State Management

### AuthContext
Manages user authentication state:
- User login/logout
- User registration
- Profile updates
- JWT token management

### JobContext
Manages job-related state:
- Job listings
- Job details
- Applications
- Search filters
- Pagination

## Styling

### Tailwind CSS
- Custom color palette with primary, secondary, success, warning, and error colors
- Responsive design utilities
- Custom component classes (buttons, inputs, cards, badges)
- Animation utilities

### Custom Components
- `.btn`: Button base styles with variants
- `.input`: Form input styles
- `.card`: Card container styles
- `.badge`: Badge/tag styles

## API Integration

### Base Configuration
- Axios instance with base URL
- Automatic JWT token inclusion
- Error handling and response interceptors

### Endpoints
- Authentication: `/api/auth/*`
- Jobs: `/api/jobs/*`
- Applications: `/api/applications/*`
- Users: `/api/users/*`
- Companies: `/api/companies/*`

## Form Handling

### React Hook Form
- Form validation with custom rules
- Error handling and display
- Form submission management
- Field registration and state management

### Validation Rules
- Required field validation
- Email format validation
- Password strength requirements
- Custom validation functions

## Responsive Design

### Breakpoints
- Mobile: Default (320px+)
- Tablet: `md:` (768px+)
- Desktop: `lg:` (1024px+)
- Large Desktop: `xl:` (1280px+)

### Mobile-First Approach
- Base styles for mobile
- Progressive enhancement for larger screens
- Touch-friendly interactions
- Optimized navigation for mobile

## Performance

### Code Splitting
- Route-based code splitting
- Lazy loading of components
- Optimized bundle sizes

### Image Optimization
- Responsive images
- Lazy loading
- Optimized formats

## Development

### Scripts
- `npm start`: Start development server
- `npm run build`: Build for production
- `npm test`: Run tests
- `npm run eject`: Eject from Create React App

### Environment Variables
- `REACT_APP_API_URL`: Backend API URL
- `REACT_APP_ENV`: Environment (development/production)

### Hot Reloading
- Fast refresh for development
- Hot module replacement
- Error overlay for debugging

## Testing

### Testing Framework
- Jest for unit testing
- React Testing Library for component testing
- Mock service worker for API mocking

### Test Structure
- Component tests
- Hook tests
- Utility function tests
- Integration tests

## Deployment

### Build Process
1. Run `npm run build`
2. Optimized production build in `build/` folder
3. Static files ready for deployment

### Deployment Options
- Netlify
- Vercel
- AWS S3 + CloudFront
- GitHub Pages
- Traditional web hosting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Troubleshooting

### Common Issues
- **Port conflicts**: Change port in package.json scripts
- **API connection**: Check backend server and proxy configuration
- **Build errors**: Clear node_modules and reinstall dependencies
- **Styling issues**: Verify Tailwind CSS configuration

### Debug Mode
- React Developer Tools
- Browser DevTools
- Console logging
- Network tab for API calls

## License

This project is licensed under the ISC License.
