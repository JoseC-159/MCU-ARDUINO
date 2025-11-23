// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
import {
    initializeAuth,
    // @ts-ignore
    getReactNativePersistence, getAuth
} from 'firebase/auth';
import { getFunctions } from 'firebase/functions';
import { getStorage } from 'firebase/storage';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';


const firebaseConfig = {
    apiKey: "AIzaSyDG-9eK70GjvIgMmlC6UiLPEF-iA_MnfVc",
    authDomain: "mcu-control-app.firebaseapp.com",
    projectId: "mcu-control-app",
    storageBucket: "mcu-control-app.firebasestorage.app",
    messagingSenderId: "338386111115",
    appId: "1:338386111115:web:1fb8543b1819cc0595e28e",
    measurementId: "G-C619LWG2KT"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const db = getFirestore(app);
export const functions = getFunctions(app);
export const storage = getStorage(app);
