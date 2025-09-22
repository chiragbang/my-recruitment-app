"use client";
import React, { useState } from 'react';
import { Input, Button, notification } from 'antd';
import { motion } from 'framer-motion';
import { MailOutlined, LockOutlined } from '@ant-design/icons';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Initialize Ant Design notification
  const [api, contextHolder] = notification.useNotification();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string) => {
    return password.length >= 6;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    // Client-side validation
    if (!validateEmail(email)) {
      api.error({
        message: 'Invalid Email',
        description: 'Please enter a valid email address.',
        placement: 'topRight',
        duration: 4,
      });
      console.log('Validation failed: Invalid email');
      return;
    }

    if (!validatePassword(password)) {
      api.error({
        message: 'Invalid Password',
        description: 'Password must be at least 6 characters long.',
        placement: 'topRight',
        duration: 4,
      });
      console.log('Validation failed: Password too short');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        api.success({
          message: 'Login Successful',
          description: 'You have been logged in successfully!',
          placement: 'topRight',
          duration: 4,
        });
        console.log('Login successful:', data);
        setMessage('');
        setEmail('');
        setPassword('');
        setTimeout(() => {
          window.location.href = '/profile';
        }, 1000); // Delay redirect for toast visibility
      } else {
        api.error({
          message: 'Login Failed',
          description: data.error || 'Invalid email or password.',
          placement: 'topRight',
          duration: 4,
        });
        console.log('Login failed:', data.error);
        setMessage(data.error || 'Error logging in');
      }
    } catch (err) {
      api.error({
        message: 'Login Error',
        description: 'Failed to connect to the server. Please try again later.',
        placement: 'topRight',
        duration: 4,
      });
      console.error('Network error during login:', err);
      setMessage('Error logging in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {contextHolder}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-6 sm:p-8 bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20"
      >
        {/* <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl font-semibold text-white mb-6 text-center"
        >
          Welcome Back
        </motion.h2> */}
        <div className="space-y-4">
          <Input
            prefix={<MailOutlined className="text-gray-400" />}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30 hover:border-teal-400 focus:border-teal-400 transition-all duration-300"
            size="large"
            required
          />
          <Input.Password
            prefix={<LockOutlined className="text-gray-400" />}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-lg bg-white/20 text-white placeholder-gray-400 border-white/30 hover:border-teal-400 focus:border-teal-400 transition-all duration-300"
            size="large"
            required
          />
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="w-full bg-gradient-to-r from-teal-400 to-purple-500 border-none text-white font-semibold rounded-lg hover:from-teal-500 hover:to-purple-600 transition-all duration-300"
            size="large"
          >
            Login
          </Button>
        </div>
        {/* {message && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-center text-gray-300"
          >
            {message}
          </motion.p>
        )} */}
      </motion.form>
    </>
  );
};

export default LoginForm;