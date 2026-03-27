import { Search, User, ShoppingBag, Menu, X, LogOut, ChevronDown } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { useAuthContext } from "@/context/AuthContext";
import { useState } from "react";

const SUBCATEGORIES = ["Tops", "Bottoms", "Outerwear", "Knitwear", "Accessories", "Basics", "Shirts", "Dresses"];

export function SiteHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems, setIsCartOpen } = useCart();
  const { isAuthenticated, user, logout, setIsAuthModalOpen } = useAuthContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileGen, setExpandedMobileGen] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(
    new URLSearchParams(location.search).get("search") || ""
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    
    const currentParams = new URLSearchParams(window.location.search);
    if (val.trim()) {
      currentParams.set("search", val.trim());
      currentParams.set("page", "1");
    } else {
      currentParams.delete("search");
    }
    
    const isHome = location.pathname === "/";
    navigate(`/?${currentParams.toString()}`, { replace: isHome });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    setMobileMenuOpen(false);
  };

  const toggleMobileGen = (gen: string) => {
    setExpandedMobileGen(expandedMobileGen === gen ? null : gen);
  };

  return (
    <>
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container flex flex-wrap items-center justify-between h-14">
        {/* Mobile menu toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Nav links – desktop */}
        <nav className="hidden lg:flex items-center gap-8 font-body text-sm tracking-wide uppercase h-full z-50">
          <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Shop All
          </Link>
          
          <div className="relative group h-14 flex items-center">
            <Link to="/?gender=women" className="text-muted-foreground group-hover:text-foreground transition-colors flex items-center gap-1">
              Women
              <ChevronDown className="h-3 w-3 opacity-50 group-hover:opacity-100 transition-opacity" />
            </Link>
            <div className="absolute top-14 left-0 w-48 bg-background border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
              <Link to="/?gender=women" className="block px-4 py-2 hover:bg-secondary text-foreground capitalize">All Women</Link>
              {SUBCATEGORIES.map((cat) => (
                <Link key={cat} to={`/?gender=women&category=${cat.toLowerCase()}`} className="block px-4 py-2 hover:bg-secondary text-muted-foreground hover:text-foreground capitalize">
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          <div className="relative group h-14 flex items-center">
            <Link to="/?gender=men" className="text-muted-foreground group-hover:text-foreground transition-colors flex items-center gap-1">
              Men
              <ChevronDown className="h-3 w-3 opacity-50 group-hover:opacity-100 transition-opacity" />
            </Link>
            <div className="absolute top-14 left-0 w-48 bg-background border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
              <Link to="/?gender=men" className="block px-4 py-2 hover:bg-secondary text-foreground capitalize">All Men</Link>
              {SUBCATEGORIES.map((cat) => (
                <Link key={cat} to={`/?gender=men&category=${cat.toLowerCase()}`} className="block px-4 py-2 hover:bg-secondary text-muted-foreground hover:text-foreground capitalize">
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Logo */}
        <Link to="/" className="font-display text-xl tracking-widest uppercase text-foreground">
          ATELIER
        </Link>

        {/* Actions & Search */}
        <div className="flex items-center gap-4 relative">
          <div className="hidden lg:flex relative items-center">
            <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="bg-secondary text-foreground text-sm rounded-full pl-9 pr-4 py-1.5 focus:outline-none focus:ring-1 focus:ring-foreground transition-all w-48 xl:w-64"
            />
          </div>
          <button 
            className="lg:hidden text-foreground hover:text-muted-foreground transition-colors" 
            aria-label="Search"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search className="h-5 w-5" />
          </button>

          {isAuthenticated ? (
            <div className="hidden sm:flex items-center gap-2">
              <span className="font-body text-xs text-muted-foreground truncate max-w-[100px]">
                {user?.name}
              </span>
              <button
                onClick={logout}
                className="text-foreground hover:text-muted-foreground transition-colors"
                aria-label="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              className="hidden sm:block text-foreground hover:text-muted-foreground transition-colors"
              aria-label="Account"
              onClick={() => setIsAuthModalOpen(true)}
            >
              <User className="h-5 w-5" />
            </button>
          )}

          <button
            className="relative text-foreground hover:text-muted-foreground transition-colors"
            onClick={() => setIsCartOpen(true)}
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-foreground text-background text-[10px] font-body font-medium w-4 h-4 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <nav className="lg:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-3 font-body text-sm tracking-wide uppercase">
          <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>
            Shop All
          </Link>

          <div className="flex flex-col border-t border-border/30 pt-2">
            <button 
              onClick={() => toggleMobileGen('women')} 
              className="flex items-center justify-between text-muted-foreground hover:text-foreground transition-colors py-2 text-left"
            >
              <span>Women</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${expandedMobileGen === 'women' ? 'rotate-180' : ''}`} />
            </button>
            {expandedMobileGen === 'women' && (
              <div className="flex flex-col pl-4 pb-2 space-y-3 mt-2 border-l border-border/50 ml-1">
                <Link to="/?gender=women" className="text-foreground hover:text-foreground transition-colors capitalize text-xs" onClick={() => setMobileMenuOpen(false)}>
                  All Women
                </Link>
                {SUBCATEGORIES.map((cat) => (
                  <Link key={cat} to={`/?gender=women&category=${cat.toLowerCase()}`} className="text-muted-foreground hover:text-foreground transition-colors capitalize text-xs" onClick={() => setMobileMenuOpen(false)}>
                    {cat}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col border-t border-border/30 pt-2 border-b pb-4 mb-2">
            <button 
              onClick={() => toggleMobileGen('men')} 
              className="flex items-center justify-between text-muted-foreground hover:text-foreground transition-colors py-2 text-left"
            >
              <span>Men</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${expandedMobileGen === 'men' ? 'rotate-180' : ''}`} />
            </button>
            {expandedMobileGen === 'men' && (
              <div className="flex flex-col pl-4 pb-2 space-y-3 mt-2 border-l border-border/50 ml-1">
                <Link to="/?gender=men" className="text-foreground hover:text-foreground transition-colors capitalize text-xs" onClick={() => setMobileMenuOpen(false)}>
                  All Men
                </Link>
                {SUBCATEGORIES.map((cat) => (
                  <Link key={cat} to={`/?gender=men&category=${cat.toLowerCase()}`} className="text-muted-foreground hover:text-foreground transition-colors capitalize text-xs" onClick={() => setMobileMenuOpen(false)}>
                    {cat}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {isAuthenticated ? (
            <button
              onClick={() => { logout(); setMobileMenuOpen(false); }}
              className="text-left text-muted-foreground hover:text-foreground transition-colors"
            >
              Sign Out ({user?.name})
            </button>
          ) : (
            <button
              onClick={() => { setIsAuthModalOpen(true); setMobileMenuOpen(false); }}
              className="text-left text-muted-foreground hover:text-foreground transition-colors"
            >
              Sign In
            </button>
          )}
        </nav>
      )}
    </header>
      
      {/* Search Overlay (Mobile) */}
      {isSearchOpen && (
        <div className="lg:hidden absolute top-14 left-0 w-full bg-background border-b border-border shadow-md z-40 p-4 animate-in slide-in-from-top-2">
          <div className="container flex justify-center">
            <form onSubmit={handleSearchSubmit} className="relative w-full flex items-center">
              <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
              <input 
                type="search" 
                autoFocus
                placeholder="Search products..." 
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full bg-secondary text-foreground text-sm rounded-full pl-10 pr-4 py-2 focus:outline-none focus:ring-1 focus:ring-foreground transition-all"
              />
              <button 
                type="button" 
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-3 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
