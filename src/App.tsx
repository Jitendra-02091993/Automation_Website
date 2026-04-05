/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ShoppingCart, 
  User, 
  Search, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Filter,
  LogOut,
  AlertCircle,
  CheckCircle2,
  Package,
  Gamepad2,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Context & Types ---
const AuthContext = createContext<any>(null);

const useAuth = () => useContext(AuthContext);

// --- Components ---

const Toast = ({ message, type, onClose }: { message: string, type: 'success' | 'error', onClose: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 50 }}
    className={`fixed bottom-4 right-4 p-4 rounded-lg shadow-lg flex items-center gap-2 z-50 ${
      type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
    }`}
  >
    {type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
    <span>{message}</span>
    <button onClick={onClose} className="ml-2 hover:opacity-70"><X size={16} /></button>
  </motion.div>
);

const Navbar = () => {
  const { user, logout, cart } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHoverMenuOpen, setIsHoverMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-bold text-blue-600 flex items-center gap-2">
              <Package size={28} />
              <span>QA Shop</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">Shop</Link>
              <div 
                className="relative group"
                onMouseEnter={() => setIsHoverMenuOpen(true)}
                onMouseLeave={() => setIsHoverMenuOpen(false)}
              >
                <button className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-1">
                  Categories <ChevronRight size={14} className="rotate-90" />
                </button>
                <AnimatePresence>
                  {isHoverMenuOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 w-48 bg-white shadow-xl border rounded-lg py-2 mt-1"
                    >
                      {['Electronics', 'Clothing', 'Home', 'Books'].map(cat => (
                        <Link key={cat} to={`/?category=${cat}`} className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                          {cat}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Link to="/arena" className="text-gray-600 hover:text-purple-600 transition-colors flex items-center gap-1">
                <Gamepad2 size={18} />
                Challenge Arena
              </Link>
              <a href="/api-docs" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-green-600 transition-colors flex items-center gap-1">
                <Eye size={18} />
                API Docs
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-4 py-1.5">
              <Search size={18} className="text-gray-400" />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="bg-transparent border-none focus:ring-0 text-sm w-40 lg:w-64"
              />
            </div>

            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors">
              <ShoppingCart size={24} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.reduce((acc: number, item: any) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline text-sm font-medium text-gray-700">Hi, {user.username}</span>
                <button onClick={logout} className="p-2 text-gray-600 hover:text-red-600 transition-colors">
                  <LogOut size={24} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
                <User size={24} />
              </Link>
            )}

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-gray-600">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link to="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">Shop</Link>
              <Link to="/arena" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">Challenge Arena</Link>
              <div className="pt-4 border-t">
                <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Categories</p>
                {['Electronics', 'Clothing', 'Home', 'Books'].map(cat => (
                  <Link key={cat} to={`/?category=${cat}`} className="block px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50">
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Pages ---

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(username, password);
      navigate('/');
    } catch (err) {
      alert('Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Sign in to your practice account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input 
              type="text" 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              placeholder="Enter username"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'} 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                placeholder="••••••••"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-600">Remember me</span>
            </label>
            <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
            ) : 'Sign In'}
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-gray-500">
          Don't have an account? <a href="#" className="text-blue-600 font-semibold hover:underline">Register here</a>
        </p>
      </motion.div>
    </div>
  );
};

const HomePage = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('id');
  const [priceRange, setPriceRange] = useState(1000);
  const [search, setSearch] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category') || '';
    setCategory(cat);
    fetchProducts(cat);
  }, [location.search]);

  const fetchProducts = async (cat = category) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/v1/products?limit=20&category=${cat}&sort=${sort}&search=${search}`);
      const data = await res.json();
      setProducts(data.products);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setShowSuggestions(e.target.value.length > 0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Filter size={20} /> Filters
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Categories</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Home">Home</option>
                  <option value="Books">Books</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                <div className="space-y-2">
                  {['id', 'price'].map(s => (
                    <label key={s} className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="sort" 
                        checked={sort === s}
                        onChange={() => setSort(s)}
                        className="text-blue-600"
                      />
                      <span className="text-sm capitalize">{s}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Max Price: ${priceRange}</label>
                <input 
                  type="range" 
                  min="0" 
                  max="1000" 
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            </div>
            
            <button 
              onClick={() => fetchProducts()}
              className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="mb-8 relative">
            <div className="flex items-center bg-white border-2 border-gray-200 rounded-xl px-4 py-2 focus-within:border-blue-500 transition-all">
              <Search size={20} className="text-gray-400" />
              <input 
                type="text" 
                placeholder="Search for products (e.g. 'Product 1')..." 
                value={search}
                onChange={handleSearch}
                className="flex-1 border-none focus:ring-0 text-lg ml-2"
              />
            </div>
            
            <AnimatePresence>
              {showSuggestions && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 right-0 bg-white shadow-2xl border rounded-xl mt-2 z-30 overflow-hidden"
                >
                  {products.filter(p => p.name.toLowerCase().includes(search.toLowerCase())).slice(0, 5).map(p => (
                    <button 
                      key={p.id}
                      onClick={() => { setSearch(p.name); setShowSuggestions(false); }}
                      className="w-full text-left px-6 py-3 hover:bg-blue-50 flex items-center gap-3 border-b last:border-none"
                    >
                      <Search size={16} className="text-gray-400" />
                      <span>{p.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-100 animate-pulse rounded-2xl h-80" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.filter(p => p.price <= priceRange).map(product => (
                <motion.div 
                  layout
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-2xl border hover:shadow-xl transition-shadow overflow-hidden group"
                >
                  <Link to={`/product/${product.id}`}>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-blue-600">
                        {product.category}
                      </div>
                    </div>
                  </Link>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <Link to={`/product/${product.id}`} className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors">
                        {product.name}
                      </Link>
                      <span className="text-xl font-black text-gray-900">${product.price}</span>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-500 mb-4">
                      <Star size={16} fill="currentColor" />
                      <span className="text-sm font-bold text-gray-700">{product.rating}</span>
                      <span className="text-xs text-gray-400">({product.reviews} reviews)</span>
                    </div>
                    <Link 
                      to={`/product/${product.id}`}
                      className="block w-full text-center bg-gray-100 text-gray-900 py-2 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition-all"
                    >
                      View Details
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="mt-12 flex justify-center items-center gap-4">
            <button className="p-2 rounded-full border hover:bg-gray-50 disabled:opacity-30" disabled>
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-2">
              {[1, 2, 3].map(p => (
                <button key={p} className={`w-10 h-10 rounded-full font-bold ${p === 1 ? 'bg-blue-600 text-white' : 'hover:bg-gray-50 border'}`}>
                  {p}
                </button>
              ))}
            </div>
            <button className="p-2 rounded-full border hover:bg-gray-50">
              <ChevronRight size={24} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('description');
  const [currentImage, setCurrentImage] = useState(0);
  const { addToCart } = useAuth();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/v1/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) return <div className="p-20 text-center">Loading product...</div>;
  if (!product) return <div className="p-20 text-center">Product not found</div>;

  const images = [
    product.image,
    `https://picsum.photos/seed/alt1${id}/400/300`,
    `https://picsum.photos/seed/alt2${id}/400/300`
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Carousel */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden border">
            <img 
              src={images[currentImage]} 
              alt={product.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <button 
              onClick={() => setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-lg"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-lg"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          <div className="flex gap-4">
            {images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setCurrentImage(i)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${currentImage === i ? 'border-blue-600' : 'border-transparent'}`}
              >
                <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-8">
          <div>
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">{product.category}</span>
            <h1 className="text-4xl font-black text-gray-900 mt-2">{product.name}</h1>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star size={20} fill="currentColor" />
                <span className="font-bold text-gray-900">{product.rating}</span>
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-gray-500">{product.reviews} customer reviews</span>
            </div>
          </div>

          <div className="text-3xl font-black text-blue-600">${product.price}</div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          <div className="flex gap-4">
            <button 
              onClick={() => addToCart(product.id)}
              className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Add to Cart
            </button>
            <button className="p-4 rounded-2xl border hover:bg-gray-50">
              <User size={24} />
            </button>
          </div>

          {/* Tabs */}
          <div className="border-t pt-8">
            <div className="flex gap-8 border-b">
              {['description', 'specifications', 'reviews'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="py-6">
              {activeTab === 'description' && (
                <div className="text-gray-600 space-y-4">
                  <p>This {product.name} is designed with the highest standards of quality and performance in mind. Perfect for everyday use and built to last.</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Premium materials used throughout</li>
                    <li>Ergonomic design for maximum comfort</li>
                    <li>Eco-friendly manufacturing process</li>
                  </ul>
                </div>
              )}
              {activeTab === 'specifications' && (
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="font-bold text-gray-900">Weight</div>
                  <div className="text-gray-600">1.2 kg</div>
                  <div className="font-bold text-gray-900">Dimensions</div>
                  <div className="text-gray-600">20 x 15 x 5 cm</div>
                  <div className="font-bold text-gray-900">Material</div>
                  <div className="text-gray-600">High-grade Polymer</div>
                </div>
              )}
              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {[1, 2].map(r => (
                    <div key={r} className="border-b pb-4 last:border-none">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex text-yellow-500"><Star size={14} fill="currentColor" /></div>
                        <span className="font-bold text-sm">Great product!</span>
                      </div>
                      <p className="text-sm text-gray-600 italic">"I bought this for testing my automation scripts and it works perfectly. The UI elements are very stable."</p>
                      <div className="text-xs text-gray-400 mt-2">- QA Engineer {r}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChallengeArenaPage = () => {
  const [dragged, setDragged] = useState(false);
  const [dynamicId, setDynamicId] = useState(`btn-${Math.random().toString(36).substr(2, 9)}`);

  // Shadow DOM implementation
  useEffect(() => {
    const shadowHost = document.getElementById('shadow-host');
    if (shadowHost && !shadowHost.shadowRoot) {
      const shadowRoot = shadowHost.attachShadow({ mode: 'open' });
      const container = document.createElement('div');
      container.innerHTML = `
        <style>
          .shadow-box { padding: 20px; background: #8b5cf6; color: white; border-radius: 12px; text-align: center; }
          button { background: white; color: #8b5cf6; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; margin-top: 10px; }
        </style>
        <div class="shadow-box">
          <p>I am inside a Shadow DOM!</p>
          <button id="shadow-button">Click Me</button>
        </div>
      `;
      shadowRoot.appendChild(container);
      shadowRoot.getElementById('shadow-button')?.addEventListener('click', () => alert('Shadow DOM button clicked!'));
    }
  }, []);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', 'item');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragged(true);
    setTimeout(() => setDragged(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
      <div className="text-center">
        <h1 className="text-4xl font-black text-gray-900">The Challenge Arena</h1>
        <p className="text-gray-500 mt-4">A dedicated playground for complex automation scenarios.</p>
        <div className="mt-6">
          <a 
            href="/api-docs" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 shadow-lg shadow-green-100"
          >
            <Eye size={20} />
            Explore API (Swagger)
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Iframes */}
        <section className="bg-white p-8 rounded-3xl border shadow-sm space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Package className="text-blue-600" /> Iframes
          </h2>
          <p className="text-sm text-gray-500">Practice switching contexts with <code>.frameLocator()</code>.</p>
          <div className="border-4 border-dashed border-gray-100 rounded-2xl overflow-hidden h-64">
            <iframe src="/iframe-form" className="w-full h-full" title="Practice Iframe"></iframe>
          </div>
        </section>

        {/* Shadow DOM */}
        <section className="bg-white p-8 rounded-3xl border shadow-sm space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Eye className="text-purple-600" /> Shadow DOM
          </h2>
          <p className="text-sm text-gray-500">Pierce through the shadow root to find hidden elements.</p>
          <div id="shadow-host"></div>
        </section>

        {/* Alerts & Dialogs */}
        <section className="bg-white p-8 rounded-3xl border shadow-sm space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <AlertCircle className="text-red-600" /> Alerts & Dialogs
          </h2>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => alert('This is a JS Alert!')} className="bg-gray-100 px-4 py-2 rounded-lg font-bold hover:bg-gray-200">Trigger Alert</button>
            <button onClick={() => confirm('Are you sure you want to proceed?')} className="bg-gray-100 px-4 py-2 rounded-lg font-bold hover:bg-gray-200">Trigger Confirm</button>
            <button onClick={() => prompt('Please enter your name:', 'QA Tester')} className="bg-gray-100 px-4 py-2 rounded-lg font-bold hover:bg-gray-200">Trigger Prompt</button>
          </div>
        </section>

        {/* Drag and Drop */}
        <section className="bg-white p-8 rounded-3xl border shadow-sm space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Menu className="text-green-600" /> Drag and Drop
          </h2>
          <div className="flex gap-8 items-center">
            <div 
              draggable 
              onDragStart={handleDragStart}
              className="w-24 h-24 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold cursor-move shadow-lg"
            >
              Drag Me
            </div>
            <div 
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className={`w-40 h-40 border-4 border-dashed rounded-3xl flex items-center justify-center transition-colors ${dragged ? 'bg-green-100 border-green-500' : 'bg-gray-50 border-gray-200'}`}
            >
              {dragged ? <CheckCircle2 className="text-green-600" size={48} /> : <span className="text-gray-400 text-sm font-bold">Drop Zone</span>}
            </div>
          </div>
        </section>

        {/* File Upload/Download */}
        <section className="bg-white p-8 rounded-3xl border shadow-sm space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <User className="text-orange-600" /> File Upload & Download
          </h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Profile Picture</label>
              <input type="file" className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
            </div>
            <button 
              onClick={() => {
                const blob = new Blob(['Mock Receipt Content'], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'receipt.txt';
                a.click();
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-100"
            >
              Download Receipt
            </button>
          </div>
        </section>

        {/* Dynamic IDs */}
        <section className="bg-white p-8 rounded-3xl border shadow-sm space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Star className="text-yellow-600" /> Dynamic IDs
          </h2>
          <p className="text-sm text-gray-500">The ID of this button changes on every reload. Use <code>getByRole</code> or <code>getByText</code>.</p>
          <button id={dynamicId} className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-black">
            Button with ID: {dynamicId}
          </button>
        </section>
      </div>
    </div>
  );
};

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity } = useAuth();
  const navigate = useNavigate();

  const total = cart.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-black mb-8">Your Shopping Cart</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed">
          <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">Your cart is empty</p>
          <Link to="/" className="inline-block mt-6 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="space-y-4">
            {cart.map((item: any) => (
              <div key={item.id} className="flex items-center gap-6 bg-white p-4 rounded-2xl border">
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" referrerPolicy="no-referrer" />
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-blue-600 font-bold">${item.price}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-50">-</button>
                  <span className="font-bold w-4 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-50">+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                  <X size={20} />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-gray-900 text-white p-8 rounded-3xl">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-400 text-lg">Total Amount</span>
              <span className="text-3xl font-black">${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={() => { alert('Checkout successful!'); navigate('/'); }}
              className="w-full bg-blue-600 py-4 rounded-2xl font-bold text-xl hover:bg-blue-500 transition-all"
            >
              Checkout Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main App ---

import { useParams } from 'react-router-dom';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [cart, setCart] = useState<any[]>([]);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('qa_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const login = async (username: string, password: string) => {
    const res = await fetch('/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (res.ok) {
      setUser(data.user);
      localStorage.setItem('qa_user', JSON.stringify(data.user));
      localStorage.setItem('qa_token', data.token);
    } else {
      throw new Error(data.error);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('qa_user');
    localStorage.removeItem('qa_token');
  };

  const addToCart = async (productId: number) => {
    if (!user) {
      setToast({ message: 'Please login to add items to cart', type: 'error' });
      return;
    }
    
    const token = localStorage.getItem('qa_token');
    const res = await fetch('/api/v1/cart', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ productId })
    });
    
    if (res.ok) {
      const updatedCart = await res.json();
      setCart(updatedCart);
      setToast({ message: 'Added to cart successfully!', type: 'success' });
    } else {
      setToast({ message: 'Failed to add to cart', type: 'error' });
    }
  };

  const removeFromCart = async (itemId: number) => {
    const token = localStorage.getItem('qa_token');
    const res = await fetch(`/api/v1/cart/${itemId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) {
      const updatedCart = await res.json();
      setCart(updatedCart);
    }
  };

  const updateQuantity = (id: number, q: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: q } : item));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, cart, addToCart, removeFromCart, updateQuantity }}>
      <Router>
        <div className="min-h-screen bg-white font-sans text-gray-900">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/product/:id" element={<ProductDetailsPage />} />
              <Route path="/arena" element={<ChallengeArenaPage />} />
              <Route path="/cart" element={<CartPage />} />
            </Routes>
          </main>
          
          <AnimatePresence>
            {toast && (
              <Toast 
                message={toast.message} 
                type={toast.type} 
                onClose={() => setToast(null)} 
              />
            )}
          </AnimatePresence>

          <footer className="bg-gray-50 border-t py-12 mt-20">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="text-gray-400 text-sm">© 2026 QA Automation Practice Playground. Built for Playwright mastery.</p>
            </div>
          </footer>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}
