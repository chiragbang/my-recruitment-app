"use client"
import React, { useEffect, useState } from 'react';

const ProfilePage = () => {
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/';
      return;
    }

    fetch('/api/profile', {
      headers: { Authorization: `Bearer ${token}` },
    }).then(res => res.json()).then(data => {
      setUser(data);
      setName(data.name || '');
      setBio(data.bio || '');
    }).catch(() => setMessage('Error fetching profile'));
  }, []);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name, bio }),
      });
      const data = await res.json();
      setUser(data);
      setMessage('Profile updated successfully');
    } catch (err) {
      setMessage('Error updating profile');
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-2xl mb-4">Profile</h2>
      <form onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <textarea
          placeholder="Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <button type="submit" className="w-full bg-green-500 text-white p-2 rounded">Update Profile</button>
      </form>
      <p className="mt-2 text-center">{message}</p>
      <p>Email: {user.email}</p>
      <p>Name: {user.name}</p>
      <p>Bio: {user.bio}</p>
      <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/'; }} className="w-full bg-red-500 text-white p-2 rounded mt-4">Logout</button>
    </div>
  );
};

export default ProfilePage;