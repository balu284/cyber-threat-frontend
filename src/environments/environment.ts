export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  wsUrl: 'http://localhost:8080/ws-threat-intel',  // ✅ FIXED: Changed from /ws to /ws-threat-intel
  google: {
    clientId: '195876048820-oq0jch9018o3ge6ljlvv1vml345653jf.apps.googleusercontent.com',  // Fixed client ID
    redirectUri: 'http://localhost:4200/gmail/callback',
    scope: 'https://www.googleapis.com/auth/gmail.readonly email profile'
  }
};