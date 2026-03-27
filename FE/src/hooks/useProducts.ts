import { useQuery } from "@tanstack/react-query";
import { fetchProducts, type Product } from "@/lib/api";

export function useProducts() {
    return useQuery<Product[]>({
        queryKey: ["products"],
        queryFn: fetchProducts,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
}

export function useProduct(id: string | undefined) {
    const { data: products, ...rest } = useProducts();
    const product = products?.find((p) => p._id === id || p.id === id);
    return { product, ...rest };
}
