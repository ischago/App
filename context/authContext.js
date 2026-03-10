import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithCredential,
  sendPasswordResetEmail,
} from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { auth } from "../firebase";

import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";

export const userContext = createContext();

WebBrowser.maybeCompleteAuthSession();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const signup = async (email, password) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);

    const idToken = await result.user.getIdToken();

    try {
      await fetch("http://localhost:3000/auth/register/email-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idToken }),
      });
      return result;
    } catch (error) {
      console.log("Error notifying backend:", error);
    }
  };

  const login = async (email, password) => {
    const result = await signInWithEmailAndPassword(auth, email, password);

    const idToken = await result.user.getIdToken();

    try {
      await fetch("http://localhost:3000/auth/login/email-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idToken }),
      });
      return result;
    } catch (error) {
      console.log("Error notifying backend:", error);
    }
  };

  const passwordReset = (email) => sendPasswordResetEmail(auth, email);

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId:
      "954302879514-8b90nnc2afajvnjstj5b6q6ad41sf85r.apps.googleusercontent.com",
    iosClientId:
      "954302879514-vesqvplgqdrmftv401vbgdphnupf8opd.apps.googleusercontent.com",
    webClientId:
      "954302879514-2rp05k1o2u8k0h23t45caet6bfvnkg8b.apps.googleusercontent.com",
  });

  useEffect(() => {
    const loginWithGoogle = async () => {
      if (!response || response.type !== "success") return;

      if (response?.type === "success") {
        const { id_token } = response.authentication;
        const credential = GoogleAuthProvider.credential(id_token);

        const result = await signInWithCredential(auth, credential);
        const idToken = await result.user.getIdToken();

        try {
          await fetch("http://localhost:3000/auth/google", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ idToken }),
          });
        } catch (error) {
          throw new Error("Error notifying backend:", error);
        }
      }
    };
    loginWithGoogle();
  }, [response]);

  const logout = () => signOut(auth);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <userContext.Provider
      value={{
        signup,
        login,
        logout,
        loginWithGoogle: promptAsync,
        passwordReset,
        user,
        loading,
      }}
    >
      {children}
    </userContext.Provider>
  );
}
