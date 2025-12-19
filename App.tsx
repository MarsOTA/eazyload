import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { TripDetails } from './pages/TripDetails';
import { Confirmation } from './pages/Confirmation';
import { CreateTrip } from './pages/CreateTrip';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { BecomeCarrier } from './pages/BecomeCarrier';
import { AdminCMS } from './pages/AdminCMS';
import { AuthProvider } from './context/AuthContext';
import { ContentProvider } from './context/ContentContext';

// Helper to scroll top on route change
const ScrollToTopHelper = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ContentProvider>
        <Router>
          <ScrollToTopHelper />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/trip/:id" element={<TripDetails />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="/create-trip" element={<CreateTrip />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/become-carrier" element={<BecomeCarrier />} />
              <Route path="/admin" element={<AdminCMS />} />
            </Routes>
          </Layout>
        </Router>
      </ContentProvider>
    </AuthProvider>
  );
};

export default App;