import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Layout from './components/layout/Layout'
import LandingPage from './pages/LandingPage'
import FreeDesignsPage from './pages/FreeDesignsPage'
import ClonesPage from './pages/ClonesPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import UploadPage from './pages/UploadPage'
import ProjectsPage from "./pages/ProjectsPage";
import './App.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthProvider>
        <Layout>
          <LandingPage />
        </Layout>
      </AuthProvider>
    ),
  },
  {
    path: "/free-designs",
    element: (
      <AuthProvider>
        <Layout>
          <FreeDesignsPage />
        </Layout>
      </AuthProvider>
    ),
  },
  {
    path: "/clones",
    element: (
      <AuthProvider>
        <Layout>
          <ClonesPage />
        </Layout>
      </AuthProvider>
    ),
  },
  {
    path: "/login",
    element: (
      <AuthProvider>
        <Layout>
          <LoginPage />
        </Layout>
      </AuthProvider>
    ),
  },
  {
    path: "/signup",
    element: (
      <AuthProvider>
        <Layout>
          <SignupPage />
        </Layout>
      </AuthProvider>
    ),
  },
  {
    path: "/upload",
    element: (
      <AuthProvider>
        <Layout>
          <UploadPage />
        </Layout>
      </AuthProvider>
    ),
  },
  {
    path: "/projects",
    element: (
      <AuthProvider>
        <Layout>
          <ProjectsPage />
        </Layout>
      </AuthProvider>
    ),
  },
], {
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  },
});

function App() {
  return <RouterProvider router={router} />
}

export default App
