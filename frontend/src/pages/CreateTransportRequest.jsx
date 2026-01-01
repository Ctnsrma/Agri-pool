import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createRequestStart, createRequestSuccess, createRequestFailure } from '../slices/transportSlice';
import { transportAPI } from '../services/api';
import FarmerLayout from '../layouts/FarmerLayout';
import Alert from '../components/Alert';
import { IconMapPin, IconPackage, IconCalendar, IconCash } from '@tabler/icons-react';

export default function CreateTransportRequest() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.transport);
  const [formData, setFormData] = useState({
    produceType: 'Vegetables',
    quantity: '',
    unit: 'kg',
    pickupLocation: '',
    destinationMarket: '',
    preferredDate: '',
    estimatedCost: '',
    description: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(createRequestStart());

    try {
      const response = await transportAPI.create(formData);
      dispatch(createRequestSuccess(response.data.data));
      navigate('/dashboard');
    } catch (err) {
      dispatch(createRequestFailure(err.response?.data?.message || 'Failed to create request'));
    }
  };

  return (
    <FarmerLayout>
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Create Transport Request</h2>

          {error && <Alert type="error" message={error} />}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              {/* Produce Type */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Produce Type
                </label>
                <select
                  name="produceType"
                  value={formData.produceType}
                  onChange={handleChange}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-green-500"
                  required
                >
                  <option value="Vegetables">Vegetables</option>
                  <option value="Fruits">Fruits</option>
                  <option value="Grains">Grains</option>
                  <option value="Dairy">Dairy</option>
                  <option value="Spices">Spices</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Quantity
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="100"
                    required
                    className="flex-1 border-2 border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-green-500"
                  />
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="border-2 border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-green-500"
                  >
                    <option value="kg">kg</option>
                    <option value="tons">tons</option>
                    <option value="bags">bags</option>
                    <option value="boxes">boxes</option>
                  </select>
                </div>
              </div>

              {/* Pickup Location */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Pickup Location
                </label>
                <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2">
                  <IconMapPin size={20} className="text-gray-400" />
                  <input
                    type="text"
                    name="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={handleChange}
                    placeholder="Village/Town"
                    required
                    className="flex-1 ml-2 outline-none"
                  />
                </div>
              </div>

              {/* Destination Market */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Destination Market
                </label>
                <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2">
                  <IconPackage size={20} className="text-gray-400" />
                  <input
                    type="text"
                    name="destinationMarket"
                    value={formData.destinationMarket}
                    onChange={handleChange}
                    placeholder="Market Name"
                    required
                    className="flex-1 ml-2 outline-none"
                  />
                </div>
              </div>

              {/* Preferred Date */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Preferred Date
                </label>
                <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2">
                  <IconCalendar size={20} className="text-gray-400" />
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    required
                    className="flex-1 ml-2 outline-none"
                  />
                </div>
              </div>

              {/* Estimated Cost */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Estimated Cost (₹)
                </label>
                <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2">
                  <IconCash size={20} className="text-gray-400" />
                  <input
                    type="number"
                    name="estimatedCost"
                    value={formData.estimatedCost}
                    onChange={handleChange}
                    placeholder="5000"
                    required
                    className="flex-1 ml-2 outline-none"
                  />
                </div>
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
                placeholder="Any special notes about your produce or transport requirements"
                rows="4"
                className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-green-500"
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition"
              >
                {loading ? 'Creating...' : 'Create Request'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-3 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </FarmerLayout>
  );
}
