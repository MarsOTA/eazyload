import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Truck, Lock, Mail, User, Building2, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'client' | 'carrier'>('client');
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && password) {
      register(name, email, role);
      navigate(role === 'carrier' ? '/create-trip' : '/');
    }
  };

  return (
    <div className="min-h-screen bg-eezy-yellow flex items-center justify-center p-4">
      <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row-reverse">
        
        {/* Right Side - Image/Brand */}
        <div className="bg-eezy-dark p-12 text-white md:w-1/2 flex flex-col justify-between relative overflow-hidden">
           <div className="relative z-10">
              <Link to="/" className="flex items-center gap-2 mb-8">
                <Truck className="w-8 h-8 text-eezy-yellow" />
                <span className="font-display font-black text-2xl tracking-tighter">
                  Eezy<span className="text-eezy-yellow">LOAD</span>
                </span>
              </Link>
              <h2 className="font-display font-black text-4xl mb-4 leading-tight">
                Entra nel Network.
              </h2>
              <p className="opacity-80 leading-relaxed">
                Unisci alla community di spedizionieri e aziende più smart d'Italia. Risparmia e riduci la CO2.
              </p>
           </div>
           
           <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white rounded-full opacity-5 blur-3xl"></div>
        </div>

        {/* Left Side - Form */}
        <div className="p-12 md:w-1/2">
          <h3 className="font-display font-black text-2xl text-eezy-dark mb-2 uppercase">Crea Account</h3>
          <p className="text-gray-500 mb-8 text-sm">Inserisci i tuoi dati per iniziare</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Role Selection Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
               <div 
                 onClick={() => setRole('client')}
                 className={`cursor-pointer p-4 rounded-xl border-2 transition-all text-center ${role === 'client' ? 'border-eezy-dark bg-blue-50' : 'border-gray-100 hover:border-gray-300'}`}
               >
                 <Building2 className={`w-6 h-6 mx-auto mb-2 ${role === 'client' ? 'text-eezy-dark' : 'text-gray-400'}`} />
                 <p className={`text-xs font-bold uppercase ${role === 'client' ? 'text-eezy-dark' : 'text-gray-500'}`}>Azienda</p>
               </div>
               <div 
                 onClick={() => setRole('carrier')}
                 className={`cursor-pointer p-4 rounded-xl border-2 transition-all text-center ${role === 'carrier' ? 'border-eezy-dark bg-blue-50' : 'border-gray-100 hover:border-gray-300'}`}
               >
                 <Truck className={`w-6 h-6 mx-auto mb-2 ${role === 'carrier' ? 'text-eezy-dark' : 'text-gray-400'}`} />
                 <p className={`text-xs font-bold uppercase ${role === 'carrier' ? 'text-eezy-dark' : 'text-gray-500'}`}>Trasportatore</p>
               </div>
            </div>

            <div className="space-y-4">
               <div className="relative">
                <User className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={role === 'client' ? "Nome Azienda" : "Nome Trasportatore"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-eezy-yellow focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <div className="relative">
                <Mail className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="Email"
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

            <Button type="submit" fullWidth className="py-4 shadow-xl text-lg">
              Registrati <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </form>

          <p className="mt-8 text-center text-gray-500 text-sm">
            Hai già un account? <Link to="/login" className="text-eezy-dark font-bold hover:underline">Accedi</Link>
          </p>
        </div>
      </div>
    </div>
  );
};