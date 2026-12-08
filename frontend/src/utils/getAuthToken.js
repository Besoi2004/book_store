import { auth } from '../firebase/firebase.config';

// Admin JWT when an admin is logged in, otherwise the signed-in customer's Firebase ID token.
const getAuthToken = async () => localStorage.getItem('token') || (await auth.currentUser?.getIdToken()) || null;

export default getAuthToken;
