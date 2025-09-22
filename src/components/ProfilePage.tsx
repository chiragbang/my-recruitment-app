"use client";
import React, { useEffect, useState } from 'react';
import { Input, Button, notification, Spin } from 'antd';
import { motion } from 'framer-motion';
import { UserOutlined, EditOutlined, LogoutOutlined } from '@ant-design/icons';

const ProfilePage = () => {
  const [user, setUser] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    skills: '',
    experience: 0,
    education: '',
    resumeUrl: '',
    portfolioUrl: '',
    contactNumber: '',
    location: '',
    profileImage: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/';
      return;
    }

    fetch('/api/profile', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(data => {
        setUser(data);
        setFormData({
          name: data.name || '',
          bio: data.bio || '',
          skills: Array.isArray(data.skills) ? data.skills.join(', ') : '',
          experience: data.experience || 0,
          education: Array.isArray(data.education)
            ? data.education.map((edu: any) => `${edu.degree} at ${edu.institution} (${edu.yearOfCompletion})`).join('; ')
            : '',
          resumeUrl: data.resumeUrl || '',
          portfolioUrl: data.portfolioUrl || '',
          contactNumber: data.contactNumber || '',
          location: data.location || '',
          profileImage: data.profileImage || ''
        });
        setLoading(false);
      })
      .catch(() => {
        api.error({
          message: 'Error Fetching Profile',
          description: 'Failed to load your profile. Please try again.',
          placement: 'topRight',
          duration: 4,
        });
        setMessage('Error fetching profile');
        setLoading(false);
      });
  }, [api]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    setUpdating(true);

    try {
      const body = {
        ...formData,
        skills: formData.skills.split(',').map((s: string) => s.trim()).filter(Boolean),
        education: formData.education.split(';').map((edu: string) => {
          const [degreeInstitution, year] = edu.split('(');
          if (!degreeInstitution || !year) return null;
          const [degree, institution] = degreeInstitution.split(' at ');
          return {
            degree: degree?.trim() || '',
            institution: institution?.trim() || '',
            yearOfCompletion: parseInt(year.replace(')', '').trim()) || undefined
          };
        }).filter(Boolean)
      };

      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (res.ok) {
        setUser(data);
        api.success({ message: 'Profile Updated', description: 'Your profile has been updated successfully!', placement: 'topRight', duration: 4 });
        setMessage('Profile updated successfully');
      } else {
        api.error({ message: 'Update Failed', description: data.error || 'Failed to update your profile.', placement: 'topRight', duration: 4 });
        setMessage(data.error || 'Error updating profile');
      }
    } catch {
      api.error({ message: 'Update Error', description: 'Failed to connect to the server. Please try again later.', placement: 'topRight', duration: 4 });
      setMessage('Error updating profile');
    } finally {
      setUpdating(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    api.success({ message: 'Logged Out', description: 'You have been logged out successfully.', placement: 'topRight', duration: 3 });
    setTimeout(() => window.location.href = '/', 1000);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-indigo-950 to-blue-900">
      <Spin size="large" className="text-white" />
    </div>
  );

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-indigo-950 to-blue-900">
      <p className="text-white text-xl">Error loading profile. Redirecting...</p>
    </div>
  );

  return (
    <>
      {contextHolder}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-indigo-950 to-blue-900">
        <motion.div className="w-full max-w-4xl bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 flex flex-col md:flex-row gap-8">
          
          {/* Complete Profile Section */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="flex-1 bg-white/5 rounded-xl p-6 flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2"><UserOutlined /> Complete Profile</h2>
            <form onSubmit={handleUpdate} className="space-y-4 w-full">
              <Input placeholder="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} size="large" className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30 hover:border-teal-400 focus:border-teal-400 transition-all duration-300"/>
              <Input.TextArea placeholder="Bio" value={formData.bio} onChange={e => setFormData({ ...formData, bio: e.target.value })} size="large" rows={3} className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30 hover:border-teal-400 focus:border-teal-400 transition-all duration-300"/>
              <Input placeholder="Skills (comma separated)" value={formData.skills} onChange={e => setFormData({ ...formData, skills: e.target.value })} size="large" className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30"/>
              <Input type="number" placeholder="Experience (years)" value={formData.experience} onChange={e => setFormData({ ...formData, experience: Number(e.target.value) })} size="large" className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30"/>
              <Input.TextArea placeholder="Education (format: Degree at Institution (Year); ...)" value={formData.education} onChange={e => setFormData({ ...formData, education: e.target.value })} rows={3} size="large" className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30"/>
              <Input placeholder="Resume URL" value={formData.resumeUrl} onChange={e => setFormData({ ...formData, resumeUrl: e.target.value })} size="large" className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30"/>
              <Input placeholder="Portfolio URL" value={formData.portfolioUrl} onChange={e => setFormData({ ...formData, portfolioUrl: e.target.value })} size="large" className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30"/>
              <Input placeholder="Contact Number" value={formData.contactNumber} onChange={e => setFormData({ ...formData, contactNumber: e.target.value })} size="large" className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30"/>
              <Input placeholder="Location" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} size="large" className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30"/>
              <Input placeholder="Profile Image URL" value={formData.profileImage} onChange={e => setFormData({ ...formData, profileImage: e.target.value })} size="large" className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30"/>
              
              <Button type="primary" htmlType="submit" loading={updating} size="large" className="w-full bg-gradient-to-r from-teal-400 to-purple-500 border-none text-white font-semibold rounded-lg hover:from-teal-500 hover:to-purple-600 transition-all duration-300">
                Update Profile
              </Button>
            </form>
            {message && <p className="mt-4 text-center text-gray-300">{message}</p>}
          </motion.div>

          {/* Information Section */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="flex-1 bg-white/5 rounded-xl p-6 flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2"><EditOutlined /> Information</h2>
            <div className="space-y-2 text-white/90">
              <p><span className="font-semibold">Email:</span> {user.email}</p>
              <p><span className="font-semibold">Name:</span> {user.name || 'Not set'}</p>
              <p><span className="font-semibold">Bio:</span> {user.bio || 'No bio yet'}</p>
              <p><span className="font-semibold">Skills:</span> {Array.isArray(user.skills) ? user.skills.join(', ') : 'Not set'}</p>
              <p><span className="font-semibold">Experience:</span> {user.experience || 0} years</p>
              <p><span className="font-semibold">Education:</span> {Array.isArray(user.education) ? user.education.map((edu: any) => `${edu.degree} at ${edu.institution} (${edu.yearOfCompletion})`).join('; ') : 'Not set'}</p>
              <p><span className="font-semibold">Resume:</span> {user.resumeUrl ? <a href={user.resumeUrl} target="_blank" rel="noopener noreferrer">View</a> : 'Not uploaded'}</p>
              <p><span className="font-semibold">Portfolio:</span> {user.portfolioUrl || 'Not set'}</p>
              <p><span className="font-semibold">Contact:</span> {user.contactNumber || 'Not set'}</p>
              <p><span className="font-semibold">Location:</span> {user.location || 'Not set'}</p>
              <p><span className="font-semibold">Profile Image:</span> {user.profileImage ? <img src={user.profileImage} alt="Profile" className="w-20 h-20 rounded-full mt-2"/> : 'Not set'}</p>
            </div>
            <Button onClick={handleLogout} size="large" icon={<LogoutOutlined />} className="w-full bg-gradient-to-r from-red-500 to-red-600 border-none text-white font-semibold rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 mt-4">
              Logout
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default ProfilePage;
