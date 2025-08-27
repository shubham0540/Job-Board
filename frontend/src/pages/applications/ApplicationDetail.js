import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { FileText, Loader2 } from 'lucide-react';

const ApplicationDetail = () => {
  const { id } = useParams();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/applications/${id}`);
        setApplication(response.data);
      } catch (err) {
        setError('Failed to fetch application');
      } finally {
        setLoading(false);
      }
    };
    fetchApplication();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-12 w-12 text-primary-600" />
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <FileText className="h-12 w-12 text-gray-400" />
        <p className="mt-4 text-gray-600">{error || 'Application not found'}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Application Details</h1>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-2">{application.job?.title}</h2>
          <p className="text-gray-600 mb-2">Company: {application.company?.name}</p>
          <p className="text-gray-600 mb-2">Applicant: {application.applicant?.firstName} {application.applicant?.lastName}</p>
          <p className="text-gray-600 mb-2">Status: {application.status}</p>
          <p className="text-gray-600 mb-2">Applied: {new Date(application.appliedAt).toLocaleDateString()}</p>
          <h3 className="text-lg font-medium mt-4 mb-2">Cover Letter</h3>
          <div className="bg-gray-50 rounded p-3 mb-4">
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{application.coverLetter}</p>
          </div>
          {application.resume && (
            <div className="mb-4">
              <h4 className="text-sm font-medium mb-2">Resume</h4>
              <a href={application.resume} download className="text-primary-600 underline">Download Resume</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetail;
