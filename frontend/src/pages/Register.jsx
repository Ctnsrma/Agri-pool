import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerStart, registerSuccess, registerFailure } from '../slices/authSlice';
import { authAPI } from '../services/api';
import PublicLayout from '../layouts/PublicLayout';
import Alert from '../components/Alert';
import { IconUser, IconMail, IconLock, IconPhone, IconMapPin } from '@tabler/icons-react';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    location: '',
    role: 'Farmer',
  });
  const { loading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(registerStart());

    try {
      const response = await authAPI.register(formData);
      dispatch(
        registerSuccess({
          token: response.data.token,
          user: response.data.user,
        })
      );

      const role = formData.role;
      if (role === 'Farmer') navigate('/dashboard');
      else if (role === 'Driver') navigate('/driver/dashboard');
      else navigate('/');
    } catch (err) {
      dispatch(registerFailure(err.response?.data?.message || 'Registration failed'));
    }
  };

  return (
    <PublicLayout>
      <div className="max-w-md mx-auto mt-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
            Join AgriPool
          </h2>

          {error && <Alert type="error" message={error} />}

          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Name */}
            <InputField
              icon={IconUser}
              label="Full Name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Chetan Sharma"
              required
            />

            {/* Email */}
            <InputField
              icon={IconMail}
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />

            {/* Phone */}
            <InputField
              icon={IconPhone}
              label="Phone (10 digits)"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="9999999999"
              required
            />

            {/* Location */}
            <InputField
              icon={IconMapPin}
              label="Location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              placeholder="City/Village"
              required
            />

            {/* Password */}
            <InputField
              icon={IconLock}
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Min 6 characters"
              required
            />

            {/* Role Selection */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Register as
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-green-500"
              >
                <option value="Farmer">Farmer (Send Produce)</option>
                <option value="Driver">Driver (Provide Transport)</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-2 rounded-lg transition duration-200 mt-4"
            >
              {loading ? 'Registering...' : 'Register'}
            </button>
          </form>

          <p className="text-center mt-6 text-gray-600">
            Already have an account?{' '}
            <a href="/login" className="text-green-600 font-semibold hover:underline">
              Login here
            </a>
          </p>
        </div>
      </div>
    </PublicLayout>
  );
}

function InputField({ icon: Icon, label, ...props }) {
  return (
    <div>
      <label className="block text-gray-700 font-semibold mb-2">{label}</label>
      <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2 focus-within:border-green-500">
        <Icon size={20} className="text-gray-400" />
        <input {...props} className="flex-1 ml-2 outline-none" />
      </div>
    </div>
  );
}
