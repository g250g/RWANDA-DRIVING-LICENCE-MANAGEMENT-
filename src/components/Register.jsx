import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';

function Register() {
  const [adminName, setAdminName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);
  const isValidPassword = hasMinLength && hasUppercase && hasLowercase && hasNumber && hasSpecial;
  const passwordsMatch = password === confirmPassword && password !== '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isValidPassword) {
      setError('Please meet all password requirements');
      return;
    }

    if (!passwordsMatch) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const response = await api.register({
        AdminName: adminName,
        Password: password
      });

      // Handle success
      if (response.success === true) {
        alert('Account created successfully!');
        navigate('/login');
      } else {
        // Backend returned success: false
        setError(response.errors?.[0] || response.message || 'Registration failed');
      }

    } catch (err) {
      console.error('Full error:', err);

      // Handle different error structures
      let errorMessage = 'Server error. Please try again.';

      if (err.response?.data) {
        // Axios error with response
        const data = err.response.data;
        errorMessage = data.errors?.[0] || data.message || `Server error (${err.response.status})`;
      } else if (err.errors?.[0]) {
        errorMessage = err.errors[0];
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat bg-fixed p-4"
      style={{
        backgroundImage: `url('/istockphoto-462551215-2048x2048.jpg')`
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50 "></div>

      {/* Content */}
      <div className="relative z-10 bg-white/95 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Create Admin Account
        </h1>
        <p className="text-center text-gray-600 mb-6">RDL Management System</p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Admin Name
            </label>
            <input
              type="text"
              value={adminName}
              onChange={(e) => setAdminName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80"
              placeholder="Enter admin name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80"
              placeholder="Enter password"
              required
            />

            <div className="mt-2 grid grid-cols-2 gap-1 text-xs">
              <div className={hasMinLength ? 'text-green-600' : 'text-gray-500'}>
                {hasMinLength ? '✓' : '○'} At least 8 characters
              </div>
              <div className={hasUppercase ? 'text-green-600' : 'text-gray-500'}>
                {hasUppercase ? '✓' : '○'} One uppercase letter
              </div>
              <div className={hasLowercase ? 'text-green-600' : 'text-gray-500'}>
                {hasLowercase ? '✓' : '○'} One lowercase letter
              </div>
              <div className={hasNumber ? 'text-green-600' : 'text-gray-500'}>
                {hasNumber ? '✓' : '○'} One number
              </div>
              <div className={hasSpecial ? 'text-green-600' : 'text-gray-500'}>
                {hasSpecial ? '✓' : '○'} One special character (!@#$%^&*)
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80"
              placeholder="Confirm password"
              required
            />
            {confirmPassword && !passwordsMatch && (
              <p className="text-red-500 text-xs mt-1">Passwords do not match</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || !isValidPassword || !passwordsMatch}
            className={`w-full py-3 rounded-lg text-white font-semibold transition-all shadow-lg ${loading || !isValidPassword || !passwordsMatch
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700'
              }`}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;