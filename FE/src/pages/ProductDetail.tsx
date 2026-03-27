import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useProduct } from "@/hooks/useProducts";
import { useCart } from "@/context/CartContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";

export default function ProductDetail() {
  const { id } = useParams();
  const { product, isLoading, error } = useProduct(id);
  const { addItem } = useCart();

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <SiteHeader />
        <div className="flex-1 flex items-center justify-center">
          <p className="font-body text-sm text-muted-foreground animate-pulse">
            Loading product…
          </p>
        </div>
        <SiteFooter />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <SiteHeader />
        <div className="flex-1 flex items-center justify-center">
          <p className="font-body text-sm text-muted-foreground">Product not found.</p>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const handleAddToBag = () => {
    addItem(product);
  };

  const isSale = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <CartDrawer />

      <main className="flex-1">
        <div className="container py-6">
          <Link to="/" className="inline-flex items-center gap-1.5 font-body text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wide mb-6">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Image */}
            <motion.div
              className="bg-secondary aspect-[3/4] overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Details */}
            <motion.div
              className="lg:sticky lg:top-24 lg:self-start space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="font-body text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
                {product.category}
              </span>
              <h1 className="font-display text-3xl md:text-4xl text-foreground">{product.name}</h1>
              <div className="flex items-center gap-3">
                <span className="font-body text-lg text-foreground">${product.price}</span>
                {isSale && (
                  <span className="font-body text-lg text-muted-foreground line-through">${product.originalPrice}</span>
                )}
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-md">
                {product.description}
              </p>

              {product.stock !== undefined && product.stock <= 5 && product.stock > 0 && (
                <p className="font-body text-xs text-orange-500">
                  Only {product.stock} left in stock
                </p>
              )}

              {product.stock === 0 ? (
                <button
                  disabled
                  className="w-full bg-muted text-muted-foreground font-body text-xs tracking-[0.15em] uppercase py-4 cursor-not-allowed"
                >
                  Out of Stock
                </button>
              ) : (
                <button
                  onClick={handleAddToBag}
                  className="w-full bg-foreground text-background font-body text-xs tracking-[0.15em] uppercase py-4 hover:bg-foreground/90 transition-colors"
                >
                  Add to Bag
                </button>
              )}

              <p className="font-body text-[11px] text-muted-foreground">
                Free shipping on orders over $200. Easy 30-day returns.
              </p>
            </motion.div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
