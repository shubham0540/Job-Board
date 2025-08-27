import React from 'react';
import { Link } from 'react-router-dom';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { useAuth } from '../contexts/AuthContext';
import { 
  Briefcase, 
  Users, 
  Search, 
  Building2, 
  TrendingUp, 
  Shield,
  Globe,
  Clock,
  MapPin,
  Star,
  Plus
} from 'lucide-react';

const Home = () => {
  // Use custom hook to scroll to top when component mounts
  useScrollToTop();
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      icon: <Search className="h-8 w-8 text-primary-600" />,
      title: 'Smart Job Search',
      description: 'Find your dream job with our advanced search and filtering system.'
    },
    {
      icon: <Building2 className="h-8 w-8 text-primary-600" />,
      title: 'Company Profiles',
      description: 'Discover companies and learn about their culture and values.'
    },
    {
      icon: <Users className="h-8 w-8 text-primary-600" />,
      title: 'Talent Pool',
      description: 'Access a diverse pool of qualified candidates for your company.'
    },
    {
      icon: <Shield className="h-8 w-8 text-primary-600" />,
      title: 'Secure Platform',
      description: 'Your data is protected with enterprise-grade security measures.'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Active Jobs' },
    { number: '50K+', label: 'Job Seekers' },
    { number: '5K+', label: 'Companies' },
    { number: '95%', label: 'Success Rate' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Find Your Dream Job or
            <span className="text-primary-600 block">Hire the Perfect Candidate</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connect talented professionals with amazing opportunities. Whether you're looking for your next career move or building your dream team, we've got you covered.
          </p>
          
          {!isAuthenticated ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register?type=employee"
                className="btn-primary btn-lg"
              >
                <Briefcase className="h-5 w-5 mr-2" />
                Find a Job
              </Link>
              <Link
                to="/register?type=employer"
                className="btn-secondary btn-lg"
              >
                <Building2 className="h-5 w-5 mr-2" />
                Post a Job
              </Link>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user?.userType === 'employee' ? (
                <Link
                  to="/jobs"
                  className="btn-primary btn-lg"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Browse Jobs
                </Link>
              ) : (
                <Link
                  to="/post-job"
                  className="btn-primary btn-lg"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Post a Job
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose JobBoard?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We provide the tools and platform you need to succeed in your career or business.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="bg-white p-6 rounded-lg shadow-soft mb-4 inline-block">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple steps to get started on your journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            {/* For Job Seekers */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                For Job Seekers
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 text-primary-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Create Your Profile</h4>
                    <p className="text-gray-600">
                      {isAuthenticated ? (
                        <Link to="/profile" className="text-primary-600 underline">Edit your profile</Link>
                      ) : (
                        <>Sign up and build your professional profile with skills and experience.</>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 text-primary-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Search & Apply</h4>
                    <p className="text-gray-600">Browse thousands of jobs and apply with just a few clicks.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 text-primary-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Get Hired</h4>
                    <p className="text-gray-600">Track your applications and land your dream job.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* For Employers */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                For Employers
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 text-primary-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Post Your Job</h4>
                    <p className="text-gray-600">Create detailed job postings to attract the right candidates.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 text-primary-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Review Applications</h4>
                    <p className="text-gray-600">Screen candidates and manage applications efficiently.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 text-primary-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Hire the Best</h4>
                    <p className="text-gray-600">Connect with top talent and build your dream team.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals and companies who trust JobBoard for their career and hiring needs.
          </p>
          
          {!isAuthenticated ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register?type=employee"
                className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Start Job Hunting
              </Link>
              <Link
                to="/register?type=employer"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Start Hiring
              </Link>
            </div>
          ) : (
            <Link
              to={user?.userType === 'employee' ? '/jobs' : '/post-job'}
              className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
            >
              {user?.userType === 'employee' ? 'Browse Jobs' : 'Post a Job'}
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
