import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from '@tanstack/react-router'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import VendorsPage from './pages/VendorsPage'
import VendorDetailPage from './pages/VendorDetailPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

const TOAST_OPTIONS = {
  style: {
    fontFamily: 'Mukta, sans-serif',
    fontSize: '13px',
    borderRadius: '4px',
    background: '#4a0e0e',
    color: '#fdf6ec',
  },
  success: { iconTheme: { primary: '#c8960c', secondary: '#fdf6ec' } },
  error:   { iconTheme: { primary: '#e63946', secondary: '#fdf6ec' } },
}

// ── Root layout ────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-right" toastOptions={TOAST_OPTIONS} />
    </>
  ),
  notFoundComponent: NotFoundPage,
})

// ── Routes ─────────────────────────────────────────────────────────────
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

const vendorsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vendors',
  component: VendorsPage,
  // Declare accepted search params so useSearch() works without strict:false
  validateSearch: (search) => ({
    category: search.category ?? '',
    city:     search.city     ?? '',
    q:        search.q        ?? '',
  }),
})

const vendorDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vendors/$vendorId',
  component: VendorDetailPage,
})

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactPage,
})

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutPage,
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
})

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/signup',
  component: SignupPage,
})

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: () => (
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  ),
})

// ── Route tree ─────────────────────────────────────────────────────────
const routeTree = rootRoute.addChildren([
  indexRoute,
  vendorsRoute,
  vendorDetailRoute,
  contactRoute,
  aboutRoute,
  loginRoute,
  signupRoute,
  dashboardRoute,
])

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  // Scroll to top on every navigation
  scrollRestoration: false,
})
