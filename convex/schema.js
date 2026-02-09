import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    tokenIdentifier: v.string(),
    email: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    isAdmin: v.boolean(),
    currency: v.string(), // On la rend obligatoire avec une valeur par défaut
  }).index("by_token", ["tokenIdentifier"]),

  groups: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    adminId: v.id("users"),
    participants: v.array(v.id("users")),
    currency: v.string(),   // "EUR", "USD", "CHF" etc.
  }),

  expenses: defineTable({
    groupId: v.id("groups"),
    description: v.string(),
    amount: v.number(),
    paidBy: v.id("users"),
    splitBetween: v.array(v.id("users")),
    date: v.string(),
  }).index("by_group", ["groupId"]),
});