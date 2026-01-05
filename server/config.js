// Environment configuration - Copy this to .env file
// PORT=5000
// JWT_SECRET=ealop_real_estate_super_secret_key_2024
// JWT_EXPIRE=7d

module.exports = {
    PORT: process.env.PORT || 5000,
    JWT_SECRET: process.env.JWT_SECRET || 'ealop_real_estate_super_secret_key_2024',
    JWT_EXPIRE: process.env.JWT_EXPIRE || '7d'
};
