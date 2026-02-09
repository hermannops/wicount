import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/**
 * Cette mutation est appelée par le composant SyncUser côté frontend.
 * Elle permet de créer ou de mettre à jour l'utilisateur dans la base Convex
 * après une connexion réussie via Clerk.
 */
export const store = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    
    if (!identity) {
      // Si on arrive ici, c'est que la liaison Clerk <-> Convex dans auth.config.js
      // n'est pas encore parfaite.
      console.error("DEBUG: Aucun jeton d'identité trouvé. Vérifiez auth.config.js");
      return null;
    }

    // On cherche si l'utilisateur existe déjà via son token unique
    const user = await ctx.db
      .query("users")
      .withIndex("by_token", (q) => q.eq("tokenIdentifier", identity.tokenIdentifier))
      .unique();

    if (user !== null) {
      // Si l'utilisateur existe, on met éventuellement à jour ses infos (nom, image)
      await ctx.db.patch(user._id, {
        name: identity.name ?? user.name,
        imageUrl: identity.pictureUrl ?? user.imageUrl,
      });
      return user._id;
    }

    // Sinon, on crée un nouvel utilisateur
    return await ctx.db.insert("users", {
      name: identity.name ?? "Utilisateur",
      email: identity.email ?? "non-renseigné",
      imageUrl: identity.pictureUrl,
      tokenIdentifier: identity.tokenIdentifier,
      currency: "EUR",
      isAdmin: false,
    });
  },
});

/**
 * Query pour récupérer les infos de l'utilisateur actuel
 */
export const me = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    return await ctx.db
      .query("users")
      .withIndex("by_token", (q) => q.eq("tokenIdentifier", identity.tokenIdentifier))
      .unique();
  },
});