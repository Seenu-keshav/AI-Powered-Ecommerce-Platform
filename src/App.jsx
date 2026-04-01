import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/ui/Navbar.jsx'
import Footer from './components/ui/Footer.jsx'
import Home from './pages/home/Home.jsx'
import Products from './pages/product/Products.jsx'
import ProductDetail from './pages/product/ProductDetail.jsx'
import Category from './pages/category/Category.jsx'
import Search from './pages/search/Search.jsx'
import Offers from './pages/offers/Offers.jsx'
import Cart from './pages/cart/Cart.jsx'
import Checkout from './pages/checkout/Checkout.jsx'
import CheckoutAddress from './pages/checkout/CheckoutAddress.jsx'
import CheckoutPayment from './pages/checkout/CheckoutPayment.jsx'
import OrderConfirmation from './pages/orders/OrderConfirmation.jsx'
import Dashboard from './pages/user/Dashboard.jsx'
import DashboardOrders from './pages/user/DashboardOrders.jsx'
import DashboardOrderDetail from './pages/user/DashboardOrderDetail.jsx'
import DashboardAddresses from './pages/user/DashboardAddresses.jsx'
import DashboardWishlist from './pages/user/DashboardWishlist.jsx'
import DashboardSettings from './pages/user/DashboardSettings.jsx'
import Assistant from './pages/ai/Assistant.jsx'
import Recommendations from './pages/ai/Recommendations.jsx'
import VisualSearch from './pages/ai/VisualSearch.jsx'
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'
import ForgotPassword from './pages/auth/ForgotPassword.jsx'
import ResetPassword from './pages/auth/ResetPassword.jsx'
import Profile from './pages/auth/Profile.jsx'
import ChangePassword from './pages/auth/ChangePassword.jsx'
import AdminDashboard from './pages/admin/Dashboard.jsx'
import AdminAnalytics from './pages/admin/Analytics.jsx'
import AdminSalesReport from './pages/admin/SalesReport.jsx'
import AdminTrafficAnalytics from './pages/admin/TrafficAnalytics.jsx'
import AdminProducts from './pages/admin/Products.jsx'
import AdminProductAdd from './pages/admin/ProductAdd.jsx'
import AdminProductEdit from './pages/admin/ProductEdit.jsx'
import AdminCategories from './pages/admin/Categories.jsx'
import AdminBrands from './pages/admin/Brands.jsx'
import AdminInventory from './pages/admin/Inventory.jsx'
import AdminOrders from './pages/admin/Orders.jsx'
import AdminOrderDetail from './pages/admin/OrderDetail.jsx'
import AdminReturns from './pages/admin/Returns.jsx'
import AdminCancellations from './pages/admin/Cancellations.jsx'
import AdminUsers from './pages/admin/Users.jsx'
import AdminUserDetail from './pages/admin/UserDetail.jsx'
import AdminRecommendationEngine from './pages/admin/ai/RecommendationEngine.jsx'
import AdminImageTagging from './pages/admin/ai/ImageTagging.jsx'
import AdminAiAnalytics from './pages/admin/ai/AiAnalytics.jsx'
import AdminChatbot from './pages/admin/ai/ChatbotAdmin.jsx'
import AdminProductIntelligence from './pages/admin/ai/ProductIntelligence.jsx'
import AdminProductRanking from './pages/admin/ai/ProductRanking.jsx'
import AdminSettings from './pages/admin/Settings.jsx'
import AdminLogs from './pages/admin/Logs.jsx'
import AdminCache from './pages/admin/Cache.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/change-password" element={<ChangePassword />} />
          {/* Browsing */}
          <Route path="/home" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/categories" element={<Category />} />
          <Route path="/category/:category" element={<Category />} />
          <Route path="/search" element={<Search />} />
          <Route path="/offers" element={<Offers />} />
          {/* Cart & Checkout */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/checkout/address" element={<CheckoutAddress />} />
          <Route path="/checkout/payment" element={<CheckoutPayment />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
          {/* User Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/orders" element={<DashboardOrders />} />
          <Route path="/dashboard/orders/:orderId" element={<DashboardOrderDetail />} />
          <Route path="/dashboard/addresses" element={<DashboardAddresses />} />
          <Route path="/dashboard/wishlist" element={<DashboardWishlist />} />
          <Route path="/dashboard/settings" element={<DashboardSettings />} />
          {/* AI */}
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/visual-search" element={<VisualSearch />} />
          {/* Admin */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/sales-report" element={<AdminSalesReport />} />
          <Route path="/admin/traffic-analytics" element={<AdminTrafficAnalytics />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/products/add" element={<AdminProductAdd />} />
          <Route path="/admin/products/edit/:id" element={<AdminProductEdit />} />
          <Route path="/admin/categories" element={<AdminCategories />} />
          <Route path="/admin/brands" element={<AdminBrands />} />
          <Route path="/admin/inventory" element={<AdminInventory />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/orders/:orderId" element={<AdminOrderDetail />} />
          <Route path="/admin/returns" element={<AdminReturns />} />
          <Route path="/admin/cancellations" element={<AdminCancellations />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/users/:userId" element={<AdminUserDetail />} />
          <Route path="/admin/ai/recommendation-engine" element={<AdminRecommendationEngine />} />
          <Route path="/admin/ai/image-tagging" element={<AdminImageTagging />} />
          <Route path="/admin/ai/product-ranking" element={<AdminProductRanking />} />
          <Route path="/admin/ai/analytics-dashboard" element={<AdminAiAnalytics />} />
          <Route path="/admin/ai/chatbot" element={<AdminChatbot />} />
          <Route path="/admin/ai/product-intelligence" element={<AdminProductIntelligence />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/admin/logs" element={<AdminLogs />} />
          <Route path="/admin/cache" element={<AdminCache />} />
        </Routes>
      </main>
      <Footer />
    </div> 
  )
}
