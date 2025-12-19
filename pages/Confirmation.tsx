import React from 'react';
import { useLocation, Navigate, Link } from 'react-router-dom';
import { Trip } from '../types';
import { Button } from '../components/ui/Button';
import { MapPin, Calendar, Clock, User, Phone, CheckCircle, Truck, Package, FileText, Shield, Home } from 'lucide-react';

export const Confirmation: React.FC = () => {
  const location = useLocation();
  const state = location.state as { 
      trip: Trip, 
      bookedQuantity: number,
      extras?: {
          insuranceCost: number,
          deliveryCost: number,
          totalPrice: number,
          deliveryType: 'hub' | 'door',
          wantsInsurance: boolean
      }
  };

  if (!state) {
    return <Navigate to="/" />;
  }

  const { trip, bookedQuantity, extras } = state;
  // Fallback for previous bookings without extras
  const totalPrice = extras ? extras.totalPrice : (bookedQuantity * trip.price);

  return (
    <div className="min-h-screen bg-gradient-to-b from-eezy-yellow via-orange-100 to-white pb-20">
      <div className="container mx-auto px-4 pt-12 pb-8 text-center">
        
        {/* Header */}
        <h1 className="font-display font-black text-5xl text-eezy-dark mb-2">Eezy<span className="text-white drop-shadow-md">LOAD</span></h1>
        
        <div className="flex justify-center my-6">
          <div className="bg-white p-4 rounded-full shadow-lg border-4 border-white">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
        </div>

        <h2 className="font-display font-black text-4xl md:text-5xl text-eezy-dark uppercase mb-2">
          Prenotazione Confermata
        </h2>
        <p className="font-display text-xl md:text-2xl text-eezy-dark mb-12 font-medium">
          Lo spazio è stato riservato per la tua merce.
        </p>

        {/* Ticket Card */}
        <div className="bg-eezy-dark text-white rounded-[2rem] max-w-4xl mx-auto shadow-2xl overflow-hidden relative">
          
          <div className="bg-[#14596b] p-6 text-center border-b border-white/10 flex justify-between items-center px-8">
             <span className="font-mono opacity-50 text-sm">ID: #EZL-{Math.floor(Math.random() * 10000)}</span>
             <h3 className="font-display font-black text-2xl uppercase tracking-widest">Ordine di Trasporto</h3>
             <Truck className="w-6 h-6 text-white opacity-50" />
          </div>

          <div className="p-8 md:p-12 relative z-10">
            <div className="flex flex-col md:flex-row gap-12">
              
              {/* Left Column */}
              <div className="flex-1 space-y-6">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                   <h2 className="font-display font-black text-2xl text-white uppercase mb-4 text-left border-b border-white/10 pb-2">
                     Dettagli Spedizione
                   </h2>

                   <div className="space-y-4">
                     <div className="flex items-start gap-4">
                       <MapPin className="w-6 h-6 text-eezy-yellow shrink-0 mt-1" />
                       <div className="text-left">
                         <p className="text-xs opacity-60 uppercase">Ritiro Merce</p>
                         <p className="font-bold text-lg uppercase">{trip.from}</p>
                       </div>
                     </div>

                     <div className="flex items-start gap-4">
                       <div className="relative">
                           <MapPin className="w-6 h-6 text-eezy-yellow shrink-0 mt-1" />
                           {extras?.deliveryType === 'door' && <Home className="w-3 h-3 text-white absolute -bottom-1 -right-1 bg-green-500 rounded-full p-0.5" />}
                       </div>
                       <div className="text-left">
                         <p className="text-xs opacity-60 uppercase">Consegna Merce ({extras?.deliveryType === 'door' ? 'A Sede' : 'Hub'})</p>
                         <p className="font-bold text-lg uppercase">{trip.to}</p>
                       </div>
                     </div>

                     <div className="flex items-center gap-3 pt-2">
                        <Package className="w-5 h-5 text-eezy-yellow" />
                        <p className="font-bold">Carico: <span className="text-xl text-eezy-yellow ml-2">{bookedQuantity} x {trip.capacityUnit}</span></p>
                     </div>
                     
                     {extras?.wantsInsurance && (
                        <div className="flex items-center gap-3 bg-green-900/30 p-2 rounded-lg border border-green-500/30">
                            <Shield className="w-5 h-5 text-green-400" />
                            <p className="text-sm font-bold text-green-100">Merce Assicurata</p>
                        </div>
                     )}
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-left">
                      <p className="text-xs opacity-60 mb-1">Data Partenza</p>
                      <p className="font-bold flex items-center gap-2"><Calendar className="w-4 h-4"/> {trip.date}</p>
                   </div>
                   <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-left">
                      <p className="text-xs opacity-60 mb-1">Orario</p>
                      <p className="font-bold flex items-center gap-2"><Clock className="w-4 h-4"/> {trip.time}</p>
                   </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="flex-1 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/20 pt-8 md:pt-0 md:pl-12">
                 
                 <div className="mb-8 text-left">
                    <p className="text-sm uppercase font-bold text-gray-400 mb-4">Trasportatore Assegnato</p>
                    <div className="flex items-center gap-4 mb-4">
                       <div className="bg-white/10 p-3 rounded-full">
                          <Truck className="w-8 h-8 text-white" />
                       </div>
                       <div>
                          <p className="font-bold text-xl uppercase">{trip.carrierName}</p>
                          <p className="text-xs opacity-70 uppercase tracking-wider">P.IVA: IT00123456789</p>
                       </div>
                    </div>
                 </div>

                 <div className="mb-8 text-left bg-eezy-yellow/10 p-4 rounded-xl border border-eezy-yellow/20">
                    <p className="font-display font-black text-sm text-eezy-yellow uppercase mb-2">Riepilogo Costi</p>
                    
                    {extras && (
                        <div className="space-y-1 mb-3 text-sm opacity-80 border-b border-white/10 pb-2">
                            <div className="flex justify-between">
                                <span>Nolo</span>
                                <span>€ {(bookedQuantity * trip.price).toFixed(2)}</span>
                            </div>
                            {extras.insuranceCost > 0 && (
                                <div className="flex justify-between text-green-200">
                                    <span>Assicurazione</span>
                                    <span>€ {extras.insuranceCost.toFixed(2)}</span>
                                </div>
                            )}
                            {extras.deliveryCost > 0 && (
                                <div className="flex justify-between text-green-200">
                                    <span>Extra Consegna</span>
                                    <span>€ {extras.deliveryCost.toFixed(2)}</span>
                                </div>
                            )}
                        </div>
                    )}

                    <div className="flex justify-between items-end">
                        <span className="font-bold text-lg">TOTALE</span>
                        <span className="font-display font-black text-4xl text-white">€ {totalPrice.toFixed(2)}</span>
                    </div>
                    <p className="text-xs opacity-60 mt-2">*IVA esclusa. Fattura emessa dal trasportatore.</p>
                 </div>

                 <Button className="w-full py-4 text-sm font-black shadow-white/20 flex items-center justify-center gap-2">
                   <FileText className="w-4 h-4" /> SCARICA DOCUMENTO DI TRASPORTO
                 </Button>
              </div>
            </div>
          </div>
          
           {/* Barcode Strip */}
          <div className="h-12 bg-white flex items-center justify-center overflow-hidden">
             <div className="font-mono text-black tracking-[1em] opacity-50 text-xs truncate w-full text-center">
                |||| || ||| ||||| || |||| ||| || ||||| || |||| |||
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};