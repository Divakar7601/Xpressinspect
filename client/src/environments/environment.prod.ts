export const environment = {
  production: true,
  cognito: {
    region: 'ap-south-1',
    userPoolId: 'ap-south-1_XXXXXXX',          // same pool or production one
    clientId: '5vlt46f26791j9o5smobv380af'    // same or different client for prod
  },
  apiBaseUrl: 'https://your-api-id.execute-api.ap-south-1.amazonaws.com/dev' // production API stage
};
