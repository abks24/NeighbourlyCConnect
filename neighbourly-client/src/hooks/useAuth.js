import { auth } from "../firebase";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile, 
  GoogleAuthProvider, 
  signInWithPopup 
} from "firebase/auth";
import { useState, useEffect } from "react"; // Add useEffect

export const createUser = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const signIn = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const logOut = () => {
  return signOut(auth);
};

export const updateUserProfile = (name, photoURL) => {
  return updateProfile(auth.currentUser, { displayName: name, photoURL });
};

export const signInWithGoogle = () => {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
};

// Enhanced version with better error handling
export const signInWithGoogleAndSave = async () => {
  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    const apiUrl = import.meta.env.VITE_API_URL;
    
    if (apiUrl && apiUrl !== 'undefined') {
      try {
        const userData = {
          name: user.displayName,
          photo: user.photoURL,
          email: user.email,
          role: "resident",
          status: "Verified",
        };
        
        // Add timeout to prevent hanging requests
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
        
        const response = await fetch(`${apiUrl}/user`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          console.warn('User data save failed:', response.status, response.statusText);
        }
      } catch (dbError) {
        if (dbError.name === 'AbortError') {
          console.warn('Database request timed out');
        } else {
          console.warn('Database save error:', dbError.message);
        }
      }
    }
    
    return result;
  } catch (error) {
    console.error('Google sign-in failed:', error);
    throw error;
  }
};

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return {
    user,
    loading,
    setLoading, // Make sure this is included!
    createUser,
    signIn,
    logOut,
    updateUserProfile,
    signInWithGoogle,
    signInWithGoogleAndSave,
  };
};

export default useAuth;