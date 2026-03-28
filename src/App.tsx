import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import CartDrawer from './components/CartDrawer';
import AIChatWidget from './components/AIChatWidget';
import ToastContainer, { useToasts } from './components/Toast';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import CustomCake from './pages/CustomCake';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Wishlist from './pages/Wishlist';
import AdminDashboard from './pages/AdminDashboard';
import Footer from './components/Footer';

function AppContent() {
  const { toasts, removeToast } = useToasts();

  return (
    <BrowserRouter>
      <Routes>
        {/* Admin Dashboard - No header/footer */}
        <Route path="/admin" element={<AdminDashboard />} />
        
        {/* Main Site */}
        <Route path="*" element={
          <div className="min-h-screen bg-[#FFFBF7]">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/custom-cake" element={<CustomCake />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/about" element={<About />} />
                <Route path="/wishlist" element={<Wishlist />} />
              </Routes>
            </main>
            <Footer />
            <CartDrawer />
            <AIChatWidget />
            <ToastContainer toasts={toasts} onRemove={removeToast} />
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return <AppContent />;
}
