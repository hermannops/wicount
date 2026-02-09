"use client";

import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useEffect } from "react";

export default function SyncUser() {
  const { isLoaded, isSignedIn, user } = useUser();
  
  // Cette mutation correspond à la fonction 'store' dans ton fichier convex/users.js
  const storeUser = useMutation(api.users.store);

  useEffect(() => {
    // Si Clerk a fini de charger ET que l'utilisateur est connecté
    if (isLoaded && isSignedIn && user) {
      const sync = async () => {
        try {
          console.log("🔄 Synchronisation de l'utilisateur avec Convex...");
          await storeUser();
          console.log("✅ Utilisateur synchronisé !");
        } catch (error) {
          console.error("❌ Erreur lors de la synchronisation :", error);
        }
      };

      sync();
    }
  }, [isLoaded, isSignedIn, user, storeUser]);

  return null; // Ce composant ne doit rien afficher visuellement
}