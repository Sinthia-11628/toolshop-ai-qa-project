
const { randomUUID } = require('crypto');

const API_BASE_URL = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

const createUserData = () => {
  const uniqueId = randomUUID().replace(/-/g, '').slice(0, 12);

  return {
    firstName: 'Test',
    lastName: 'User',
    dob: '2000-05-15',
    country: 'Bangladesh',
    postalCode: '1205',
    houseNumber: '10',
    street: 'Test Street',
    city: 'Dhaka',
    state: 'Dhaka',
    phone: '01700000000',
    email: `testuser${uniqueId}@example.com`,
    password: 'Nusrat#Qa2026!X'
  };
};

const testAccount = {
  email: process.env.TEST_USER_EMAIL,
  password: process.env.TEST_USER_PASSWORD
};

const syntheticRegistrationData = {
  firstName: 'Nusrat',
  lastName: 'Testuser',
  dob: '2000-05-15',
  country: 'Bangladesh',
  postalCode: '1205',
  houseNumber: '10',
  street: 'Test Street',
  city: 'Dhaka',
  state: 'Dhaka',
  phone: '01700000000',
  email: process.env.TEST_USER_EMAIL,
  password: process.env.TEST_USER_PASSWORD
};

const validContactData = {
  firstName: 'QA',
  lastName: 'Tester',
  email: 'qa.tester@example.com',
  subject: 'Customer service',
  message: 'This is an automated test message.'
};

const productSearchData = {
  validKeyword: 'hammer',
  invalidKeyword: 'nonexistentproduct123'
};

const registrationData = {
  validPassword: 'Test@12345',
  shortPassword: 'Abc123'
};

module.exports = {
  API_BASE_URL,
  createUserData,
  testAccount,
  syntheticRegistrationData,
  validContactData,
  productSearchData,
  registrationData
};
