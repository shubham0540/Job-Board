import React, { useEffect, useState } from 'react';
import { useJob } from '../../contexts/JobContext';
import { useScrollToTop } from '../../hooks/useScrollToTop';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye,
  Calendar,
  Building2,
  MapPin,
  User,
  Mail,
  Phone,
  Download,
  Star,
  MessageSquare,
  Filter,
  Search
} from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const ViewApplications = () => {
  const { fetchEmployerJobs, fetchApplicationsForJob, updateApplicationStatus: updateStatus, jobs, loading } = useJob();
  const [applications, setApplications] = useState([]);
  const [selectedJob, setSelectedJob] = useState('');
  const [filteredApplications, setFilteredApplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loadingApplications, setLoadingApplications] = useState(false);

  // Use custom hook to scroll to top when component mounts
  useScrollToTop();

  useEffect(() => {
    fetchEmployerJobs();
  }, []);

  useEffect(() => {
    if (selectedJob) {
      handleFetchApplications(selectedJob);
    }
  }, [selectedJob]);

  useEffect(() => {
    filterApplications();
  }, [applications, statusFilter, searchTerm]);

  const handleFetchApplications = async (jobId) => {
    setLoadingApplications(true);
    try {
      const result = await fetchApplicationsForJob(jobId);
      if (result.success) {
        setApplications(result.applications);
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
      toast.error('Failed to fetch applications');
    } finally {
      setLoadingApplications(false);
    }
  };

  const filterApplications = () => {
    let filtered = applications;

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(app => app.status === statusFilter);
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(app => 
        app.applicant.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.applicant.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.applicant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.coverLetter.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredApplications(filtered);
  };

  const handleUpdateApplicationStatus = async (applicationId, newStatus) => {
    try {
      const result = await updateStatus(applicationId, newStatus);
      if (result.success) {
        // Refresh applications for the current job
        if (selectedJob) {
          handleFetchApplications(selectedJob);
        }
      }
    } catch (error) {
      console.error('Error updating application status:', error);
      toast.error('Failed to update application status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800';
      case 'shortlisted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'hired':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'reviewed':
        return <Eye className="h-4 w-4" />;
      case 'shortlisted':
        return <CheckCircle className="h-4 w-4" />;
      case 'rejected':
        return <XCircle className="h-4 w-4" />;
      case 'hired':
        return <Star className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const downloadResume = (resumeData, fileName) => {
    if (!resumeData) {
      toast.error('No resume available');
      return;
    }

    try {
      // Create a link element to download the file
      const link = document.createElement('a');
      link.href = resumeData;
      link.download = fileName || 'resume';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading resume:', error);
      toast.error('Failed to download resume');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">View Applications</h1>
          <p className="mt-2 text-gray-600">
            Review and manage applications for your job postings
          </p>
        </div>

        {/* Job Selection */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Select Job</h2>
          <select
            value={selectedJob}
            onChange={(e) => setSelectedJob(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">Choose a job to view applications</option>
            {jobs.map((job) => (
              <option key={job._id} value={job._id}>
                {job.title} - {job.company?.name || 'Your Company'}
              </option>
            ))}
          </select>
        </div>

        {selectedJob && (
          <>
            {/* Filters and Search */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search applicants by name, email, or cover letter..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                    <option value="hired">Hired</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Applications List */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">
                  Applications ({filteredApplications.length})
                </h3>
              </div>

              {loadingApplications ? (
                <div className="p-12 text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading applications...</p>
                </div>
              ) : filteredApplications.length > 0 ? (
                <div className="divide-y divide-gray-200">
                  {filteredApplications.map((application) => (
                    <div key={application._id} className="p-6 hover:bg-gray-50">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          {/* Applicant Info */}
                          <div className="flex items-center space-x-4 mb-4">
                            <div className="flex-shrink-0">
                              {application.applicant.profilePicture ? (
                                <img
                                  src={application.applicant.profilePicture}
                                  alt={`${application.applicant.firstName} ${application.applicant.lastName}`}
                                  className="h-12 w-12 rounded-full object-cover"
                                />
                              ) : (
                                <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                                  <User className="h-6 w-6 text-primary-600" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-lg font-medium text-gray-900">
                                {application.applicant.firstName} {application.applicant.lastName}
                              </h4>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <div className="flex items-center">
                                  <Mail className="h-4 w-4 mr-1" />
                                  {application.applicant.email}
                                </div>
                                {application.applicant.phone && (
                                  <div className="flex items-center">
                                    <Phone className="h-4 w-4 mr-1" />
                                    {application.applicant.phone}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex-shrink-0">
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                                {getStatusIcon(application.status)}
                                <span className="ml-1 capitalize">{application.status}</span>
                              </span>
                            </div>
                          </div>

                          {/* Application Details */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                              <h5 className="text-sm font-medium text-gray-900 mb-2">Applied Date</h5>
                              <p className="text-sm text-gray-600">
                                {new Date(application.appliedAt).toLocaleDateString()}
                              </p>
                            </div>
                            {application.resume && (
                              <div>
                                <h5 className="text-sm font-medium text-gray-900 mb-2">Resume</h5>
                                <button
                                  onClick={() => downloadResume(application.resume, `resume_${application.applicant.firstName}_${application.applicant.lastName}`)}
                                  className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50"
                                >
                                  <Download className="h-4 w-4 mr-1" />
                                  Download
                                </button>
                              </div>
                            )}
                          </div>

                          {/* Cover Letter */}
                          <div className="mb-4">
                            <h5 className="text-sm font-medium text-gray-900 mb-2">Cover Letter</h5>
                            <div className="bg-gray-50 rounded-md p-3">
                              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                                {application.coverLetter}
                              </p>
                            </div>
                          </div>

                          {/* Skills and Experience */}
                          {application.applicant.skills && application.applicant.skills.length > 0 && (
                            <div className="mb-4">
                              <h5 className="text-sm font-medium text-gray-900 mb-2">Skills</h5>
                              <div className="flex flex-wrap gap-2">
                                {application.applicant.skills.map((skill, index) => (
                                  <span
                                    key={index}
                                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleUpdateApplicationStatus(application._id, 'reviewed')}
                            disabled={application.status === 'reviewed'}
                            className="px-3 py-1 text-sm border border-blue-300 text-blue-700 rounded-md hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Mark as Reviewed
                          </button>
                          <button
                            onClick={() => handleUpdateApplicationStatus(application._id, 'shortlisted')}
                            disabled={application.status === 'shortlisted'}
                            className="px-3 py-1 text-sm border border-green-300 text-green-700 rounded-md hover:bg-green-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Shortlist
                          </button>
                          <button
                            onClick={() => handleUpdateApplicationStatus(application._id, 'rejected')}
                            disabled={application.status === 'rejected'}
                            className="px-3 py-1 text-sm border border-red-300 text-red-700 rounded-md hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Reject
                          </button>
                          <button
                            onClick={() => handleUpdateApplicationStatus(application._id, 'hired')}
                            disabled={application.status === 'hired'}
                            className="px-3 py-1 text-sm border border-purple-300 text-purple-700 rounded-md hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Hire
                          </button>
                        </div>
                        <div className="flex space-x-2">
                          <button className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            Contact
                          </button>
                          <Link
                            to={`/applications/${application._id}`}
                            className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <FileText className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">
                    {searchTerm || statusFilter !== 'all' 
                      ? 'No applications match your filters' 
                      : 'No applications yet'
                    }
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {searchTerm || statusFilter !== 'all'
                      ? 'Try adjusting your search terms or filters.'
                      : 'Applications will appear here once candidates apply to your job.'
                    }
                  </p>
                </div>
              )}
            </div>
          </>
        )}

        {!selectedJob && jobs.length > 0 && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Select a job to view applications</h3>
            <p className="mt-1 text-sm text-gray-500">
              Choose a job posting from the dropdown above to see applications from candidates.
            </p>
          </div>
        )}

        {jobs.length === 0 && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No job postings yet</h3>
            <p className="mt-1 text-sm text-gray-500">
              You need to create job postings before you can receive applications.
            </p>
            <div className="mt-6">
              <Link
                to="/post-job"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
              >
                Post a Job
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewApplications;
