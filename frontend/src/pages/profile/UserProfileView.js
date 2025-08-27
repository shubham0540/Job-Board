import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Phone, MapPin, Loader2 } from 'lucide-react';

const UserProfileView = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/users/${id}`);
        setUser(response.data);
      } catch (err) {
        setError('Failed to fetch user profile');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-12 w-12 text-primary-600" />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <User className="h-12 w-12 text-gray-400" />
        <p className="mt-4 text-gray-600">{error || 'User not found'}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">User Profile</h1>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            {user.profilePicture ? (
              <img src={user.profilePicture} alt="Profile" className="h-16 w-16 rounded-full object-cover mr-4" />
            ) : (
              <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                <User className="h-8 w-8 text-primary-600" />
              </div>
            )}
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{user.firstName} {user.lastName}</h2>
              <p className="text-gray-600">{user.email}</p>
              {user.phone && <p className="text-gray-600"><Phone className="inline h-4 w-4 mr-1" />{user.phone}</p>}
              {user.location && <p className="text-gray-600"><MapPin className="inline h-4 w-4 mr-1" />{typeof user.location === 'object' ? `${user.location.city}, ${user.location.country}` : user.location}</p>}
            </div>
          </div>
          {user.skills && user.skills.length > 0 && (
            <div className="mb-4">
              <h3 className="text-lg font-medium mb-2">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {user.skills.map((skill, idx) => (
                  <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">{skill}</span>
                ))}
              </div>
            </div>
          )}
          {user.experience && user.experience.length > 0 && (
            <div className="mb-4">
              <h3 className="text-lg font-medium mb-2">Experience</h3>
              <ul className="list-disc pl-5">
                {user.experience.map((exp, idx) => (
                  <li key={idx} className="mb-2">
                    <span className="font-semibold">{exp.title}</span> at {exp.company} ({exp.startDate} - {exp.current ? 'Present' : exp.endDate})
                  </li>
                ))}
              </ul>
            </div>
          )}
          {user.education && user.education.length > 0 && (
            <div className="mb-4">
              <h3 className="text-lg font-medium mb-2">Education</h3>
              <ul className="list-disc pl-5">
                {user.education.map((edu, idx) => (
                  <li key={idx} className="mb-2">
                    <span className="font-semibold">{edu.degree}</span> at {edu.institution} ({edu.startDate} - {edu.current ? 'Present' : edu.endDate})
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfileView;
