import { defineConfig } from 'vitest/config';
/*

  الـ MONGODB_URI هنا مجرد قيمة عشان env.js ما يرفضش. الاتصال الفعلي بيحصل 
  في ملف الـ setup على قاعدة الذاكرة.

*/
export default defineConfig({
  test: {
    environment: 'node',
    setupFiles: ['./tests/setup.js'],
    testTimeout: 30_000,
    hookTimeout: 120_000,
    env: {
      NODE_ENV: 'test',
      MONGODB_URI: 'mongodb://127.0.0.1:27017/unused',
      JWT_SECRET: 'test-secret-test-secret-test-secret-123456',
      JWT_EXPIRES_DAYS: '7',
      CLIENT_URL: 'http://localhost:5173',
    },
  },
});
