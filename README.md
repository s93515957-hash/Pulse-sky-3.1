# PULSE SKY 2.0, phase 1
Untested: not installed, compiled or run against Firebase.
1. Firebase console: enable Email/Password sign-in and Firestore.
2. Copy .env.example to .env and fill in your web app config.
3. npm install && npm run build (output in dist/).
4. firebase deploy --only firestore (this replaces your project's current rules; check them first).
