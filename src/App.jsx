import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import NotFound from './pages/NotFound';
import GovernancePolicy from './pages/GovernancePolicy';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

// Compliance Officer Pages
import ComplianceDashboard from './pages/Compliance/Dashboard';
import AuditLogs from './pages/Compliance/AuditLogs';
import Violations from './pages/Compliance/Violations';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Login page */}
        <Route path="/login" element={<Login />} />

        {/* Compliance Officer Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <ComplianceDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/governance"
          element={
            <ProtectedRoute>
              <GovernancePolicy />
            </ProtectedRoute>
          }
        />

        <Route
          path="/audit-logs"
          element={
            <ProtectedRoute>
              <AuditLogs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/violations"
          element={
            <ProtectedRoute>
              <Violations />
            </ProtectedRoute>
          }
        />

        {/* Catch-all route for 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
