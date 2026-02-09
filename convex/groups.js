import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const create = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Non authentifié");

    // On récupère l'ID de l'utilisateur actuel dans notre table
    const user = await ctx.db
      .query("users")
      .withIndex("by_token", (q) => q.eq("tokenIdentifier", identity.tokenIdentifier))
      .unique();

    if (!user) throw new Error("Utilisateur non trouvé");

    // Création du groupe
    const groupId = await ctx.db.insert("groups", {
      name: args.name,
      description: args.description,
      adminId: user._id,
      currency: user.currency || "EUR",
    });

    return groupId;
  },
});