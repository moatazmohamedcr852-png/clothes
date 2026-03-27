import { useState, FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { createTransaction, type TransactionPayload } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

interface CheckoutFormProps {
    onSuccess: () => void;
    onBack: () => void;
}

export function CheckoutForm({ onSuccess, onBack }: CheckoutFormProps) {
    const { items, totalPrice, clearCart } = useCart();
    const { toast } = useToast();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phoneNumber: "",
        city: "",
        address: "",
        paymentMethod: "cash" as "cash" | "visa",
    });

    const mutation = useMutation({
        mutationFn: (payload: TransactionPayload) => createTransaction(payload),
        onSuccess: () => {
            toast({
                title: "Order placed!",
                description: "Thank you for your purchase. You'll receive a confirmation email shortly.",
            });
            clearCart();
            onSuccess();
        },
        onError: (err: Error) => {
            toast({
                title: "Order failed",
                description: err.message || "Something went wrong. Please try again.",
                variant: "destructive",
            });
        },
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        // Build products map: { "<productId>_0": { quantity } }
        const products: Record<string, { quantity: number }> = {};
        items.forEach((item, i) => {
            const pid = item.product._id || item.product.id;
            products[`${pid}_${i}`] = { quantity: item.quantity };
        });

        mutation.mutate({
            ...form,
            totalPrice,
            products,
        });
    };

    const inputClass =
        "w-full border border-border bg-background text-foreground font-body text-sm px-3 py-2.5 focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground";

    return (
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-y-auto">
            <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1 font-body text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wide mb-4"
            >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to bag
            </button>

            <div className="space-y-4 flex-1">
                <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                    minLength={3}
                    className={inputClass}
                />
                <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    required
                    className={inputClass}
                />
                <input
                    name="phoneNumber"
                    value={form.phoneNumber}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    required
                    minLength={11}
                    className={inputClass}
                />
                <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    required
                    minLength={2}
                    className={inputClass}
                />
                <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Full Address"
                    required
                    minLength={10}
                    className={inputClass}
                />
                <div>
                    <label className="font-body text-xs tracking-[0.15em] uppercase text-foreground block mb-2">
                        Payment Method
                    </label>
                    <div className="flex gap-3">
                        {(["cash", "visa"] as const).map((method) => (
                            <button
                                key={method}
                                type="button"
                                onClick={() => setForm((prev) => ({ ...prev, paymentMethod: method }))}
                                className={`flex-1 font-body text-xs tracking-[0.15em] uppercase py-2.5 border transition-colors ${form.paymentMethod === method
                                        ? "border-foreground bg-foreground text-background"
                                        : "border-border text-foreground hover:border-foreground"
                                    }`}
                            >
                                {method === "visa" ? "Visa" : "Cash"}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="border-t border-border pt-4 mt-4 space-y-4">
                <div className="flex justify-between font-body text-sm">
                    <span className="text-muted-foreground">Total</span>
                    <span className="text-foreground font-medium">${totalPrice}</span>
                </div>
                <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full bg-foreground text-background font-body text-xs tracking-[0.15em] uppercase py-3.5 hover:bg-foreground/90 transition-colors disabled:opacity-50"
                >
                    {mutation.isPending ? "Placing Order…" : "Place Order"}
                </button>
            </div>
        </form>
    );
}
