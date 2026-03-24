import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  signInWithPopup
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot,
  query,
  orderBy,
  limit,
  setDoc,
  getDoc
} from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase';
import { productsData } from '../data/productsData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Fetch detailed profile from separate 'users' collection
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (userDoc.exists()) {
          setUser({ ...currentUser, ...userDoc.data() });
        } else {
          setUser(currentUser);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Real-time Products Sync
  useEffect(() => {
    const q = collection(db, 'products');
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const productList = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id,
        dbId: doc.id
      }));
      
      // If Firestore is empty, initialize with mock data
      if (productList.length === 0) {
        initializeFirestoreData();
      } else {
        setProducts(productList);
      }
    });
    return () => unsubscribe();
  }, []);

  // Real-time Transactions Sync
  useEffect(() => {
    const q = query(collection(db, 'transactions'), orderBy('timestamp', 'desc'), limit(50));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const transList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTransactions(transList);
    });
    return () => unsubscribe();
  }, []);

  const initializeFirestoreData = async () => {
    const productsCol = collection(db, 'products');
    const promises = productsData.map(product => addDoc(productsCol, product));
    await Promise.all(promises);
  };

  const login = async (email, password) => {
    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      
      // Check if user record exists in 'users' collection (for legacy users)
      const userRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userRef);
      
      if (!userDoc.exists()) {
        await setDoc(userRef, {
          fullName: user.displayName || 'Warehouse User',
          email: user.email,
          role: 'staff',
          createdAt: new Date().toISOString()
        });
      }
      
      return { success: true };
    } catch (error) {
      console.error("Login error:", error);
      return { success: false, message: error.message };
    }
  };

  const loginWithGoogle = async () => {
    try {
      const { user } = await signInWithPopup(auth, googleProvider);
      
      // Ensure user document exists in 'users' collection
      const userRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userRef);
      
      if (!userDoc.exists()) {
        await setDoc(userRef, {
          fullName: user.displayName,
          email: user.email,
          role: 'staff',
          createdAt: new Date().toISOString()
        });
      }
      
      return { success: true };
    } catch (error) {
      console.error("Google sign in error:", error);
      return { success: false, message: error.message };
    }
  };

  const signup = async (userData) => {
    try {
      const { user } = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
      await updateProfile(user, { displayName: userData.fullName });
      
      // Save extra details in separate 'users' database
      await setDoc(doc(db, 'users', user.uid), {
        fullName: userData.fullName,
        email: userData.email,
        role: 'staff',
        createdAt: new Date().toISOString()
      });
      
      return { success: true };
    } catch (error) {
      console.error("Signup error:", error);
      return { success: false, message: error.message };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const updateUserProfile = async (uid, updatedData) => {
    try {
      const userRef = doc(db, 'users', uid);
      await setDoc(userRef, updatedData, { merge: true });
      setUser(prev => ({ ...prev, ...updatedData }));
      return { success: true };
    } catch (error) {
      console.error("Update profile error:", error);
      return { success: false, message: error.message };
    }
  };

  const updateProductStock = async (id, newQuantity, newPrice) => {
    try {
      const productRef = doc(db, 'products', id);
      await updateDoc(productRef, {
        quantity: newQuantity,
        price: newPrice
      });
    } catch (error) {
      console.error("Update stock error:", error);
    }
  };

  const updateProduct = async (id, updatedData) => {
    try {
      const productRef = doc(db, 'products', id);
      await setDoc(productRef, updatedData, { merge: true });
    } catch (error) {
      console.error("Update product error:", error);
    }
  };

  const addTransaction = async (movement) => {
    try {
      await addDoc(collection(db, 'transactions'), {
        ...movement,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Add transaction error:", error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const productRef = doc(db, 'products', id);
      await deleteDoc(productRef);
    } catch (error) {
      console.error("Delete product error:", error);
    }
  };

  const addNewProduct = async (product) => {
    try {
      await addDoc(collection(db, 'products'), product);
    } catch (error) {
      console.error("Add new product error:", error);
    }
  };

  const repairProductImages = async () => {
    try {
      const q = collection(db, 'products');
      const snapshot = await getDocs(q);
      const updates = snapshot.docs.map(async (docSnap) => {
        const data = docSnap.data();
        let newImage = data.image;
        if (data.name.includes("Bracket") || data.name.includes("Filter")) newImage = "/products/hardware.png";
        if (data.name.includes("Wire") || data.name.includes("Fitting")) newImage = "/products/electrical.png";
        if (newImage !== data.image) {
          await updateDoc(doc(db, 'products', docSnap.id), { image: newImage });
        }
      });
      await Promise.all(updates);
    } catch (error) {
      console.error("Repair images error:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading,
      login, 
      signup, 
      logout,
      updateUserProfile, 
      loginWithGoogle,
      products, 
      transactions,
      updateProductStock, 
      updateProduct,
      deleteProduct,
      addNewProduct,
      addTransaction,
      repairProductImages
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
