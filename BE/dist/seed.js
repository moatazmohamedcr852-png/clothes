"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Seed script for the clothes-shop database.
 * Inserts 12 clothing products with real placeholder images.
 *
 * Run:  npx ts-node src/seed.ts
 */
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const DB_URL = process.env.DB_URL || "mongodb://127.0.0.1:27017/clothes-shop";
// Inline schema — avoids import issues with compiled code
const productSchema = new mongoose_1.default.Schema({
    price: { type: mongoose_1.default.Schema.Types.Double, required: true },
    originalPrice: { type: mongoose_1.default.Schema.Types.Double, default: null },
    stock: { type: Number, default: 50 },
    image: { type: String, required: true },
    description: { type: String },
    category: { type: String, required: true },
    gender: { type: String, required: true, default: "men" },
    type: { type: String, required: true },
    name: { type: String, required: true },
});
const Product = mongoose_1.default.model("Product", productSchema);
const products = [
    // ── Tops ──────────────────────────────────────────
    {
        name: "Classic White T-Shirt",
        price: 35,
        originalPrice: 35,
        stock: 120,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop",
        category: "tops",
        type: "casual",
        description: "Essential crew-neck tee in premium organic cotton. Relaxed fit for everyday comfort.",
    },
    {
        name: "Oversized Graphic Hoodie",
        price: 89,
        originalPrice: 89,
        stock: 65,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop",
        category: "tops",
        type: "streetwear",
        description: "Bold oversized hoodie with minimal graphic detail. Heavyweight French terry cotton.",
    },
    // ── Shirts ────────────────────────────────────────
    {
        name: "Linen Camp Shirt",
        price: 75,
        originalPrice: 95,
        stock: 40,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
        category: "shirts",
        type: "casual",
        description: "Relaxed camp-collar shirt in garment-dyed linen. A warm-weather essential with vintage wash.",
    },
    {
        name: "Oxford Button-Down",
        price: 95,
        originalPrice: 95,
        stock: 55,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop",
        category: "shirts",
        type: "classic",
        description: "Timeless Oxford cloth button-down with a slightly slim fit. Perfect for office or weekend.",
    },
    // ── Bottoms ───────────────────────────────────────
    {
        name: "Slim Fit Chinos",
        price: 110,
        originalPrice: 110,
        stock: 70,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop",
        category: "bottoms",
        type: "classic",
        description: "Tailored slim-fit chinos in stretch cotton twill. Clean silhouette with flat front.",
    },
    {
        name: "Wide Leg Trousers",
        price: 145,
        originalPrice: 145,
        stock: 35,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop",
        category: "bottoms",
        type: "modern",
        description: "High-waisted wide-leg trousers in structured wool blend. Editorial silhouette.",
    },
    // ── Outerwear ─────────────────────────────────────
    {
        name: "Tailored Wool Coat",
        price: 395,
        originalPrice: 395,
        stock: 20,
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&h=800&fit=crop",
        category: "outerwear",
        type: "formal",
        description: "Double-breasted coat in Italian wool. Clean lines with a slightly oversized fit.",
    },
    {
        name: "Leather Biker Jacket",
        price: 450,
        originalPrice: 550,
        stock: 15,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop",
        category: "outerwear",
        type: "streetwear",
        description: "Genuine leather biker jacket with quilted lining. Matte black with silver hardware.",
    },
    // ── Knitwear ──────────────────────────────────────
    {
        name: "Ribbed Knit Sweater",
        price: 128,
        originalPrice: 128,
        stock: 45,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop",
        category: "knitwear",
        type: "casual",
        description: "Luxuriously soft ribbed knit sweater in premium cotton blend. Relaxed silhouette.",
    },
    {
        name: "Merino Wool Cardigan",
        price: 185,
        originalPrice: 245,
        stock: 30,
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cda3a2d?w=600&h=800&fit=crop",
        category: "knitwear",
        type: "classic",
        description: "Cozy open-front cardigan in Australian merino wool. Colorblock pattern with a modern edge.",
    },
    // ── Accessories ───────────────────────────────────
    {
        name: "Woven Textile Scarf",
        price: 65,
        originalPrice: 65,
        stock: 80,
        image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&h=800&fit=crop",
        category: "accessories",
        type: "bohemian",
        description: "Beautifully woven scarf in a neutral palette. Lightweight yet warm.",
    },
    {
        name: "Leather Belt",
        price: 85,
        originalPrice: 85,
        stock: 100,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop",
        category: "accessories",
        type: "classic",
        description: "Refined vegetable-tanned leather belt with brushed silver buckle.",
    },
    // ── Basics ────────────────────────────────────────
    {
        name: "Essential Tank Top",
        price: 28,
        originalPrice: 28,
        stock: 150,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&h=800&fit=crop",
        category: "basics",
        type: "casual",
        description: "Everyday tank top in breathable cotton. Minimal cut for layering.",
    },
    {
        name: "Relaxed Joggers",
        price: 78,
        originalPrice: 78,
        stock: 90,
        image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&h=800&fit=crop",
        category: "basics",
        type: "sport",
        description: "Soft French terry joggers with tapered leg. Perfect for lounge or gym.",
    },
];
async function seed() {
    try {
        await mongoose_1.default.connect(DB_URL);
        console.log("✅ Connected to MongoDB");
        // Clear existing products
        const deleted = await Product.deleteMany({});
        console.log(`🗑  Cleared ${deleted.deletedCount} existing products`);
        // Insert new products - mix men and women
        const productsWithGender = products.map((p, i) => ({
            ...p,
            gender: i % 2 === 0 ? "men" : "women"
        }));
        const inserted = await Product.insertMany(productsWithGender);
        console.log(`🌱 Seeded ${inserted.length} clothing products:`);
        inserted.forEach((p) => console.log(`   • ${p.name} — $${p.price} [${p.category}]`));
        await mongoose_1.default.disconnect();
        console.log("\n✅ Done! Database seeded successfully.");
        process.exit(0);
    }
    catch (err) {
        console.error("❌ Seed failed:", err);
        process.exit(1);
    }
}
seed();
//# sourceMappingURL=seed.js.map