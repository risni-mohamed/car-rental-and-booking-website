
import {
  createUserWithEmailAndPassword,
  updateProfile,
  updatePassword,
  updateEmail,
  reauthenticateWithCredential,
  EmailAuthProvider
} from 'firebase/auth';
import {
  collection,
  doc,
  setDoc,
  getDocs,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';
import { auth, db } from './firebase';

// Add New Admin
export const addNewAdmin = async (email, password, name) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: name });

    const adminDocRef = doc(db, 'admins', userCredential.user.uid);
    await setDoc(adminDocRef, {
      email,
      name,
      role: 'admin',
      createdAt: new Date(),
    });
  } catch (error) {
    console.error('addNewAdmin error:', error);
    throw error;
  }
};

// Fetch All Admins
export const fetchAdmins = async () => {
  try {
    const snapshot = await getDocs(collection(db, 'admins'));
    const admins = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    return admins;
  } catch (error) {
    console.error('Error fetching admins:', error);
    return [];
  }
};

// Update Admin (name and email in Firestore, password only if current user)
export const updateAdminProfile = async (adminId, { name, email, password }) => {
  try {
    const adminRef = doc(db, 'admins', adminId);

    // Update Firestore
    const updates = {};
    if (name) updates.name = name;
    if (email) updates.email = email;
    await updateDoc(adminRef, updates);

    // Password update only if current user
    const currentUser = auth.currentUser;
    if (password && currentUser?.uid === adminId) {
      await updatePassword(currentUser, password);
    }

    return true;
  } catch (error) {
    console.error('updateAdminProfile error:', error.message);
    throw error;
  }
};
// Delete Admin
export const deleteAdmin = async (adminId) => {
  try {
    const adminRef = doc(db, 'admins', adminId);
    await deleteDoc(adminRef);
    console.log('Admin deleted from Firestore');
  } catch (error) {
    console.error('Error deleting admin:', error);
    throw error;
  }
};

// Alias for fetchAdmins
export const viewAdmins = fetchAdmins;
