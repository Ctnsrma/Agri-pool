import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { updateUserStart, updateUserSuccess, updateUserFailure } from '../slices/authSlice';
import { userAPI } from '../services/api';
import FarmerLayout from '../layouts/FarmerLayout';
import DriverLayout from '../layouts/DriverLayout';
import AdminLayout from '../layouts/AdminLayout';
import Alert from '../components/Alert';
import { IconUser, IconMail, IconPhone, IconMapPin } from '@tabler/icons-react';

export default function ProfilePage() {
  const { user } = useSelector((state) => state.auth);
  const { loading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    location: user?.location || '',
  });
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(updateUserStart());

    try {
      const response = await userAPI.updateProfile(formData);
      dispatch(updateUserSuccess(response.data.user));
      setIsEditing(false);
      setSuccessMessage('Profile updated successfully');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      dispatch(updateUserFailure(err.response?.data?.message || 'Update failed'));
    }
  };

  const LayoutComponent = {
    Farmer: FarmerLayout,
    Driver: DriverLayout,
    Admin: AdminLayout,
  }[user?.role] || FarmerLayout;

  return (
    <LayoutComponent>
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-8 text-center">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-gray-800 text-4xl">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <h1 className="text-3xl font-bold">{user?.name}</h1>
            <p className="text-green-100 mt-2">{user?.role}</p>
          </div>

          {/* Content */}
          <div className="p-8">
            {error && <Alert type="error" message={error} />}
            {successMessage && <Alert type="success" message={successMessage} />}

            <div className="space-y-6">
              {/* Display Mode */}
              {!isEditing && (
                <div className="space-y-4">
                  <InfoField icon={IconUser} label="Name" value={user?.name} />
                  <InfoField icon={IconMail} label="Email" value={user?.email} />
                  <InfoField icon={IconPhone} label="Phone" value={user?.phone} />
                  <InfoField icon={IconMapPin} label="Location" value={user?.location} />

                  <button
                    onClick={() => setIsEditing(true)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg transition mt-6"
                  >
                    Edit Profile
                  </button>
                </div>
              )}

              {/* Edit Mode */}
              {isEditing && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <InputField
                    icon={IconUser}
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled
                  />

                  {/* Email */}
                  <InputField
                    icon={IconMail}
                    label="Email"
                    name="email"
                    value={user?.email}
                    disabled
                  />

                  {/* Phone */}
                  <InputField
                    icon={IconPhone}
                    label="Phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />

                  {/* Location */}
                  <InputField
                    icon={IconMapPin}
                    label="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />

                  {/* Buttons */}
                  <div className="flex gap-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-2 rounded-lg transition"
                    >
                      {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setFormData({
                          name: user?.name || '',
                          phone: user?.phone || '',
                          location: user?.location || '',
                        });
                      }}
                      className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-2 rounded-lg transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </LayoutComponent>
  );
}

function InfoField({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
      <Icon size={24} className="text-gray-400" />
      <div className="flex-1">
        <p className="text-gray-600 text-sm">{label}</p>
        <p className="text-gray-800 font-semibold">{value}</p>
      </div>
    </div>
  );
}

function InputField({ icon: Icon, label, disabled = false, ...props }) {
  return (
    <div>
      <label className="block text-gray-700 font-semibold mb-2">{label}</label>
      <div
        className={`flex items-center border-2 rounded-lg px-3 py-2 ${
          disabled ? 'bg-gray-100 border-gray-300' : 'border-gray-300 focus-within:border-green-500'
        }`}
      >
        <Icon size={20} className="text-gray-400" />
        <input
          {...props}
          disabled={disabled}
          className="flex-1 ml-2 outline-none bg-transparent disabled:cursor-not-allowed"
        />
      </div>
    </div>
  );
}
