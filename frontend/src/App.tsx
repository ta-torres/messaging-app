import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router";
import { useAuth } from "./hooks/useAuth";
import { SocketProvider } from "./contexts/SocketContext";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./pages/ProtectedRoute";

function App() {
  const { getToken } = useAuth();

  return (
    <Router>
      <SocketProvider token={getToken() || undefined}>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route
              path="/dashboard/*"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </SocketProvider>
    </Router>
  );
}

export default App;
