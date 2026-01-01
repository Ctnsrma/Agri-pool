import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createVehicleStart, createVehicleSuccess, createVehicleFailure } from '../slices/vehicleSlice';
import { vehicleAPI } from '../services/api';
import DriverLayout from '../layouts/DriverLayout';
import Alert from '../components/Alert';

export default function CreateVehicle() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.vehicle);
  const [formData, setFormData] = useState({
    vehicleType: 'Truck',
    vehicleNumber: '',
    capacity: '',
    availableFrom: '',
    description: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(createVehicleStart());

    try {
      const response = await vehicleAPI.create(formData);
      dispatch(createVehicleSuccess(response.data.data));
      navigate('/driver/vehicles');
    } catch (err) {
      dispatch(createVehicleFailure(err.response?.data?.message || 'Failed to create vehicle'));
    }
  };

  return (
    <DriverLayout>
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Register Vehicle</h2>

          {error && <Alert type="error" message={error} />}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              {/* Vehicle Type */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Vehicle Type
                </label>
                <select
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleChange}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500"
                  required
                >
                  <option value="Auto">Auto</option>
                  <option value="Truck">Truck</option>
                  <option value="Van">Van</option>
                  <option value="Tempo">Tempo</option>
                  <option value="Lorry">Lorry</option>
                </select>
              </div>

              {/* Vehicle Number */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Vehicle Number (Plate)
                </label>
                <input
                  type="text"
                  name="vehicleNumber"
                  value={formData.vehicleNumber}
                  onChange={handleChange}
                  placeholder="e.g., MH02AB1234"
                  required
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500 uppercase"
                />
              </div>

              {/* Capacity */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Capacity (kg)
                </label>
                <input
                  type="number"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleChange}
                  placeholder="5000"
                  min="100"
                  required
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500"
                />
              </div>

              {/* Available From */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Available From
                </label>
                <input
                  type="date"
                  name="availableFrom"
                  value={formData.availableFrom}
                  onChange={handleChange}
                  required
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Description (Optional)
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Vehicle condition, special features, etc."
                rows="4"
                className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500"
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition"
              >
                {loading ? 'Registering...' : 'Register Vehicle'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/driver/vehicles')}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-3 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </DriverLayout>
  );
}
