// Validation utils for inputs
const validateEmail = (email) => {
  const re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return re.test(email);
};

const validatePhone = (phone) => {
  const re = /^\d{10}$/;
  return re.test(phone);
};

const validateQuantity = (quantity) => {
  return quantity > 0;
};

const validateCapacity = (capacity) => {
  return capacity >= 100;
};

module.exports = {
  validateEmail,
  validatePhone,
  validateQuantity,
  validateCapacity,
};
