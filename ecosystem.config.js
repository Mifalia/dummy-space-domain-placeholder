module.exports = {
  apps: [
    {
      script: 'build/index.js',
      name: 'DUMMY_PLACEHOLDER',
      env_development: {
        NODE_ENV: 'development',
      },
      env_production: {
        NODE_ENV: 'production',
      },
    },
  ],
};
