import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchRequestsStart, fetchRequestsSuccess, fetchRequestsFailure } from '../slices/transportSlice';
import { transportAPI } from '../services/api';
import FarmerLayout from '../layouts/FarmerLayout';
import TransportCard from '../components/TransportCard';
import Loading from '../components/Loading';
import Alert from '../components/Alert';
import { IconSearch } from '@tabler/icons-react';

export default function JoinPoolPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { requests, loading } = useSelector((state) => state.transport);
  const [searchFilter, setSearchFilter] = useState({
    produceType: '',
    location: '',
    status: 'Open',
  });
  const [joinAlert, setJoinAlert] = useState(null);

  useEffect(() => {
    fetchRequests();
  }, [searchFilter]);

  const fetchRequests = async () => {
    dispatch(fetchRequestsStart());
    try {
      const response = await transportAPI.getAll(searchFilter);
      dispatch(fetchRequestsSuccess(response.data.data || []));
    } catch (error) {
      dispatch(fetchRequestsFailure(error.message));
    }
  };

  const handleJoinRequest = (requestId) => {
    const request = requests.find((r) => r._id === requestId);
    navigate(`/transport/${requestId}/join`, { state: { request } });
  };

  if (loading && requests.length === 0) return <Loading />;

  return (
    <FarmerLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Available Pools</h1>
          <p className="text-gray-600">Join existing transport requests to share costs</p>
        </div>

        {joinAlert && (
          <Alert
            type={joinAlert.type}
            message={joinAlert.message}
            onClose={() => setJoinAlert(null)}
          />
        )}

        {/* Search & Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Produce Type
            </label>
            <select
              value={searchFilter.produceType}
              onChange={(e) =>
                setSearchFilter({ ...searchFilter, produceType: e.target.value })
              }
              className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 outline-none"
            >
              <option value="">All Types</option>
              <option value="Vegetables">Vegetables</option>
              <option value="Fruits">Fruits</option>
              <option value="Grains">Grains</option>
              <option value="Dairy">Dairy</option>
              <option value="Spices">Spices</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Location</label>
            <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2">
              <IconSearch size={20} className="text-gray-400" />
              <input
                type="text"
                value={searchFilter.location}
                onChange={(e) =>
                  setSearchFilter({ ...searchFilter, location: e.target.value })
                }
                placeholder="Market name"
                className="flex-1 ml-2 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Status</label>
            <select
              value={searchFilter.status}
              onChange={(e) =>
                setSearchFilter({ ...searchFilter, status: e.target.value })
              }
              className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 outline-none"
            >
              <option value="Open">Open Requests</option>
              <option value="Pooled">Pooled</option>
              <option value="">All</option>
            </select>
          </div>
        </div>

        {/* Requests Grid */}
        {requests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requests.map((request) => (
              <TransportCard
                key={request._id}
                request={request}
                onAction={handleJoinRequest}
                actionLabel="Join Pool"
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-600 text-lg">No matching requests found</p>
          </div>
        )}
      </div>
    </FarmerLayout>
  );
}
