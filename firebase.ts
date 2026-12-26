import {initializeApp} from 'firebase/app';
import {getAuth} from 'firebase/auth';
import {initializeFirestore,persistentLocalCache} from 'firebase/firestore';
const e=import.meta.env;
export const configured=Boolean(e.VITE_API_KEY&&e.VITE_PROJECT_ID);
const app=configured?initializeApp({apiKey:e.VITE_API_KEY,authDomain:e.VITE_AUTH_DOMAIN,projectId:e.VITE_PROJECT_ID,appId:e.VITE_APP_ID}):null;
export const auth=app?getAuth(app):null!;
export const db=app?initializeFirestore(app,{localCache:persistentLocalCache()}):null!;
