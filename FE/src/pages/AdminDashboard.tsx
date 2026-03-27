import { useState, useEffect, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
    adminLogin,
    adminGetStats,
    adminGetOrders,
    adminUpdateOrderStatus,
    adminDeleteProduct,
    adminUpdateProduct,
    adminCreateProduct,
    adminGetOffers,
    adminCreateOffer,
    adminDeleteOffer,
    fetchProducts,
    type Product,
    type Order,
    type Offer,
    type DashboardStats,
} from "@/lib/api";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Tag,
    LogOut,
    Trash2,
    Edit,
    Check,
    X,
    Clock,
    Search,
} from "lucide-react";

type Tab = "overview" | "products" | "orders" | "offers";

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [token, setToken] = useState<string | null>(() => localStorage.getItem("admin_token"));
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [loginForm, setLoginForm] = useState({ email: "", password: "" });
    const [loginError, setLoginError] = useState("");

    const [activeTab, setActiveTab] = useState<Tab>("overview");
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [offers, setOffers] = useState<Offer[]>([]);
    const [loading, setLoading] = useState(false);
    const [productSearch, setProductSearch] = useState("");
    const [orderSearch, setOrderSearch] = useState("");

    // Edit product state
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editForm, setEditForm] = useState({ name: "", price: 0, stock: 0, gender: "men" });

    // Create product state
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [createForm, setCreateForm] = useState({
        name: "",
        price: 0,
        stock: 0,
        gender: "men",
        category: "tops",
        type: "t-shirt",
        description: "",
        image: null as File | null
    });

    // Create offer form
    const [offerForm, setOfferForm] = useState({
        title: "",
        category: "",
        discountType: "percentage" as "percentage" | "fixed",
        discountValue: 0,
        startDate: "",
        expiryDate: "",
    });

    const handleLogin = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoggingIn(true);
        setLoginError("");
        try {
            const res = await adminLogin(loginForm);
            setToken(res.token);
            localStorage.setItem("admin_token", res.token);
        } catch (err: any) {
            setLoginError(err.message || "Login failed");
        } finally {
            setIsLoggingIn(false);
        }
    };

    const handleLogout = () => {
        setToken(null);
        localStorage.removeItem("admin_token");
    };

    // Fetch data based on active tab
    useEffect(() => {
        if (!token) return;
        setLoading(true);
        const load = async () => {
            try {
                if (activeTab === "overview") {
                    const [s, p, o] = await Promise.all([
                        adminGetStats(token),
                        fetchProducts(),
                        adminGetOrders(token),
                    ]);
                    setStats(s);
                    setProducts(p);
                    setOrders(o);
                } else if (activeTab === "products") {
                    setProducts(await fetchProducts());
                } else if (activeTab === "orders") {
                    setOrders(await adminGetOrders(token));
                } else if (activeTab === "offers") {
                    setOffers(await adminGetOffers(token));
                }
            } catch (err: any) {
                if (err.message?.includes("401") || err.message?.includes("token")) {
                    setToken(null);
                    localStorage.removeItem("admin_token");
                }
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [token, activeTab]);

    // ── LOGIN SCREEN ──
    if (!token) {
        return (
            <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
                <div className="w-full max-w-sm">
                    <h1 className="text-2xl font-bold text-white text-center mb-1 tracking-wider">
                        ATELIER
                    </h1>
                    <p className="text-zinc-500 text-center text-sm mb-8">Admin Dashboard</p>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <input
                            type="email"
                            placeholder="Admin Email"
                            value={loginForm.email}
                            onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
                            required
                            className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-zinc-600 placeholder:text-zinc-600"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={loginForm.password}
                            onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                            required
                            className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-zinc-600 placeholder:text-zinc-600"
                        />
                        {loginError && (
                            <p className="text-red-400 text-xs">{loginError}</p>
                        )}
                        <button
                            type="submit"
                            disabled={isLoggingIn}
                            className="w-full bg-white text-zinc-950 font-medium text-sm py-3 rounded-lg hover:bg-zinc-200 transition-colors disabled:opacity-50"
                        >
                            {isLoggingIn ? "Signing In…" : "Sign In"}
                        </button>
                    </form>
                    <button
                        onClick={() => navigate("/")}
                        className="mt-6 w-full text-zinc-600 text-xs hover:text-zinc-400 transition-colors"
                    >
                        ← Back to store
                    </button>
                </div>
            </div>
        );
    }

    // ── DASHBOARD ──
    const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
        { id: "overview", label: "Overview", icon: LayoutDashboard },
        { id: "products", label: "Products", icon: Package },
        { id: "orders", label: "Orders", icon: ShoppingCart },
        { id: "offers", label: "Offers", icon: Tag },
    ];

    const handleDeleteProduct = async (id: string) => {
        if (!confirm("Delete this product?")) return;
        try {
            await adminDeleteProduct(token, id);
            setProducts((p) => p.filter((x) => (x._id || x.id) !== id));
        } catch (err: any) {
            if (err.message?.includes("401") || err.message?.includes("token")) handleLogout();
            else alert(err.message || "Failed to delete product");
        }
    };

    const handleStartEdit = (p: Product) => {
        setEditingId(p._id || p.id);
        setEditForm({ name: p.name, price: p.price, stock: p.stock, gender: p.gender || "unisex" });
    };

    const handleSaveEdit = async () => {
        if (!editingId) return;
        try {
            const res = await adminUpdateProduct(token, editingId, editForm);
            setProducts((prev) =>
                prev.map((p) =>
                    (p._id || p.id) === editingId ? { ...p, ...(res.data || editForm) } : p
                )
            );
            setEditingId(null);
        } catch (err: any) {
            if (err.message?.includes("401") || err.message?.includes("token")) handleLogout();
            else alert(err.message || "Failed to update product");
        }
    };

    const handleCreateProduct = async (e: FormEvent) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("name", createForm.name);
            formData.append("price", createForm.price.toString());
            formData.append("stock", createForm.stock.toString());
            formData.append("gender", createForm.gender);
            formData.append("category", createForm.category);
            formData.append("type", createForm.type);
            formData.append("description", createForm.description || "");
            
            if (createForm.image) {
                formData.append("image", createForm.image);
            }

            const res = await adminCreateProduct(token!, formData);
            if (res.data) {
                setProducts([res.data, ...products]);
                setIsCreateModalOpen(false);
                setCreateForm({ name: "", price: 0, stock: 0, gender: "men", category: "tops", type: "t-shirt", description: "", image: null });
            }
        } catch (err: any) {
            if (err.message?.includes("401") || err.message?.includes("token")) handleLogout();
            else alert(err.message || "Failed to create product");
        }
    };

    const handleToggleOrderStatus = async (orderId: string, currentStatus: boolean) => {
        try {
            await adminUpdateOrderStatus(token, orderId, !currentStatus);
            setOrders((prev) =>
                prev.map((o) => (o._id === orderId ? { ...o, status: !currentStatus } : o))
            );
        } catch (err: any) {
            if (err.message?.includes("401") || err.message?.includes("token")) handleLogout();
            else alert(err.message || "Failed to update order status");
        }
    };

    const handleCreateOffer = async (e: FormEvent) => {
        e.preventDefault();
        try {
            const res = await adminCreateOffer(token, {
                ...offerForm,
                discountValue: Number(offerForm.discountValue),
            });
            if (res.data) {
                setOffers((prev) => [res.data, ...prev]);
                setOfferForm({ title: "", category: "", discountType: "percentage", discountValue: 0, startDate: "", expiryDate: "" });
            }
        } catch (err: any) {
            if (err.message?.includes("401") || err.message?.includes("token")) handleLogout();
            else alert(err.message || "Failed to create offer");
        }
    };

    const handleDeleteOffer = async (id: string) => {
        if (!confirm("Delete this offer?")) return;
        try {
            await adminDeleteOffer(token, id);
            setOffers((p) => p.filter((x) => x._id !== id));
        } catch (err: any) {
            if (err.message?.includes("401") || err.message?.includes("token")) handleLogout();
            else alert(err.message || "Failed to delete offer");
        }
    };

    const recentOrders = orders.slice(0, 5);

    return (
        <div className="min-h-screen bg-zinc-950 flex">
            {/* Sidebar */}
            <aside className="w-60 bg-zinc-900/50 border-r border-zinc-800 flex flex-col">
                <div className="p-5 border-b border-zinc-800">
                    <h1 className="text-lg font-bold text-white tracking-wider">ATELIER</h1>
                    <p className="text-zinc-500 text-xs mt-0.5">Admin Panel</p>
                </div>
                <nav className="flex-1 p-3 space-y-1">
                    {tabs.map((t) => {
                        const Icon = t.icon;
                        return (
                            <button
                                key={t.id}
                                onClick={() => setActiveTab(t.id)}
                                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${activeTab === t.id
                                        ? "bg-white text-zinc-950 font-medium"
                                        : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                                    }`}
                            >
                                <Icon className="h-4 w-4" />
                                {t.label}
                            </button>
                        );
                    })}
                </nav>
                <div className="p-3 border-t border-zinc-800">
                    <button
                        onClick={() => navigate("/")}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors mb-1"
                    >
                        ← Store
                    </button>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:text-red-300 hover:bg-zinc-800 transition-colors"
                    >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <div className="p-6 lg:p-8 max-w-6xl">

                    {loading && (
                        <div className="text-zinc-500 text-sm animate-pulse mb-6">Loading…</div>
                    )}

                    {/* ─── OVERVIEW ─── */}
                    {activeTab === "overview" && !loading && (
                        <div className="space-y-8">
                            <h2 className="text-xl font-semibold text-white">Dashboard Overview</h2>

                            {/* Stat Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                                    <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Products</p>
                                    <p className="text-3xl font-bold text-white">{stats?.totalProducts ?? "—"}</p>
                                </div>
                                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                                    <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Orders</p>
                                    <p className="text-3xl font-bold text-white">{stats?.totalOrders ?? "—"}</p>
                                </div>
                                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                                    <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Revenue</p>
                                    <p className="text-3xl font-bold text-white">
                                        ${orders.reduce((sum, o) => sum + o.totalPrice, 0).toFixed(0)}
                                    </p>
                                </div>
                            </div>

                            {/* Recent Orders Preview */}
                            <div>
                                <h3 className="text-sm font-medium text-zinc-400 mb-3 uppercase tracking-wider">Recent Orders</h3>
                                {recentOrders.length === 0 ? (
                                    <p className="text-zinc-600 text-sm">No orders yet.</p>
                                ) : (
                                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                                        <table className="w-full text-sm">
                                            <thead>
                                                <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase">
                                                    <th className="text-left p-3">Customer</th>
                                                    <th className="text-left p-3">Total</th>
                                                    <th className="text-left p-3">Status</th>
                                                    <th className="text-left p-3">Date</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {recentOrders.map((o) => (
                                                    <tr key={o._id} className="border-b border-zinc-800/50 text-zinc-300">
                                                        <td className="p-3">{o.name}</td>
                                                        <td className="p-3">${o.totalPrice}</td>
                                                        <td className="p-3">
                                                            <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${o.status ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                                                                }`}>
                                                                {o.status ? <Check className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                                                                {o.status ? "Completed" : "Pending"}
                                                            </span>
                                                        </td>
                                                        <td className="p-3 text-zinc-500">{new Date(o.createdAt).toLocaleDateString()}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* ─── PRODUCTS ─── */}
                    {activeTab === "products" && !loading && (
                        <div className="space-y-6">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <h2 className="text-xl font-semibold text-white">Products</h2>
                                <div className="flex items-center gap-4 w-full sm:w-auto">
                                    <div className="relative w-full sm:w-64">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                                        <input
                                            type="text"
                                            placeholder="Search products..."
                                            value={productSearch}
                                            onChange={(e) => setProductSearch(e.target.value)}
                                            className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm pl-9 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-zinc-500 placeholder:text-zinc-600"
                                        />
                                    </div>
                                    <button 
                                        onClick={() => setIsCreateModalOpen(true)}
                                        className="bg-white text-zinc-950 font-medium text-sm px-4 py-2.5 rounded-lg hover:bg-zinc-200 transition-colors whitespace-nowrap"
                                    >
                                        + Add Product
                                    </button>
                                </div>
                            </div>
                            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase">
                                            <th className="text-left p-3">Product</th>
                                            <th className="text-left p-3">Category</th>
                                            <th className="text-left p-3">Gender</th>
                                            <th className="text-left p-3">Price</th>
                                            <th className="text-left p-3">Stock</th>
                                            <th className="text-right p-3">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.filter(p => p.name.toLowerCase().includes(productSearch.toLowerCase()) || p.category.toLowerCase().includes(productSearch.toLowerCase())).map((p) => {
                                            const pid = p._id || p.id;
                                            const isEditing = editingId === pid;
                                            return (
                                                <tr key={pid} className="border-b border-zinc-800/50 text-zinc-300">
                                                    <td className="p-3">
                                                        <div className="flex items-center gap-3">
                                                            <img src={p.image} alt="" className="w-10 h-10 object-cover rounded bg-zinc-800" />
                                                            {isEditing ? (
                                                                <input
                                                                    value={editForm.name}
                                                                    onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                                                                    className="bg-zinc-800 border border-zinc-700 text-white text-sm px-2 py-1 rounded w-40"
                                                                />
                                                            ) : (
                                                                <span>{p.name}</span>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="p-3 capitalize">{p.category}</td>
                                                    <td className="p-3 capitalize">
                                                        {isEditing ? (
                                                            <select
                                                                value={editForm.gender}
                                                                onChange={(e) => setEditForm((f) => ({ ...f, gender: e.target.value }))}
                                                                className="bg-zinc-800 border border-zinc-700 text-white text-sm px-2 py-1 rounded w-24"
                                                            >
                                                                <option value="men">Men</option>
                                                                <option value="women">Women</option>
                                                                <option value="unisex">Unisex</option>
                                                            </select>
                                                        ) : (
                                                            p.gender || "Unisex"
                                                        )}
                                                    </td>
                                                    <td className="p-3">
                                                        {isEditing ? (
                                                            <input
                                                                type="number"
                                                                value={editForm.price}
                                                                onChange={(e) => setEditForm((f) => ({ ...f, price: Number(e.target.value) }))}
                                                                className="bg-zinc-800 border border-zinc-700 text-white text-sm px-2 py-1 rounded w-20"
                                                            />
                                                        ) : (
                                                            `$${p.price}`
                                                        )}
                                                    </td>
                                                    <td className="p-3">
                                                        {isEditing ? (
                                                            <input
                                                                type="number"
                                                                value={editForm.stock}
                                                                onChange={(e) => setEditForm((f) => ({ ...f, stock: Number(e.target.value) }))}
                                                                className="bg-zinc-800 border border-zinc-700 text-white text-sm px-2 py-1 rounded w-20"
                                                            />
                                                        ) : (
                                                            p.stock
                                                        )}
                                                    </td>
                                                    <td className="p-3 text-right">
                                                        {isEditing ? (
                                                            <div className="flex items-center justify-end gap-2">
                                                                <button onClick={handleSaveEdit} className="text-emerald-400 hover:text-emerald-300">
                                                                    <Check className="h-4 w-4" />
                                                                </button>
                                                                <button onClick={() => setEditingId(null)} className="text-zinc-500 hover:text-zinc-300">
                                                                    <X className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        ) : (
                                                            <div className="flex items-center justify-end gap-2">
                                                                <button onClick={() => handleStartEdit(p)} className="text-zinc-500 hover:text-white">
                                                                    <Edit className="h-4 w-4" />
                                                                </button>
                                                                <button onClick={() => handleDeleteProduct(pid)} className="text-zinc-500 hover:text-red-400">
                                                                    <Trash2 className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            {/* Create Product Modal */}
                            {isCreateModalOpen && (
                                <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                                        <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
                                            <h3 className="text-white font-semibold">Add New Product</h3>
                                            <button onClick={() => setIsCreateModalOpen(false)} className="text-zinc-500 hover:text-white">
                                                <X className="h-5 w-5" />
                                            </button>
                                        </div>
                                        <div className="p-4 overflow-y-auto relative flex-1">
                                            <form id="createProductForm" onSubmit={handleCreateProduct} className="space-y-4">
                                                <input required placeholder="Product Name" value={createForm.name} onChange={e => setCreateForm(f => ({...f, name: e.target.value}))} className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm px-3 py-2.5 rounded" />
                                                <div className="flex gap-4">
                                                    <input required type="number" step="0.01" min="0" placeholder="Price" value={createForm.price || ""} onChange={e => setCreateForm(f => ({...f, price: Number(e.target.value)}))} className="w-1/2 bg-zinc-900 border border-zinc-800 text-white text-sm px-3 py-2.5 rounded" />
                                                    <input required type="number" min="0" placeholder="Stock" value={createForm.stock || ""} onChange={e => setCreateForm(f => ({...f, stock: Number(e.target.value)}))} className="w-1/2 bg-zinc-900 border border-zinc-800 text-white text-sm px-3 py-2.5 rounded" />
                                                </div>
                                                <div className="flex gap-4">
                                                    <select required value={createForm.gender} onChange={e => setCreateForm(f => ({...f, gender: e.target.value}))} className="w-1/2 bg-zinc-900 border border-zinc-800 text-white text-sm px-3 py-2.5 rounded">
                                                        <option value="men">Men</option>
                                                        <option value="women">Women</option>
                                                        <option value="unisex">Unisex</option>
                                                    </select>
                                                    <select required value={createForm.category} onChange={e => setCreateForm(f => ({...f, category: e.target.value}))} className="w-1/2 bg-zinc-900 border border-zinc-800 text-white text-sm px-3 py-2.5 rounded">
                                                        {["tops", "bottoms", "outerwear", "knitwear", "accessories", "basics", "shirts", "dresses"].map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                                                    </select>
                                                </div>
                                                <input required placeholder="Type (e.g. Graphic Tee, Denim)" value={createForm.type} onChange={e => setCreateForm(f => ({...f, type: e.target.value}))} className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm px-3 py-2.5 rounded" />
                                                <input required type="file" accept="image/*" onChange={e => setCreateForm(f => ({...f, image: e.target.files?.[0] || null}))} className="w-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-sm px-3 py-2.5 rounded file:mr-4 file:py-1.5 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-zinc-800 file:text-white hover:file:bg-zinc-700 transition-all cursor-pointer" />
                                                <textarea placeholder="Product Description (Optional)" value={createForm.description} onChange={e => setCreateForm(f => ({...f, description: e.target.value}))} className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm px-3 py-2.5 rounded h-20 resize-none" />
                                            </form>
                                        </div>
                                        <div className="p-4 border-t border-zinc-800 bg-zinc-950 flex justify-end gap-3 sticky bottom-0">
                                            <button onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors">Cancel</button>
                                            <button form="createProductForm" type="submit" className="bg-white text-zinc-950 font-medium text-sm px-4 py-2 rounded">Save Product</button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* ─── ORDERS ─── */}
                    {activeTab === "orders" && !loading && (
                        <div className="space-y-6">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <h2 className="text-xl font-semibold text-white">Orders</h2>
                                <div className="relative w-full sm:w-64">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                                    <input
                                        type="text"
                                        placeholder="Search orders..."
                                        value={orderSearch}
                                        onChange={(e) => setOrderSearch(e.target.value)}
                                        className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm pl-9 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-zinc-500 placeholder:text-zinc-600"
                                    />
                                </div>
                            </div>
                            {orders.filter(o => o.name.toLowerCase().includes(orderSearch.toLowerCase()) || o.email.toLowerCase().includes(orderSearch.toLowerCase()) || o.phone.includes(orderSearch)).length === 0 ? (
                                <p className="text-zinc-500 text-sm">No orders yet or none match your search.</p>
                            ) : (
                                <div className="space-y-4">
                                    {orders.filter(o => o.name.toLowerCase().includes(orderSearch.toLowerCase()) || o.email.toLowerCase().includes(orderSearch.toLowerCase()) || o.phone.includes(orderSearch)).map((o) => (
                                        <div key={o._id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <h3 className="text-white font-medium">{o.name}</h3>
                                                    <p className="text-zinc-500 text-xs mt-0.5">{o.email} • {o.phone}</p>
                                                    <p className="text-zinc-600 text-xs">{o.city}, {o.address}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-white font-semibold">${o.totalPrice}</p>
                                                    <p className="text-zinc-600 text-xs">{o.paymentMethod.toUpperCase()}</p>
                                                </div>
                                            </div>
                                            <div className="flex flex-wrap gap-2 mb-3">
                                                {o.products.map((prod, i) => (
                                                    <span key={i} className="bg-zinc-800 text-zinc-300 text-xs px-2 py-1 rounded">
                                                        {prod.name} × {prod.quantity}
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-zinc-600 text-xs">
                                                    {new Date(o.createdAt).toLocaleString()}
                                                </span>
                                                <button
                                                    onClick={() => handleToggleOrderStatus(o._id, o.status)}
                                                    className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors ${o.status
                                                            ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                                                            : "bg-amber-500/10 text-amber-400 hover:bg-amber-500/20"
                                                        }`}
                                                >
                                                    {o.status ? <Check className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                                                    {o.status ? "Completed" : "Mark Complete"}
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* ─── OFFERS ─── */}
                    {activeTab === "offers" && !loading && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-semibold text-white">Offers & Discounts</h2>

                            {/* Create Offer Form */}
                            <form onSubmit={handleCreateOffer} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
                                <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Create New Offer</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <input
                                        placeholder="Offer Title"
                                        required
                                        value={offerForm.title}
                                        onChange={(e) => setOfferForm((f) => ({ ...f, title: e.target.value }))}
                                        className="bg-zinc-800 border border-zinc-700 text-white text-sm px-3 py-2.5 rounded-lg focus:outline-none focus:border-zinc-500 placeholder:text-zinc-600"
                                    />
                                    <select
                                        required
                                        value={offerForm.category}
                                        onChange={(e) => setOfferForm((f) => ({ ...f, category: e.target.value }))}
                                        className="bg-zinc-800 border border-zinc-700 text-white text-sm px-3 py-2.5 rounded-lg focus:outline-none focus:border-zinc-500"
                                    >
                                        <option value="">Select Category</option>
                                        {["tops", "bottoms", "outerwear", "knitwear", "accessories", "basics", "shirts", "dresses"].map(
                                            (c) => <option key={c} value={c}>{c}</option>
                                        )}
                                    </select>
                                    <select
                                        value={offerForm.discountType}
                                        onChange={(e) => setOfferForm((f) => ({ ...f, discountType: e.target.value as any }))}
                                        className="bg-zinc-800 border border-zinc-700 text-white text-sm px-3 py-2.5 rounded-lg focus:outline-none focus:border-zinc-500"
                                    >
                                        <option value="percentage">Percentage (%)</option>
                                        <option value="fixed">Fixed ($)</option>
                                    </select>
                                    <input
                                        type="number"
                                        placeholder="Discount Value"
                                        required
                                        min={1}
                                        value={offerForm.discountValue || ""}
                                        onChange={(e) => setOfferForm((f) => ({ ...f, discountValue: Number(e.target.value) }))}
                                        className="bg-zinc-800 border border-zinc-700 text-white text-sm px-3 py-2.5 rounded-lg focus:outline-none focus:border-zinc-500 placeholder:text-zinc-600"
                                    />
                                    <div>
                                        <label className="text-zinc-500 text-xs block mb-1">Start Date</label>
                                        <input
                                            type="date"
                                            required
                                            value={offerForm.startDate}
                                            onChange={(e) => setOfferForm((f) => ({ ...f, startDate: e.target.value }))}
                                            className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm px-3 py-2.5 rounded-lg focus:outline-none focus:border-zinc-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-zinc-500 text-xs block mb-1">Expiry Date</label>
                                        <input
                                            type="date"
                                            required
                                            value={offerForm.expiryDate}
                                            onChange={(e) => setOfferForm((f) => ({ ...f, expiryDate: e.target.value }))}
                                            className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm px-3 py-2.5 rounded-lg focus:outline-none focus:border-zinc-500"
                                        />
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    className="bg-white text-zinc-950 font-medium text-sm px-6 py-2.5 rounded-lg hover:bg-zinc-200 transition-colors"
                                >
                                    Create Offer
                                </button>
                            </form>

                            {/* Active Offers */}
                            {offers.length === 0 ? (
                                <p className="text-zinc-500 text-sm">No offers yet.</p>
                            ) : (
                                <div className="space-y-3">
                                    {offers.map((o) => (
                                        <div key={o._id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
                                            <div>
                                                <h4 className="text-white font-medium">{o.title}</h4>
                                                <p className="text-zinc-500 text-xs mt-0.5">
                                                    {o.discountType === "percentage" ? `${o.discountValue}% off` : `$${o.discountValue} off`}
                                                    {" "}• {o.category}
                                                    {" "}• {o.isActive ? "Active" : "Expired"}
                                                </p>
                                                <p className="text-zinc-600 text-xs mt-0.5">
                                                    {new Date(o.startDate).toLocaleDateString()} → {new Date(o.expiryDate).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => handleDeleteOffer(o._id)}
                                                className="text-zinc-500 hover:text-red-400 transition-colors"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
