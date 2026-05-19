import { Routes, Route } from 'react-router-dom'
import PageWrapper from '../components/layout/PageWrapper'
import Home from '../pages/Home'
import Collections from '../pages/Collections'
import ProductDetail from '../pages/ProductDetail'
import Bespoke from '../pages/Bespoke'
import TrackOrder from '../pages/TrackOrder'
import ClientPortal from '../pages/ClientPortal'
import Editorial from '../pages/Editorial'
import ArticleSingle from '../pages/ArticleSingle'
import Atelier from '../pages/Atelier'
import Checkout from '../pages/Checkout'
import {
  Archive,
  OrderConfirmation,
  Login,
  NotFound,
} from '../pages/Placeholders'

export default function AppRouter() {
  return (
    <PageWrapper>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/collections/:slug" element={<ProductDetail />} />
        <Route path="/atelier" element={<Atelier />} />
        <Route path="/bespoke" element={<Bespoke />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="/editorial" element={<Editorial />} />
        <Route path="/editorial/:slug" element={<ArticleSingle />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/portal" element={<ClientPortal />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageWrapper>
  )
}