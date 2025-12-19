import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Truck, Lock, Mail, ArrowRight, PlayCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'client' | 'carrier'>('client');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(email, role);
      navigate(role === 'carrier' ? '/create-trip' : '/');
    }
  };

  const handleDemoLogin = (demoRole: 'client' | 'carrier') => {
    const demoEmail = demoRole === 'client' ? 'azienda@demo.com' : 'trasporti@demo.com';
    login(demoEmail, demoRole);
    navigate(demoRole === 'carrier' ? '/create-trip' : '/');
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row">
        
        {/* Left Side - Image/Brand */}
        <div className="bg-eezy-dark p-12 text-white md:w-1/2 flex flex-col justify-between relative overflow-hidden">
           <div className="relative z-10">
              <Link to="/" className="flex items-center gap-2 mb-8">
                <Truck className="w-8 h-8 text-eezy-yellow" />
                <span className="font-display font-black text-2xl tracking-tighter">
                  Eezy<span className="text-eezy-yellow">LOAD</span>
                </span>
              </Link>
              <h2 className="font-display font-black text-4xl mb-4 leading-tight">
                Bentornato a bordo.
              </h2>
              <p className="opacity-80 leading-relaxed mb-8">
                Accedi per gestire le tue spedizioni o trovare nuovi carichi per la tua flotta.
              </p>
              
              {/* Quick Demo Section on Left Side */}
              <div className="bg-white/10 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
                <p className="font-bold text-eezy-yellow text-sm uppercase mb-3 flex items-center gap-2">
                  <PlayCircle className="w-4 h-4" /> Accesso Rapido Demo
                </p>
                <div className="space-y-3">
                  <button 
                    onClick={() => handleDemoLogin('carrier')}
                    className="w-full bg-white text-eezy-dark py-2 px-4 rounded-lg text-sm font-bold shadow hover:bg-gray-100 transition-colors text-left flex justify-between items-center"
                  >
                    Demo Trasportatore <ArrowRight className="w-4 h-4 opacity-50"/>
                  </button>
                  <button 
                    onClick={() => handleDemoLogin('client')}
                    className="w-full bg-transparent border border-white/30 text-white py-2 px-4 rounded-lg text-sm font-bold hover:bg-white/10 transition-colors text-left flex justify-between items-center"
                  >
                    Demo Azienda <ArrowRight className="w-4 h-4 opacity-50"/>
                  </button>
                </div>
              </div>
           </div>
           
           <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-eezy-yellow rounded-full opacity-10 blur-3xl"></div>
           <div className="absolute top-10 right-10 w-20 h-20 bg-blue-400 rounded-full opacity-10 blur-xl"></div>
        </div>

        {/* Right Side - Form */}
        <div className="p-12 md:w-1/2">
          <h3 className="font-display font-black text-2xl text-eezy-dark mb-6 uppercase">Accedi</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Role Switcher */}
            <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
               <button
                 type="button"
                 onClick={() => setRole('client')}
                 className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${role === 'client' ? 'bg-white text-eezy-dark shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
               >
                 Azienda
               </button>
               <button
                 type="button"
                 onClick={() => setRole('carrier')}
                 className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${role === 'carrier' ? 'bg-white text-eezy-dark shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
               >
                 Trasportatore
               </button>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <Mail className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="Email aziendale"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-eezy-yellow focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <div className="relative">
                <Lock className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-eezy-yellow focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-eezy-dark w-4 h-4" />
                <span className="text-gray-600">Ricordami</span>
              </label>
              <a href="#" className="text-eezy-dark font-bold hover:underline">Password dimenticata?</a>
            </div>

            <Button type="submit" fullWidth className="py-4 shadow-xl text-lg">
              Entra <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </form>

          <p className="mt-8 text-center text-gray-500 text-sm">
            Non hai un account? <Link to="/register" className="text-eezy-dark font-bold hover:underline">Registrati ora</Link>
          </p>
        </div>
      </div>
    </div>
  );
};