// import RegistrationForm from '../components/RegistrationForm';
// import LoginForm from '../components/LoginForm';

// export default function Home() {
//   return (
//     <main className="flex min-h-screen flex-col items-center p-24">
//       <h1 className="text-3xl mb-8">Recruitment Platform</h1>
//       <div className="flex gap-8">
//         <RegistrationForm />
//         <LoginForm />
//       </div>
//     </main>
//   );
// }

"use client"
import { useState } from 'react';
import RegistrationForm from '../components/RegistrationForm';
import LoginForm from '../components/LoginForm';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [activeForm, setActiveForm] = useState('register');

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-blue-900 flex flex-col items-center justify-center p-4 sm:p-8 md:p-16 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-mosaic.png')] opacity-15"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

      {/* Animated Header */}
      <motion.h1
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-10 relative z-10 tracking-tight drop-shadow-lg"
      >
       COLBIN&apos;S Recruitment <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-purple-400">Revolution</span>
      </motion.h1>

      {/* Toggle Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-10 mb-8"
      >
        <div className="flex bg-white/10 backdrop-blur-md rounded-full p-1 shadow-lg border border-white/20">
          <motion.button
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${activeForm === 'register' ? 'bg-gradient-to-r from-teal-400 to-purple-500 text-white' : 'text-gray-300'}`}
            onClick={() => setActiveForm('register')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Register
          </motion.button>
          <motion.button
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${activeForm === 'login' ? 'bg-gradient-to-r from-teal-400 to-purple-500 text-white' : 'text-gray-300'}`}
            onClick={() => setActiveForm('login')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.button>
        </div>
      </motion.div>

      {/* Form Container with Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeForm}
          initial={{ opacity: 0, x: activeForm === 'register' ? 50 : -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: activeForm === 'register' ? -50 : 50 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 relative z-10"
        >
          <h2 className="text-2xl font-semibold text-white mb-6 text-center">
            {activeForm === 'register' ? 'Create Account' : 'Welcome Back'}
          </h2>
          {activeForm === 'register' ? <RegistrationForm /> : <LoginForm />}
        </motion.div>
      </AnimatePresence>

      {/* Floating Particles */}
      <motion.div
        className="absolute top-20 left-20 w-16 h-16 bg-teal-400 rounded-full opacity-20"
        animate={{ y: [0, -20, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      ></motion.div>
      <motion.div
        className="absolute bottom-20 right-20 w-24 h-24 bg-purple-500 rounded-full opacity-20"
        animate={{ y: [0, 20, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      ></motion.div>
    </main>
  );
}