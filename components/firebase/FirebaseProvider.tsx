"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, BOOTSTRAPPED_ADMIN_EMAIL, db, googleProvider } from "@/lib/firebase/client";
import { ensureUserProfile, getUserProfile, type AccountType, type UserProfileDoc } from "@/lib/firebase/services";
import { FirebaseErrorBoundary } from "@/components/firebase/FirebaseErrorBoundary";

interface FirebaseContextValue {
  user: User | null;
  profile: UserProfileDoc | null;
  authReady: boolean;
  isAdmin: boolean;
  authBusy: boolean;
  authError: string | null;
  signInWithGoogle: (preferredAccountType?: AccountType) => Promise<User | null>;
  signOutUser: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileDoc | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const loadAccountState = useCallback(async (currentUser: User | null, preferredType?: AccountType) => {
    if (!currentUser) {
      setProfile(null);
      setIsAdmin(false);
      return;
    }

    try {
      const loadedProfile = await ensureUserProfile(currentUser, preferredType ?? "familia");
      setProfile(loadedProfile);

      if (currentUser.emailVerified && currentUser.email === BOOTSTRAPPED_ADMIN_EMAIL) {
        setIsAdmin(true);
      } else {
        try {
          const adminSnap = await getDoc(doc(db, "admins", currentUser.uid));
          setIsAdmin(adminSnap.exists());
        } catch {
          setIsAdmin(false);
        }
      }
    } catch (err) {
      console.error("Erro ao carregar perfil no Firestore:", err);
      setAuthError("Não foi possível carregar os dados da conta no momento.");
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      await loadAccountState(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, [loadAccountState]);

  const signInWithGoogle = useCallback(
    async (preferredAccountType: AccountType = "familia") => {
      setAuthBusy(true);
      setAuthError(null);
      try {
        const result = await signInWithPopup(auth, googleProvider);
        await loadAccountState(result.user, preferredAccountType);
        return result.user;
      } catch (error) {
        const code = (error as { code?: string })?.code ?? "";
        if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
          setAuthError("Login cancelado.");
        } else if (code === "auth/popup-blocked") {
          setAuthError("O navegador bloqueou a janela de login. Permita pop-ups para continuar.");
        } else {
          setAuthError("Não foi possível entrar com o Google agora. Tente novamente.");
        }
        return null;
      } finally {
        setAuthBusy(false);
      }
    },
    [loadAccountState],
  );

  const signOutUser = useCallback(async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOut(auth);
      setProfile(null);
      setIsAdmin(false);
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!user) return;
    const fresh = await getUserProfile(user.uid);
    if (fresh) setProfile(fresh);
  }, [user]);

  return (
    <FirebaseErrorBoundary>
      <FirebaseContext.Provider
        value={{
          user,
          profile,
          authReady,
          isAdmin,
          authBusy,
          authError,
          signInWithGoogle,
          signOutUser,
          refreshProfile,
        }}
      >
        {children}
      </FirebaseContext.Provider>
    </FirebaseErrorBoundary>
  );
}

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error("useFirebase must be used inside FirebaseProvider");
  }
  return ctx;
}
