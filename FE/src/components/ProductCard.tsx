import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Product } from "@/lib/api";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const productId = product._id || product.id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link to={`/product/${productId}`} className="group block">
        <div className="relative overflow-hidden bg-secondary aspect-[3/4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover product-card-hover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="absolute top-3 left-3 font-body text-[10px] tracking-[0.15em] uppercase bg-foreground text-background px-2 py-1">
              Sale
            </span>
          )}
        </div>
        <div className="mt-3 space-y-1">
          <h3 className="font-body text-sm text-foreground">{product.name}</h3>
          <div className="flex items-center gap-2">
            <span className="font-body text-sm text-foreground">${product.price}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="font-body text-sm text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
