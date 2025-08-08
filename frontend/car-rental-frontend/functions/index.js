const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();


exports.deleteUserById = functions.https.onCall(async (data, context) => {
  const uid = data.uid; 
  if (!uid) {
    throw new functions.https.HttpsError('invalid-argument', 'UID is required.');
  }

  try {
    
    await admin.auth().deleteUser(uid);

    
    await admin.firestore().collection('users').doc(uid).delete();

    return { success: true };
  } catch (error) {
    console.error('Error deleting user:', error);
    throw new functions.https.HttpsError('internal', error.message);
  }
});
