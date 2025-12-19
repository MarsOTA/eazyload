import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_TRIPS } from '../constants';
import { Calendar, Clock, MapPin, Truck, Package, ArrowUp, ArrowDown, Box, Shield, Home, Building2, Info } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const TripDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const trip = MOCK_TRIPS.find(t => t.id === id);
  
  const [quantity, setQuantity] = React.useState(1);
  const [declaredValue, setDeclaredValue] = React.useState<number | ''>('');
  const [wantsInsurance, setWantsInsurance] = React.useState(false);
  const [deliveryType, setDeliveryType] = React.useState<'hub' | 'door'>('hub');

  if (!trip) {
    return <div className="p-10 text-center">Tratta non trovata. <Button onClick={() => navigate('/')}>Torna alla home</Button></div>;
  }

  // Calculations
  const basePrice = quantity * trip.price;
  const insuranceCost = wantsInsurance && declaredValue ? (Number(declaredValue) * 0.05) : 0;
  const deliveryCost = deliveryType === 'door' ? 50 : 0; // Flat fee €50 for door to door
  const totalPrice = basePrice + insuranceCost + deliveryCost;

  const handleBooking = () => {
    navigate('/confirmation', { 
      state: { 
        trip, 
        bookedQuantity: quantity,
        extras: {
            insuranceCost,
            deliveryCost,
            totalPrice,
            deliveryType,
            wantsInsurance
        }
      } 
    });
  };

  return (
    <div className="bg-[#fcf8ee] min-h-screen pb-20">
      <div className="container mx-auto px-4 py-8">
        
        {/* Header Icon */}
        <div className="flex justify-center mb-6">
          <div className="flex flex-col items-center">
             <Truck className="w-16 h-16 text-eezy-dark" strokeWidth={1.5} />
             <h1 className="font-display font-black text-4xl text-eezy-dark mt-2 uppercase">Dettagli Trasporto</h1>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-eezy-dark rounded-[3rem] p-6 md:p-12 text-white relative shadow-2xl max-w-5xl mx-auto overflow-hidden">
          
          {/* Route Info */}
          <div className="text-center mb-12 relative z-10">
            <div className="flex items-center justify-center gap-2 text-eezy-yellow mb-2">
              <MapPin className="w-6 h-6" />
              <span className="font-bold uppercase tracking-widest text-sm">Tratta Empty Leg</span>
            </div>
            <h2 className="font-display font-black text-4xl md:text-5xl uppercase leading-tight mb-8">
              {trip.from} <span className="text-eezy-yellow mx-2">-&gt;</span> {trip.to}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="text-left md:text-right border-l-4 md:border-l-0 md:border-r-4 border-eezy-yellow pl-4 md:pr-4">
                <p className="font-bold text-lg uppercase flex items-center md:justify-end gap-2">
                   <Box className="w-5 h-5" /> Hub di Carico:
                </p>
                <p className="font-display font-black text-xl md:text-2xl mt-1 uppercase text-[#aed9e0]">
                  {trip.from}
                </p>
              </div>
              <div className="text-left border-l-4 border-eezy-yellow pl-4">
                 <p className="font-bold text-lg uppercase flex items-center gap-2">
                   <MapPin className="w-5 h-5" /> Hub di Scarico:
                </p>
                <p className="font-display font-black text-xl md:text-2xl mt-1 uppercase text-[#aed9e0]">
                  {trip.to}
                </p>
              </div>
            </div>

            {/* Vehicle Info Center */}
            <div className="mt-12 flex flex-col items-center">
               <Truck className="w-12 h-12 text-eezy-yellow mb-2" />
               <div className="border-t border-b border-dashed border-white/30 py-2 px-8">
                 <p className="font-display font-bold uppercase text-xl">{trip.vehicleType}</p>
                 <p className="text-eezy-yellow font-bold uppercase text-sm tracking-wider">Spazio: {trip.spaceAvailable}</p>
               </div>
            </div>
          </div>

          {/* Booking Section Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
             
             {/* Left Card: Date/Time + Upselling */}
             <div className="bg-[#14596b] rounded-3xl p-8 relative flex flex-col gap-6">
                
                {/* Time Info */}
                <div className="flex justify-between items-start border-b border-white/10 pb-6">
                    <div>
                      <h3 className="font-display font-black text-lg uppercase text-eezy-yellow mb-1">Data Partenza</h3>
                      <p className="font-display font-bold text-2xl">{trip.date}</p>
                    </div>
                    <div className="text-right">
                       <h3 className="font-display font-black text-lg uppercase text-eezy-yellow mb-1">Orario</h3>
                       <p className="font-display font-bold text-2xl">{trip.time}</p>
                    </div>
                </div>

                {/* Upselling Section */}
                <div>
                   <h3 className="font-display font-black text-lg uppercase mb-4 flex items-center gap-2">
                     Servizi Aggiuntivi
                   </h3>

                   {/* Insurance */}
                   <div className="bg-[#0f3c49] p-4 rounded-xl mb-4 border border-white/10">
                      <div className="flex items-start gap-3 mb-3">
                         <Shield className={`w-6 h-6 ${wantsInsurance ? 'text-green-400' : 'text-gray-400'}`} />
                         <div className="flex-grow">
                            <div className="flex items-center justify-between">
                               <label className="font-bold cursor-pointer select-none">Assicurazione Merci</label>
                               <input 
                                 type="checkbox" 
                                 checked={wantsInsurance}
                                 onChange={(e) => setWantsInsurance(e.target.checked)}
                                 className="w-5 h-5 accent-eezy-yellow"
                               />
                            </div>
                            <p className="text-xs text-gray-300 mt-1">Copertura totale danni (+5% del valore).</p>
                         </div>
                      </div>
                      
                      {wantsInsurance && (
                         <div className="animate-in fade-in slide-in-from-top-2">
                            <label className="text-xs uppercase font-bold text-gray-400 mb-1 block">Valore Merce Dichiarato (€)</label>
                            <input 
                              type="number" 
                              value={declaredValue}
                              onChange={(e) => setDeclaredValue(Number(e.target.value))}
                              placeholder="Es. 1000"
                              className="w-full bg-[#1a5f70] p-2 rounded-lg text-white outline-none focus:ring-1 focus:ring-eezy-yellow text-sm"
                            />
                            {declaredValue && (
                               <p className="text-right text-xs text-green-400 mt-1 font-bold">+ €{(Number(declaredValue) * 0.05).toFixed(2)}</p>
                            )}
                         </div>
                      )}
                   </div>

                   {/* Delivery Type */}
                   <div className="bg-[#0f3c49] p-4 rounded-xl border border-white/10">
                      <p className="font-bold mb-3 flex items-center gap-2"><Truck className="w-4 h-4" /> Modalità Consegna</p>
                      <div className="flex gap-2">
                         <button 
                           onClick={() => setDeliveryType('hub')}
                           className={`flex-1 p-2 rounded-lg text-xs font-bold border transition-all flex flex-col items-center gap-1
                             ${deliveryType === 'hub' ? 'bg-white text-eezy-dark border-white' : 'bg-transparent text-gray-400 border-gray-600 hover:border-gray-400'}`}
                         >
                            <Building2 className="w-4 h-4" />
                            Hub-to-Hub
                            <span className="opacity-70 font-normal">Incluso</span>
                         </button>
                         <button 
                           onClick={() => setDeliveryType('door')}
                           className={`flex-1 p-2 rounded-lg text-xs font-bold border transition-all flex flex-col items-center gap-1
                             ${deliveryType === 'door' ? 'bg-white text-eezy-dark border-white' : 'bg-transparent text-gray-400 border-gray-600 hover:border-gray-400'}`}
                         >
                            <Home className="w-4 h-4" />
                            Door-to-Door
                            <span className="text-green-500 font-black">+ €50</span>
                         </button>
                      </div>
                   </div>

                </div>
             </div>

             {/* Right Card: Selection & Price */}
             <div className="bg-[#14596b] rounded-3xl p-8 relative flex flex-col justify-between group hover:scale-[1.01] transition-transform shadow-xl border border-white/10">
                <div className="mb-8">
                  <h3 className="font-display font-black text-xl uppercase flex items-center gap-2 mb-4">
                    <Package className="w-6 h-6 text-eezy-yellow" /> Quantità ({trip.capacityUnit})
                  </h3>
                  
                  <div className="flex items-stretch h-16 max-w-xs mb-2">
                     <div className="bg-[#0f3c49] flex-grow flex items-center justify-center rounded-l-lg text-4xl font-black font-display text-white">
                       {quantity}
                     </div>
                     <div className="flex flex-col w-12">
                       <button 
                        onClick={() => setQuantity(Math.min(quantity + 1, trip.maxQuantity))}
                        className="bg-eezy-yellow hover:bg-yellow-400 h-1/2 rounded-tr-lg flex items-center justify-center text-eezy-dark"
                       >
                         <ArrowUp size={20} />
                       </button>
                       <button 
                        onClick={() => setQuantity(Math.max(quantity - 1, 1))}
                        className="bg-eezy-yellow hover:bg-yellow-400 h-1/2 rounded-br-lg flex items-center justify-center text-eezy-dark border-t border-eezy-dark/20"
                       >
                         <ArrowDown size={20} />
                       </button>
                     </div>
                  </div>
                  <p className="text-gray-300 text-sm">Tariffa Base: €{trip.price} / {trip.capacityUnit}</p>
                </div>

                <div className="space-y-2 mb-8 border-t border-white/10 pt-4">
                   <div className="flex justify-between text-sm text-gray-300">
                      <span>Nolo ({quantity} x €{trip.price})</span>
                      <span>€ {basePrice.toFixed(2)}</span>
                   </div>
                   {insuranceCost > 0 && (
                     <div className="flex justify-between text-sm text-green-300">
                        <span className="flex items-center gap-1"><Shield className="w-3 h-3"/> Assicurazione (5%)</span>
                        <span>€ {insuranceCost.toFixed(2)}</span>
                     </div>
                   )}
                   {deliveryCost > 0 && (
                     <div className="flex justify-between text-sm text-green-300">
                        <span className="flex items-center gap-1"><Home className="w-3 h-3"/> Consegna Sede</span>
                        <span>€ {deliveryCost.toFixed(2)}</span>
                     </div>
                   )}
                </div>

                <div className="mb-4">
                   <h3 className="font-display font-black text-xl uppercase flex items-center gap-2 mb-0 text-eezy-yellow">
                    € Totale Stimato
                  </h3>
                  <p className="font-display font-black text-6xl text-white">
                    € {totalPrice.toFixed(2)}
                  </p>
                </div>

                <Button 
                  onClick={handleBooking}
                  className="w-full py-4 text-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  PRENOTA ORA
                </Button>
             </div>
          </div>

          {/* Background Illustration of Landscape */}
          <div className="absolute bottom-0 left-0 w-full h-1/3 z-0 opacity-20 pointer-events-none">
             <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full fill-white">
                <path d="M0 100 L0 80 L 20 80 L 20 60 L 40 60 L 40 90 L 100 90 L 100 100 Z" />
             </svg>
          </div>
        </div>
      </div>
    </div>
  );
};