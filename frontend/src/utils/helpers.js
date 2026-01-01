import axios from 'axios';

const validateEmail = (email) => {
  const re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return re.test(email);
};

const validatePhone = (phone) => {
  const re = /^\d{10}$/;
  return re.test(phone);
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const getStatusColor = (status) => {
  const colors = {
    Open: 'bg-blue-100 text-blue-800',
    Pooled: 'bg-purple-100 text-purple-800',
    Assigned: 'bg-orange-100 text-orange-800',
    InTransit: 'bg-yellow-100 text-yellow-800',
    Completed: 'bg-green-100 text-green-800',
    Cancelled: 'bg-red-100 text-red-800',
    Available: 'bg-green-100 text-green-800',
    Maintenance: 'bg-red-100 text-red-800',
    Inactive: 'bg-gray-100 text-gray-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

export {
  validateEmail,
  validatePhone,
  formatDate,
  formatCurrency,
  getStatusColor,
};
