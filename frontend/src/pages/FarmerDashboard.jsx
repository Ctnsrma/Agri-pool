import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchMyRequestsStart, fetchMyRequestsSuccess, fetchMyRequestsFailure } from '../slices/transportSlice';
import { transportAPI } from '../services/api';
import FarmerLayout from '../layouts/FarmerLayout';
import TransportCard from '../components/TransportCard';
import Loading from '../components/Loading';
import { IconPlus } from '@tabler/icons-react';

export default function FarmerDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { myRequests, loading } = useSelector((state) => state.transport);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    dispatch(fetchMyRequestsStart());
    try {
      const response = await transportAPI.getMy();
      dispatch(fetchMyRequestsSuccess(response.data.data || []));
    } catch (error) {
      dispatch(fetchMyRequestsFailure(error.message));
    }
  };

  const filteredRequests = myRequests.filter((req) => {
    if (filter === 'all') return true;
    return req.status === filter;
  });

  if (loading && myRequests.length === 0) return <Loading />;

  return (
    <FarmerLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">My Transport Requests</h1>
            <p className="text-gray-600">Manage your pooled transport requests</p>
          </div>
          <button
            onClick={() => navigate('/transport/create')}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            <IconPlus size={20} />
            Create Request
          </button>
        </div>

        {/* Filter */}
        <div className="flex gap-2">
          {['all', 'Open', 'Pooled', 'Assigned', 'InTransit', 'Completed'].map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  filter === status
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {status === 'all' ? 'All' : status}
              </button>
            )
          )}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard label="Total Requests" value={myRequests.length} color="bg-blue-500" />
          <StatCard
            label="Open Requests"
            value={myRequests.filter((r) => r.status === 'Open').length}
            color="bg-green-500"
          />
          <StatCard
            label="Active Trips"
            value={myRequests.filter((r) => r.status === 'InTransit').length}
            color="bg-yellow-500"
          />
          <StatCard
            label="Completed"
            value={myRequests.filter((r) => r.status === 'Completed').length}
            color="bg-purple-500"
          />
        </div>

        {/* Requests Grid */}
        {filteredRequests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRequests.map((request) => (
              <TransportCard
                key={request._id}
                request={request}
                onAction={(id) => navigate(`/transport/${id}`)}
                actionLabel="View Details"
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-600 text-lg">No requests found</p>
          </div>
        )}
      </div>
    </FarmerLayout>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className={`${color} text-white rounded-lg p-6 shadow-md`}>
      <p className="text-sm opacity-90">{label}</p>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  );
}
