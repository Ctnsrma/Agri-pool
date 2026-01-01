import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchMyVehiclesStart, fetchMyVehiclesSuccess, fetchMyVehiclesFailure } from '../slices/vehicleSlice';
import { vehicleAPI } from '../services/api';
import DriverLayout from '../layouts/DriverLayout';
import VehicleCard from '../components/VehicleCard';
import Loading from '../components/Loading';
import { IconPlus } from '@tabler/icons-react';

export default function DriverDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { myVehicles, loading } = useSelector((state) => state.vehicle);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    dispatch(fetchMyVehiclesStart());
    try {
      const response = await vehicleAPI.getMy();
      dispatch(fetchMyVehiclesSuccess(response.data.data || []));
    } catch (error) {
      dispatch(fetchMyVehiclesFailure(error.message));
    }
  };

  if (loading && myVehicles.length === 0) return <Loading />;

  return (
    <DriverLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">My Vehicles</h1>
            <p className="text-gray-600">Manage your transportation fleet</p>
          </div>
          <button
            onClick={() => navigate('/driver/vehicles/create')}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            <IconPlus size={20} />
            Add Vehicle
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard
            label="Total Vehicles"
            value={myVehicles.length}
            color="bg-blue-500"
          />
          <StatCard
            label="Available"
            value={myVehicles.filter((v) => v.status === 'Available').length}
            color="bg-green-500"
          />
          <StatCard
            label="In Transit"
            value={myVehicles.filter((v) => v.status === 'InTransit').length}
            color="bg-yellow-500"
          />
          <StatCard
            label="Verified"
            value={myVehicles.filter((v) => v.verificationStatus === 'Verified').length}
            color="bg-purple-500"
          />
        </div>

        {/* Vehicles Grid */}
        {myVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle._id}
                vehicle={vehicle}
                onAction={(id) => navigate(`/driver/vehicles/${id}`)}
                actionLabel="Manage"
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-600 text-lg">No vehicles registered yet</p>
            <button
              onClick={() => navigate('/driver/vehicles/create')}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Add Your First Vehicle
            </button>
          </div>
        )}
      </div>
    </DriverLayout>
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
