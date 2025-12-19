import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Truck, Menu, X, Facebook, Twitter, Linkedin, UserCircle, LogOut, Briefcase } from 'lucide-react';
import { Button } from './ui/Button';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { content } = useContent();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navbar */}
      <header className="bg-eezy-dark text-white sticky top-0 z-50 shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Truck className="w-8 h-8 text-eezy-yellow animate-pulse" />
              <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-green-400 rounded-full border border-eezy-dark"></div>
            </div>
            <span className="font-display font-black text-2xl tracking-tighter text-white">
              {content.branding.namePrefix}<span className="text-eezy-yellow">{content.branding.nameSuffix}</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold uppercase tracking-wide">
            <Link to="/" className="hover:text-eezy-yellow transition-colors">Home</Link>
            <Link to="/" className="hover:text-eezy-yellow transition-colors">Carichi disponibili</Link>
            
            {user?.role === 'carrier' ? (
              <Link to="/create-trip" className="hover:text-eezy-yellow transition-colors flex items-center gap-1 text-eezy-yellow">
                <Truck className="w-4 h-4" /> Area Trasportatori
              </Link>
            ) : (
              !user && (
                <Link to="/become-carrier" className="hover:text-eezy-yellow transition-colors flex items-center gap-1">
                   Diventa Partner
                </Link>
              )
            )}

            <div className="h-6 w-px bg-white/20"></div>
            
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                   <UserCircle className="w-5 h-5 text-eezy-yellow" />
                   <span className="normal-case font-medium">{user.name}</span>
                </div>
                <button onClick={handleLogout} className="text-gray-400 hover:text-white transition-colors" title="Logout">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link to="/login">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <UserCircle className="w-4 h-4" /> Accedi / Registrati
                </Button>
              </Link>
            )}
            
            {/* Admin Link - Made more visible */}
            <Link to="/admin" className="text-xs font-bold bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-eezy-yellow ml-2 transition-colors">
              CMS ADMIN
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={toggleMenu}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-eezy-dark border-t border-gray-700 py-4 px-4 flex flex-col gap-4">
            <Link to="/" onClick={toggleMenu} className="block hover:text-eezy-yellow">Home</Link>
            <Link to="/" onClick={toggleMenu} className="block hover:text-eezy-yellow">Carichi disponibili</Link>
            {!user && (
               <Link to="/become-carrier" onClick={toggleMenu} className="block hover:text-eezy-yellow">Diventa Partner</Link>
            )}
            {user?.role === 'carrier' && (
              <Link to="/create-trip" onClick={toggleMenu} className="block hover:text-eezy-yellow text-eezy-yellow">Area Trasportatori</Link>
            )}
            <Link to="/admin" onClick={toggleMenu} className="block font-bold text-eezy-yellow border border-eezy-yellow/30 p-2 text-center rounded">
               ACCEDI AL CMS
            </Link>
            
            {user ? (
               <div className="border-t border-gray-700 pt-4 mt-2">
                 <p className="text-gray-400 text-xs mb-2">Benvenuto, {user.name}</p>
                 <Button variant="outline" fullWidth onClick={() => { handleLogout(); toggleMenu(); }}>Logout</Button>
               </div>
            ) : (
               <Link to="/login" onClick={toggleMenu}>
                 <Button variant="primary" fullWidth>Accedi</Button>
               </Link>
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#1a202c] text-gray-300 py-12 text-sm">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Truck className="w-8 h-8 text-eezy-yellow" />
              <span className="font-display font-black text-xl text-white">
                {content.branding.namePrefix}<span className="text-eezy-yellow">{content.branding.nameSuffix}</span>
              </span>
            </div>
            <p className="mb-4">Il marketplace per spedizioni intelligenti ed empty legs.</p>
          </div>

          <div>
            <h4 className="font-display font-bold text-white uppercase mb-4">Aziende</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-white">Trova trasporto</Link></li>
              <li><Link to="/" className="hover:text-white">Come Funziona</Link></li>
              <li><Link to="/" className="hover:text-white">Tariffe</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white uppercase mb-4">Trasportatori</h4>
            <ul className="space-y-2">
              <li><Link to="/create-trip" className="hover:text-white">Inserisci Tratta</Link></li>
              <li><Link to="/become-carrier" className="hover:text-white">Diventa Partner</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white uppercase mb-4">Supporto</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Centro Assistenza</a></li>
              <li><Link to="/admin" className="hover:text-eezy-yellow text-white/50">Admin Area</Link></li>
              <li className="flex gap-4 mt-4">
                <Twitter className="w-5 h-5 cursor-pointer hover:text-eezy-yellow" />
                <Facebook className="w-5 h-5 cursor-pointer hover:text-eezy-yellow" />
                <Linkedin className="w-5 h-5 cursor-pointer hover:text-eezy-yellow" />
              </li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-700 text-center text-xs text-gray-500">
          Developed by OTA - All rights reserved - Copyright 2024
        </div>
      </footer>
    </div>
  );
};