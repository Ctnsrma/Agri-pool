import React from 'react';

export default function TransportCard({ request, onAction, actionLabel = 'View Details' }) {
  const statusColor = {
    Open: 'bg-blue-100 text-blue-800',
    Pooled: 'bg-purple-100 text-purple-800',
    Assigned: 'bg-orange-100 text-orange-800',
    InTransit: 'bg-yellow-100 text-yellow-800',
    Completed: 'bg-green-100 text-green-800',
    Cancelled: 'bg-red-100 text-red-800',
  }[request.status] || 'bg-gray-100 text-gray-800';

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">
            {request.produceType}
          </h3>
          <p className="text-gray-600 text-sm">{request.farmer?.name}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColor}`}>
          {request.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <p className="text-gray-600">Quantity</p>
          <p className="font-semibold text-gray-800">
            {request.quantity} {request.unit}
          </p>
        </div>
        <div>
          <p className="text-gray-600">From - To</p>
          <p className="font-semibold text-gray-800">
            {request.pickupLocation.substring(0, 15)} →{' '}
            {request.destinationMarket.substring(0, 15)}
          </p>
        </div>
        <div>
          <p className="text-gray-600">Date</p>
          <p className="font-semibold text-gray-800">
            {new Date(request.preferredDate).toLocaleDateString()}
          </p>
        </div>
        <div>
          <p className="text-gray-600">Est. Cost</p>
          <p className="font-semibold text-gray-800">₹{request.estimatedCost}</p>
        </div>
      </div>

      <button
        onClick={() => onAction(request._id)}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
      >
        {actionLabel}
      </button>
    </div>
  );
}
