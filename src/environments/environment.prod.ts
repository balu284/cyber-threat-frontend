export const environment = {
  production: true,
  apiUrl: 'https://cyber-threat-backend.onrender.com/api',
  wsUrl: 'https://cyber-threat-backend.onrender.com/ws-threat-intel',
  google: {
    clientId: '195876048820-oq0jch9018o3ge6ljlvv1vml345653jf.apps.googleusercontent.com',
    redirectUri: 'https://cyber-threat-backend.onrender.com/api/gmail/callback',
    scope: 'https://www.googleapis.com/auth/gmail.readonly email profile'
  }
};