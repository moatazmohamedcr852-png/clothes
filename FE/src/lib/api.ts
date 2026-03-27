const API_BASE = "/api";

// ─── Product Types ───────────────────────────────────────────────
export interface Product {
    _id: string;
    id: string;
    price: number;
    originalPrice?: number | null;
    stock: number;
    image: string;
    category: string;
    type: string;
    gender: string;
    description: string;
    name: string;
}

// ─── Auth Types ──────────────────────────────────────────────────
export interface User {
    _id: string;
    name: string;
    email: string;
    phone: string;
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface RegisterPayload {
    name: string;
    phone: string;
    email: string;
    password: string;
}

export interface AuthResponse {
    message: string;
    success: boolean;
    data: User;
    token?: string;
}

// ─── Transaction Types ──────────────────────────────────────────
export interface TransactionPayload {
    name: string;
    email: string;
    phoneNumber: string;
    city: string;
    address: string;
    paymentMethod: "cash" | "visa";
    totalPrice: number;
    products: Record<string, { quantity: number; size?: string }>;
}

// ─── API Helpers ─────────────────────────────────────────────────

async function request<T>(url: string, options?: RequestInit): Promise<T> {
    const { headers, ...rest } = options || {};
    
    const isFormData = rest.body instanceof FormData;
    const finalHeaders: Record<string, string> = { ...(headers as any) };
    
    if (!isFormData && !finalHeaders["Content-Type"]) {
        finalHeaders["Content-Type"] = "application/json";
    }

    const res = await fetch(`${API_BASE}${url}`, {
        ...rest,
        headers: finalHeaders,
    });
    if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message || `Request failed: ${res.status}`);
    }
    return res.json();
}

// Products
export async function fetchProducts(): Promise<Product[]> {
    const res = await request<{ data: Product[] }>("/product/get-all-products");
    return res.data;
}

// Auth
export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
    return request<AuthResponse>("/user/login", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function registerUser(payload: RegisterPayload): Promise<AuthResponse> {
    return request<AuthResponse>("/user/register", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

// Transactions
export async function createTransaction(payload: TransactionPayload) {
    return request<{ success: boolean; message: string }>("/transaction/add", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

// ─── Admin Types ─────────────────────────────────────────────────
export interface AdminAuthResponse {
    success: boolean;
    message: string;
    token: string;
    data: { name: string; email: string };
}

export interface Order {
    _id: string;
    name: string;
    email: string;
    phone: string;
    city: string;
    address: string;
    products: { name: string; quantity: number }[];
    totalPrice: number;
    status: boolean;
    paymentMethod: string;
    createdAt: string;
}

export interface Offer {
    _id: string;
    title: string;
    category: string;
    discountType: "percentage" | "fixed";
    discountValue: number;
    startDate: string;
    expiryDate: string;
    isActive: boolean;
}

export interface DashboardStats {
    totalProducts: number;
    totalOrders: number;
}

export interface CreateOfferPayload {
    title: string;
    category: string;
    discountType: "percentage" | "fixed";
    discountValue: number;
    startDate: string;
    expiryDate: string;
}

// ─── Admin API Helpers ───────────────────────────────────────────

function adminHeaders(token: string) {
    return { Authorization: `Bearer ${token}` };
}

export async function adminLogin(payload: LoginPayload): Promise<AdminAuthResponse> {
    return request<AdminAuthResponse>("/admin/login", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function adminGetStats(token: string): Promise<DashboardStats> {
    const res = await request<{ data: DashboardStats }>("/admin/stats", {
        headers: adminHeaders(token),
    });
    return res.data;
}

export async function adminGetOrders(token: string): Promise<Order[]> {
    const res = await request<{ data: Order[] }>("/admin/orders", {
        headers: adminHeaders(token),
    });
    return res.data;
}

export async function adminUpdateOrderStatus(token: string, orderId: string, status: boolean) {
    return request<{ success: boolean }>(`/admin/order/${orderId}/status`, {
        method: "PUT",
        headers: adminHeaders(token),
        body: JSON.stringify({ status }),
    });
}

export async function adminCreateProduct(
    token: string,
    data: FormData
) {
    return request<{ success: boolean; data: Product }>(`/admin/product`, {
        method: "POST",
        headers: adminHeaders(token),
        body: data,
    });
}

export async function adminUpdateProduct(
    token: string,
    productId: string,
    data: { name?: string; price?: number; stock?: number; gender?: string }
) {
    return request<{ success: boolean; data: Product }>(`/admin/product/${productId}`, {
        method: "PUT",
        headers: adminHeaders(token),
        body: JSON.stringify(data),
    });
}

export async function adminDeleteProduct(token: string, productId: string) {
    return request<{ success: boolean }>(`/admin/product/${productId}`, {
        method: "DELETE",
        headers: adminHeaders(token),
    });
}

export async function adminGetOffers(token: string): Promise<Offer[]> {
    const res = await request<{ data: Offer[] }>("/admin/offers", {
        headers: adminHeaders(token),
    });
    return res.data;
}

export async function adminCreateOffer(token: string, payload: CreateOfferPayload) {
    return request<{ success: boolean; data: Offer }>("/admin/offer", {
        method: "POST",
        headers: adminHeaders(token),
        body: JSON.stringify(payload),
    });
}

export async function adminDeleteOffer(token: string, offerId: string) {
    return request<{ success: boolean }>(`/admin/offer/${offerId}`, {
        method: "DELETE",
        headers: adminHeaders(token),
    });
}
