if (!window.firebase) {
  console.error("Firebase SDK could not be loaded. Intima will remain available with local storage.");
} else {
const firebaseConfig = {
  apiKey: "AIzaSyArUhnWGoks1ckjId6eB4AQbSmnHzja95c",
  authDomain: "intima-874ea.firebaseapp.com",
  projectId: "intima-874ea",
  storageBucket: "intima-874ea.firebasestorage.app",
  messagingSenderId: "823009726174",
  appId: "1:823009726174:web:dc774e7d282645f1d4fc4f"
};

const firebaseApp = firebase.apps.length
  ? firebase.app()
  : firebase.initializeApp(firebaseConfig);
const firebaseAuth = firebaseApp.auth();
const firestore = firebaseApp.firestore();

firestore.enablePersistence().catch(error => {
  if (error.code === "failed-precondition" || error.code === "unimplemented") {
    console.warn("Firestore offline persistence is unavailable in this browser.", error);
    return;
  }
  console.error("Could not enable Firestore offline persistence.", error);
});

function getAccountEmail(username) {
  const normalizedUsername = username.trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]{2,23}$/.test(normalizedUsername)) {
    throw new Error("Le nom d'utilisateur doit contenir 3 à 24 lettres minuscules, chiffres, tirets ou tirets bas.");
  }
  return `${normalizedUsername}@accounts.intima.app`;
}

function requireSignedInUser() {
  if (!firebaseAuth.currentUser) {
    throw new Error("Connecte-toi à ton compte Intima pour accéder à la synchronisation Firebase.");
  }
  return firebaseAuth.currentUser;
}

window.IntimaCloud = {
  async createAccount(username, password) {
    const email = getAccountEmail(username);
    const credential = await firebaseAuth.createUserWithEmailAndPassword(email, password);
    return credential.user;
  },
  async signIn(username, password) {
    const email = getAccountEmail(username);
    const credential = await firebaseAuth.signInWithEmailAndPassword(email, password);
    return credential.user;
  },
  async updatePassword(password) {
    const user = requireSignedInUser();
    await user.updatePassword(password);
  },
  async readJournal() {
    const user = requireSignedInUser();
    const snapshot = await firestore
      .collection("users")
      .doc(user.uid)
      .collection("journal")
      .doc("private")
      .get();
    return snapshot.exists ? snapshot.data().entries : null;
  },
  async saveJournal(entries) {
    const user = requireSignedInUser();
    await firestore
      .collection("users")
      .doc(user.uid)
      .collection("journal")
      .doc("private")
      .set({
        entries,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
  },
  async deleteJournal() {
    const user = requireSignedInUser();
    await firestore
      .collection("users")
      .doc(user.uid)
      .collection("journal")
      .doc("private")
      .delete();
  }
};
}
