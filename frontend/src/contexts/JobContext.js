import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const JobContext = createContext();

const initialState = {
  jobs: [],
  currentJob: null,
  applications: [],
  loading: false,
  error: null,
  filters: {
    search: '',
    location: '',
    type: '',
    remote: false,
    industry: '',
    experience: ''
  },
  pagination: {
    current: 1,
    total: 1,
    hasNext: false,
    hasPrev: false
  }
};

const jobReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    case 'SET_JOBS':
      return {
        ...state,
        jobs: Array.isArray(action.payload)
          ? action.payload
          : Array.isArray(action.payload?.jobs)
            ? action.payload.jobs
            : [],
        pagination: action.payload && !Array.isArray(action.payload) && action.payload.pagination
          ? action.payload.pagination
          : state.pagination,
        loading: false,
        error: null
      };
    case 'SET_CURRENT_JOB':
      return {
        ...state,
        currentJob: action.payload,
        loading: false,
        error: null
      };
    case 'SET_APPLICATIONS':
      return {
        ...state,
        applications: action.payload,
        loading: false,
        error: null
      };
    case 'ADD_JOB':
      return {
        ...state,
        jobs: [action.payload, ...state.jobs]
      };
    case 'UPDATE_JOB':
      return {
        ...state,
        jobs: state.jobs.map(job => 
          job._id === action.payload._id ? action.payload : job
        ),
        currentJob: state.currentJob?._id === action.payload._id 
          ? action.payload 
          : state.currentJob
      };
    case 'DELETE_JOB':
      return {
        ...state,
        jobs: state.jobs.filter(job => job._id !== action.payload)
      };
    case 'UPDATE_APPLICATION_STATUS':
      return {
        ...state,
        applications: state.applications.map(app => 
          app._id === action.payload._id ? action.payload : app
        )
      };
    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload }
      };
    case 'CLEAR_FILTERS':
      return {
        ...state,
        filters: initialState.filters
      };
    default:
      return state;
  }
};

export const JobProvider = ({ children }) => {
  const [state, dispatch] = useReducer(jobReducer, initialState);

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const fetchJobs = async (filters = {}, page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page,
        ...filters
      });
      
      const response = await axios.get(`/api/jobs?${params}`);
      dispatch({ type: 'SET_JOBS', payload: response.data });
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch jobs';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployerJobs = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/jobs/employer/my-jobs');
      dispatch({ type: 'SET_JOBS', payload: response.data });
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch employer jobs';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const fetchJobById = async (id) => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/jobs/${id}`);
      dispatch({ type: 'SET_CURRENT_JOB', payload: response.data });
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch job';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const createJob = async (jobData) => {
    setLoading(true);
    try {
      const response = await axios.post('/api/jobs', jobData);
      dispatch({ type: 'ADD_JOB', payload: response.data });
      toast.success('Job posted successfully!');
      return { success: true, job: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to post job';
      setError(message);
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const updateJob = async (id, updates) => {
    setLoading(true);
    try {
      const response = await axios.put(`/api/jobs/${id}`, updates);
      dispatch({ type: 'UPDATE_JOB', payload: response.data });
      toast.success('Job updated successfully!');
      return { success: true, job: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update job';
      setError(message);
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const deleteJob = async (id) => {
    setLoading(true);
    try {
      await axios.delete(`/api/jobs/${id}`);
      dispatch({ type: 'DELETE_JOB', payload: id });
      toast.success('Job deleted successfully!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete job';
      setError(message);
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const fetchMyApplications = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/applications/my-applications');
      dispatch({ type: 'SET_APPLICATIONS', payload: response.data });
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch applications';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const applyForJob = async (jobId, applicationData) => {
    setLoading(true);
    try {
      let resumeData = '';
      
      // Handle resume file upload
      if (applicationData.resume && applicationData.resume instanceof File) {
        try {
          console.log('Processing resume file:', applicationData.resume.name, 'Size:', applicationData.resume.size);
          
          // Use FileReader for more reliable base64 conversion
          const base64Promise = new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
              const result = reader.result;
              if (typeof result === 'string' && result.startsWith('data:')) {
                resolve(result);
              } else {
                reject(new Error('Invalid file read result'));
              }
            };
            reader.onerror = () => reject(new Error('File read failed'));
            reader.onabort = () => reject(new Error('File read was aborted'));
            
            // Set a timeout for file reading
            const timeoutId = setTimeout(() => {
              reader.abort();
              reject(new Error('File read timeout'));
            }, 30000); // 30 second timeout
            
            reader.onloadend = () => clearTimeout(timeoutId);
            reader.readAsDataURL(applicationData.resume);
          });
          
          resumeData = await base64Promise;
          
          // Log file size info for debugging
          const originalSize = (applicationData.resume.size / (1024 * 1024)).toFixed(2);
          const encodedSize = (resumeData.length / (1024 * 1024)).toFixed(2);
          console.log(`File processed successfully: ${originalSize}MB → ${encodedSize}MB (${((encodedSize/originalSize)*100).toFixed(1)}% increase)`);
          
        } catch (fileError) {
          console.error('Error processing resume file:', fileError);
          
          // Try alternative method for small files
          if (applicationData.resume.size < 1024 * 1024) { // Less than 1MB
            try {
              console.log('Trying alternative file processing method...');
              const arrayBuffer = await applicationData.resume.arrayBuffer();
              const bytes = new Uint8Array(arrayBuffer);
              const base64 = btoa(String.fromCharCode(...bytes));
              resumeData = `data:${applicationData.resume.type};base64,${base64}`;
              console.log('Alternative method succeeded');
            } catch (altError) {
              console.error('Alternative method also failed:', altError);
              setLoading(false);
              return { 
                success: false, 
                error: `Unable to process resume file. Please try with a different file or contact support. Error: ${fileError.message}` 
              };
            }
          } else {
            setLoading(false);
            return { 
              success: false, 
              error: `Error processing resume file: ${fileError.message}. Please try with a smaller file or contact support.` 
            };
          }
        }
      } else if (applicationData.resume) {
        resumeData = applicationData.resume;
      }

      const payload = {
        jobId,
        coverLetter: applicationData.coverLetter,
        resume: resumeData
      };
      
      console.log('Sending application payload, resume size:', resumeData ? `${(resumeData.length / (1024 * 1024)).toFixed(2)}MB` : 'No resume');
      
      // Set a longer timeout for large files
      const timeout = resumeData.length > 10 * 1024 * 1024 ? 60000 : 30000; // 60s for large files, 30s for others
      
      const response = await axios.post('/api/applications', payload, { timeout });
      setLoading(false);
      toast.success('Application submitted successfully!');
      return { success: true, application: response.data };
    } catch (error) {
      let message = 'Failed to submit application';
      
      if (error.code === 'ECONNABORTED') {
        message = 'Request timed out. The file may be too large. Please try with a smaller file.';
      } else if (error.response?.status === 413) {
        message = 'File too large. Please ensure your resume is under 5MB.';
      } else if (error.response?.data?.message) {
        message = error.response.data.message;
      }
      
      setError(message);
      setLoading(false);
      return { success: false, error: message };
    }
  };

  const updateApplicationStatus = async (id, status, feedback = null) => {
    setLoading(true);
    try {
      const response = await axios.put(`/api/applications/${id}/status`, {
        status,
        feedback
      });
      dispatch({ type: 'UPDATE_APPLICATION_STATUS', payload: response.data });
      toast.success('Application status updated successfully!');
      return { success: true, application: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update application status';
      setError(message);
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const withdrawApplication = async (id) => {
    setLoading(true);
    try {
      await axios.delete(`/api/applications/${id}`);
      dispatch({ type: 'SET_APPLICATIONS', payload: state.applications.filter(app => app._id !== id) });
      toast.success('Application withdrawn successfully!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to withdraw application';
      setError(message);
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const fetchApplicationsForJob = async (jobId) => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/applications/job/${jobId}`);
      dispatch({ type: 'SET_APPLICATIONS', payload: response.data });
      return { success: true, applications: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch applications for job';
      setError(message);
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const setFilters = (filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const clearFilters = () => {
    dispatch({ type: 'CLEAR_FILTERS' });
  };

  const value = {
    ...state,
    setLoading,
    setError,
    clearError,
    fetchJobs,
    fetchEmployerJobs,
    fetchJobById,
    createJob,
    updateJob,
    deleteJob,
    fetchMyApplications,
    applyForJob,
    updateApplicationStatus,
    withdrawApplication,
    fetchApplicationsForJob,
    setFilters,
    clearFilters
  };

  return (
    <JobContext.Provider value={value}>
      {children}
    </JobContext.Provider>
  );
};

export const useJob = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJob must be used within a JobProvider');
  }
  return context;
};
