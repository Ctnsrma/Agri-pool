import React from 'react';

export default function VehicleCard({ vehicle, onAction, actionLabel = 'View Details' }) {
  const statusColor = {
    Available: 'bg-green-100 text-green-800',
    InTransit: 'bg-yellow-100 text-yellow-800',
    Maintenance: 'bg-red-100 text-red-800',
    Inactive: 'bg-gray-100 text-gray-800',
  }[vehicle.status] || 'bg-gray-100 text-gray-800';

  const verificationColor = {
    Verified: 'bg-green-100 text-green-800',
    Pending: 'bg-yellow-100 text-yellow-800',
    Rejected: 'bg-red-100 text-red-800',
  }[vehicle.verificationStatus] || 'bg-gray-100 text-gray-800';

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">
            {vehicle.vehicleType}
          </h3>
          <p className="text-gray-600 text-sm font-mono">{vehicle.vehicleNumber}</p>
        </div>
        <div className="flex flex-col gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor}`}>
            {vehicle.status}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${verificationColor}`}>
            {vehicle.verificationStatus}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <p className="text-gray-600">Capacity</p>
          <p className="font-semibold text-gray-800">{vehicle.capacity} kg</p>
        </div>
        <div>
          <p className="text-gray-600">Current Load</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{
                width: `${(vehicle.currentLoad / vehicle.capacity) * 100}%`,
              }}
            ></div>
          </div>
          <p className="text-xs text-gray-600 mt-1">
            {vehicle.currentLoad}/{vehicle.capacity} kg
          </p>
        </div>
        <div className="col-span-2">
          <p className="text-gray-600">Available From</p>
          <p className="font-semibold text-gray-800">
            {new Date(vehicle.availableFrom).toLocaleDateString()}
          </p>
        </div>
      </div>

      <button
        onClick={() => onAction(vehicle._id)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
      >
        {actionLabel}
      </button>
    </div>
  );
}
