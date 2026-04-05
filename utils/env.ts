// utils/env.ts
export const ENV = {
  baseURL:  process.env.BASE_URL  ?? 'https://opensource-demo.orangehrmlive.com',
  username: process.env.OHR_USER  ?? 'Admin',
  password: process.env.OHR_PASS  ?? 'admin123',
} as const;
