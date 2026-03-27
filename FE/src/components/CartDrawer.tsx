import { X, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { CheckoutForm } from "./CheckoutForm";

export function CartDrawer() {
  const { items, removeItem, updateQuantity, totalPrice, isCartOpen, setIsCartOpen } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  const getProductId = (p: { _id: string; id: string }) => p._id || p.id;

  return (
    <Sheet open={isCartOpen} onOpenChange={(open) => { setIsCartOpen(open); if (!open) setShowCheckout(false); }}>
      <SheetContent className="w-full sm:max-w-md bg-background flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-display text-lg tracking-wide">
            {showCheckout ? "Checkout" : "Your Bag"}
          </SheetTitle>
        </SheetHeader>

        {showCheckout ? (
          <CheckoutForm
            onSuccess={() => {
              setShowCheckout(false);
              setIsCartOpen(false);
            }}
            onBack={() => setShowCheckout(false)}
          />
        ) : items.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="font-body text-sm text-muted-foreground">Your bag is empty.</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-6">
              {items.map((item) => {
                const pid = getProductId(item.product);
                return (
                  <div key={pid} className="flex gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-24 object-cover bg-secondary"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-body text-sm text-foreground">{item.product.name}</h4>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(pid, item.quantity - 1)}
                            className="text-muted-foreground hover:text-foreground"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="font-body text-xs w-5 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(pid, item.quantity + 1)}
                            className="text-muted-foreground hover:text-foreground"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-body text-sm text-foreground">
                          ${item.product.price * item.quantity}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(pid)}
                      className="text-muted-foreground hover:text-foreground self-start"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-border pt-4 space-y-4">
              <div className="flex justify-between font-body text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">${totalPrice}</span>
              </div>
              <button
                onClick={() => setShowCheckout(true)}
                className="w-full bg-foreground text-background font-body text-xs tracking-[0.15em] uppercase py-3.5 hover:bg-foreground/90 transition-colors"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
