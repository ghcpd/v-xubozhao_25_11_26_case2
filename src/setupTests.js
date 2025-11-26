import '@testing-library/jest-dom';

// Suppress React 18 act warnings for these simple integration tests
// We rely on @testing-library/user-event async utilities to manage updates.
globalThis.IS_REACT_ACT_ENVIRONMENT = false;
