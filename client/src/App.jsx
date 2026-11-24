import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";
import LandingPage    from "./pages/LandingPage";
import LoginPage      from "./pages/LoginPage";
import RegisterPage   from "./pages/RegisterPage";
import DashboardPage  from "./pages/DashboardPage";
import BoardPage      from "./pages/BoardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import MyTasksPage from "./pages/MyTasksPage";

// AnimatePresence needs useLocation — must be inside BrowserRouter
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        
        <Route path="/"         element={<LandingPage />} />
        
        <Route path="/login"    element={<LoginPage />} />
        
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/dashboard" element={
          <ProtectedRoute><DashboardPage /></ProtectedRoute>
        }/>

        <Route path="/board/:projectId" element={
          <ProtectedRoute><BoardPage /></ProtectedRoute>
        }/>

        <Route path="/my-tasks" element={ <ProtectedRoute><MyTasksPage />
        </ProtectedRoute>}/>

        <Route path="*" element={<Navigate to="/" replace />} />
        
      </Routes>
    </AnimatePresence>
  );
};
const App = () => {
  return (
    <BrowserRouter>
      {/* Toast notifications — render once at the top level */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#1f2937",
            color: "#f9fafb",
            border: "1px solid #374151",
            fontSize: "13px",
          },
        }}
      />
      <AnimatedRoutes />
    </BrowserRouter>
  );
};

export default App;