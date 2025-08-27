import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigationScroll } from '../../hooks/useNavigationScroll';
import { 
  Search, 
  Filter, 
  MapPin, 
  Briefcase, 
  GraduationCap,
  User,
  Mail,
  Phone,
  Eye,
  X,
  Calendar,
  FileText,
  Building2,
  Clock,
  ArrowUp
} from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const SearchCandidates = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    skills: '',
    location: '',
    experience: '',
    status: '',
    jobTitle: ''
  });
  const [filteredApplications, setFilteredApplications] = useState([]);
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  // Use aggressive navigation scroll hook to ensure page always starts at top
  useNavigationScroll();

  // Track scroll position to show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setShowScrollToTop(scrollTop > 300); // Show button after scrolling 300px
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (user?.userType === 'employer') {
      fetchApplications();
    }
  }, [user]);

  useEffect(() => {
    filterApplications();
  }, [applications, searchTerm, filters]);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/applications/employer/all');
      setApplications(response.data || []);
    } catch (error) {
      console.error('Error fetching applications:', error);
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const filterApplications = () => {
    let filtered = applications;

    // Search term filter
    if (searchTerm) {
      filtered = filtered.filter(app => 
        app.applicant.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.applicant.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.applicant.skills?.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase())) ||
        app.job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.applicant.experience?.some(exp => exp.title?.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Skills filter
    if (filters.skills) {
      filtered = filtered.filter(app =>
        app.applicant.skills?.some(skill => 
          skill.toLowerCase().includes(filters.skills.toLowerCase())
        )
      );
    }

    // Location filter
    if (filters.location) {
      filtered = filtered.filter(app =>
        app.applicant.location?.toLowerCase().includes(filters.location.toLowerCase()) ||
        app.job.location?.city?.toLowerCase().includes(filters.location.toLowerCase()) ||
        app.job.location?.state?.toLowerCase().includes(filters.location.toLowerCase()) ||
        app.job.location?.country?.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Experience filter
    if (filters.experience) {
      filtered = filtered.filter(app =>
        app.applicant.experience?.some(exp => 
          exp.title?.toLowerCase().includes(filters.experience.toLowerCase())
        )
      );
    }

    // Status filter
    if (filters.status) {
      filtered = filtered.filter(app => app.status === filters.status);
    }

    // Job title filter
    if (filters.jobTitle) {
      filtered = filtered.filter(app =>
        app.job.title?.toLowerCase().includes(filters.jobTitle.toLowerCase())
      );
    }

    setFilteredApplications(filtered);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const applyFilters = () => {
    filterApplications();
    setShowFilters(false);
  };

  const clearFilters = () => {
    setFilters({
      skills: '',
      location: '',
      experience: '',
      status: '',
      jobTitle: ''
    });
    setSearchTerm('');
  };

  const getLocationString = (location) => {
    if (!location) return '';
    if (typeof location === 'string') return location;
    // Handle complex location objects if they exist
    if (typeof location === 'object' && location !== null) {
      const parts = [location.city, location.state, location.country].filter(Boolean);
      return parts.join(', ');
    }
    return String(location);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Pending' },
      reviewed: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Reviewed' },
      shortlisted: { bg: 'bg-green-100', text: 'text-green-800', label: 'Shortlisted' },
      rejected: { bg: 'bg-red-100', text: 'text-red-800', label: 'Rejected' },
      hired: { bg: 'bg-purple-100', text: 'text-purple-800', label: 'Hired' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  if (!user || user.userType !== 'employer') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
          <p className="text-gray-600">Only employers can search for candidates.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Search Candidates</h1>
          <p className="mt-2 text-gray-600">
            View and filter candidates who have applied to your job postings
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search candidates by name, skills, experience, or job title..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="h-5 w-5 mr-2" />
              Filters
              {Object.values(filters).some(Boolean) && (
                <span className="ml-2 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {Object.values(filters).filter(Boolean).length}
                </span>
              )}
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Skills Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Skills
                  </label>
                  <input
                    type="text"
                    placeholder="Filter by skills"
                    value={filters.skills}
                    onChange={(e) => handleFilterChange('skills', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                {/* Location Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="Filter by location"
                    value={filters.location}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                {/* Experience Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Experience
                  </label>
                  <input
                    type="text"
                    placeholder="Filter by experience"
                    value={filters.experience}
                    onChange={(e) => handleFilterChange('experience', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                {/* Status Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Application Status
                  </label>
                  <select
                    value={filters.status}
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                    <option value="hired">Hired</option>
                  </select>
                </div>

                {/* Job Title Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Title
                  </label>
                  <input
                    type="text"
                    placeholder="Filter by job title"
                    value={filters.jobTitle}
                    onChange={(e) => handleFilterChange('jobTitle', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>

              {/* Filter Actions */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={applyFilters}
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
                >
                  Apply Filters
                </button>
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Clear All
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Active Filters Display */}
        {Object.values(filters).some(Boolean) && (
          <div className="mb-6 flex flex-wrap gap-2">
            {Object.entries(filters).map(([key, value]) => 
              value && (
                <span
                  key={key}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800"
                >
                  {key}: {value}
                  <button
                    onClick={() => {
                      setFilters(prev => ({ ...prev, [key]: '' }));
                    }}
                    className="ml-2 hover:text-primary-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )
            )}
          </div>
        )}

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredApplications.length} of {applications.length} applications
          </p>
        </div>

        {/* Applications List */}
        <div className="space-y-6">
          {loading ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading applications...</p>
            </div>
          ) : filteredApplications.length > 0 ? (
            filteredApplications.map((application) => (
              <div key={application._id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {/* Application Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <h3 className="text-xl font-semibold text-gray-900">
                            {application.applicant.firstName} {application.applicant.lastName}
                          </h3>
                          {getStatusBadge(application.status)}
                        </div>
                        <div className="text-sm text-gray-500">
                          Applied {new Date(application.appliedAt).toLocaleDateString()}
                        </div>
                      </div>

                      {/* Job Information */}
                      <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="font-medium text-gray-900">{application.job.title}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {getLocationString(application.job.location)}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {application.job.type}
                          </div>
                        </div>
                      </div>
                      
                      {/* Candidate Details */}
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        {application.applicant.location && (
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {getLocationString(application.applicant.location)}
                          </div>
                        )}
                        {application.applicant.experience && application.applicant.experience.length > 0 && (
                          <div className="flex items-center">
                            <Briefcase className="h-4 w-4 mr-1" />
                            {application.applicant.experience[0].title}
                          </div>
                        )}
                        {application.applicant.education && application.applicant.education.length > 0 && (
                          <div className="flex items-center">
                            <GraduationCap className="h-4 w-4 mr-1" />
                            {application.applicant.education[0].degree}
                          </div>
                        )}
                      </div>

                      {/* Skills */}
                      {application.applicant.skills && application.applicant.skills.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Skills</h4>
                          <div className="flex flex-wrap gap-2">
                            {application.applicant.skills.slice(0, 6).map((skill, index) => (
                              <span
                                key={index}
                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                              >
                                {skill}
                              </span>
                            ))}
                            {application.applicant.skills.length > 6 && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                +{application.applicant.skills.length - 6} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Cover Letter Preview */}
                      {application.coverLetter && (
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Cover Letter</h4>
                          <p className="text-gray-600 text-sm line-clamp-3">
                            {application.coverLetter}
                          </p>
                        </div>
                      )}

                      {/* Contact Information */}
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        {application.applicant.email && (
                          <div className="flex items-center">
                            <Mail className="h-4 w-4 mr-1" />
                            {application.applicant.email}
                          </div>
                        )}
                        {application.applicant.phone && (
                          <div className="flex items-center">
                            <Phone className="h-4 w-4 mr-1" />
                            {application.applicant.phone}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-500">
                      Member since {new Date(application.applicant.createdAt).toLocaleDateString()}
                    </div>
                    <div className="flex space-x-3">
                      <Link
                        to={`/profile/${application.applicant._id}`}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Profile
                      </Link>
                      <Link
                        to={`/applications/${application._id}`}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        View Application
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No applications found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {applications.length === 0 
                  ? 'You don\'t have any job applications yet. Post jobs to start receiving applications.'
                  : 'Try adjusting your search criteria or filters to find more applications.'
                }
              </p>
              {applications.length === 0 && (
                <div className="mt-6">
                  <Link
                    to="/post-job"
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                  >
                    Post a Job
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 bg-primary-600 text-white p-3 rounded-full shadow-lg hover:bg-primary-700 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-6 w-6" />
        </button>
      )}
    </div>
  );
};

export default SearchCandidates;
