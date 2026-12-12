import { createBrowserRouter } from 'react-router-dom'
import { GuestRoute, ProtectedRoute } from '@/features/auth/guards'
import MainLayout from '@/layouts/MainLayout'
import ArticlePage from '@/pages/ArticlePage'
import AccountPage from '@/pages/auth/AccountPage'
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage'
import GoogleCallbackPage from '@/pages/auth/GoogleCallbackPage'
import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import ResetPasswordPage from '@/pages/auth/ResetPasswordPage'
import VerifyEmailPage from '@/pages/auth/VerifyEmailPage'
import WelcomeInterestsPage from '@/pages/auth/WelcomeInterestsPage'
import ContactPage from '@/pages/ContactPage'
import FaqPage from '@/pages/FaqPage'
import LandingPage from '@/pages/LandingPage'
import LibraryPage from '@/pages/LibraryPage'
import NotFoundPage from '@/pages/NotFoundPage'
import SearchPage from '@/pages/SearchPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'articles/:slug', element: <ArticlePage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'faq', element: <FaqPage /> },
      { path: 'contact', element: <ContactPage /> },

      // Emailed links and the Google return work signed in or not
      { path: 'verify-email', element: <VerifyEmailPage /> },
      { path: 'auth/google/callback', element: <GoogleCallbackPage /> },

      {
        element: <GuestRoute />,
        children: [
          { path: 'login', element: <LoginPage /> },
          { path: 'register', element: <RegisterPage /> },
          { path: 'forgot-password', element: <ForgotPasswordPage /> },
          { path: 'reset-password', element: <ResetPasswordPage /> },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'welcome/interests', element: <WelcomeInterestsPage /> },
          { path: 'account', element: <AccountPage /> },
          { path: 'library', element: <LibraryPage /> },
        ],
      },

      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
