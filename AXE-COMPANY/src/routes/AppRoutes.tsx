import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { CategoryPage } from '../pages/Category/CategoryPage'
import { HomePage } from '../pages/Home/HomePage'
import { LoginPage } from '../pages/Login/LoginPage'
import { ProductDetailsPage } from '../pages/ProductDetails/ProductDetailsPage'
import { ProfilePage } from '../pages/Profile/ProfilePage'
import { ShoppingBagPage } from '../pages/ShoppingBag/ShoppingBagPage'
import { WishlistPage } from '../pages/Wishlist/WishlistPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:section" element={<CategoryPage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/bag" element={<ShoppingBagPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
