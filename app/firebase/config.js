// firebase/config.js

import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  setDoc,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage"; // Import Firebase Storage

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const db = getFirestore(app);
const storage = getStorage(app); // Initialize Firebase Storage

export const initFirebase = () => {
  return app;
};

// CRUD Functions

export const createDocument = async (collectionName, data) => {
  try {
    const docRef = await addDoc(collection(db, collectionName), data);
    return docRef.id;
  } catch (error) {
    console.error("Error creating document:", error);
    throw error;
  }
};

export const createDocumentWithID = async (collectionName, id, data) => {
  try {
    await setDoc(doc(db, collectionName, id), data);
    return id;
  } catch (error) {
    console.error("Error creating document with ID:", error);
    throw error;
  }
};

export const readDocuments = async (collectionName) => {
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error reading documents:", error);
    throw error;
  }
};
export const readDocumentsWithCacheControl = async (collectionName) => {
  try {
    const result = await fetch(
      `https://firestore.googleapis.com/v1/projects/${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}/databases/(default)/documents/${collectionName}`,
      {
        next: { revalidate: 120 },
      },
    );

    const data = await result.json();

    // If no documents found, return an empty array
    if (!data.documents) {
      return [];
    }

    // Parse the document fields (Firestore REST API returns them in a special format)
    return data.documents.map((doc) => {
      const fields = doc.fields || {};

      // Convert Firestore types to standard JavaScript values
      const parsedFields = {};
      for (const [key, value] of Object.entries(fields)) {
        if (value.timestampValue) {
          // Parse Firestore timestamp value to a JavaScript Date
          parsedFields[key] = new Date(value.timestampValue);
        } else {
          // For other fields, just take the first value
          parsedFields[key] = Object.values(value)[0];
        }
      }

      return {
        id: doc.name.split("/").pop(), // Extract the document ID
        ...parsedFields, // Use parsed fields
      };
    });
  } catch (error) {
    console.error("Error reading documents with cache control:", error);
    throw error;
  }
};

export const readDocument = async (collectionName, docId) => {
  try {
    const docRef = doc(db, collectionName, docId);
    const docSnapshot = await getDoc(docRef);
    if (docSnapshot.exists()) {
      return { id: docSnapshot.id, ...docSnapshot.data() };
    } else {
      console.log("No such document!");
      return null; // or handle as needed
    }
  } catch (error) {
    console.error("Error reading document:", error);
    throw error;
  }
};

export const updateDocument = async (collectionName, docId, data) => {
  const docRef = doc(db, collectionName, docId);
  return updateDoc(docRef, data);
};

export const deleteDocument = async (collectionName, docId) => {
  try {
    const docRef = doc(db, collectionName, docId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error("Error deleting document:", error);
    throw error;
  }
};

// Upload function
export const uploadFile = async (file) => {
  try {
    const storageRef = ref(storage, `resumes/${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
  } catch (error) {
    console.error("Error uploading file:", error);
    throw error;
  }
};

export { app, db, storage, ref, uploadBytes, getDownloadURL };
