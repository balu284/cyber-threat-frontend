export const environment = {
  production: true,
  apiUrl: 'https://your-production-domain.com/api',
  wsUrl: 'https://your-production-domain.com/ws-threat-intel',  // ✅ FIXED
  google: {
    clientId: '195876048820-oq0jch9018o3ge6ljlvv1vml345653jf.apps.googleusercontent.com',
    redirectUri: 'https://your-production-domain.com/gmail/callback',
    scope: 'https://www.googleapis.com/auth/gmail.readonly email profile'
  }
};