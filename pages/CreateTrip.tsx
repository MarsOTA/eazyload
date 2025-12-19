import React from 'react';
import { Button } from '../components/ui/Button';
import { MapPin, User, ChevronLeft, ChevronRight, Truck, Package, Calendar, CheckCircle, Clock, Search, Filter } from 'lucide-react';
import { MOCK_TRIPS, MOCK_RESERVATIONS } from '../constants';

export const CreateTrip: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<'create' | 'bookings'>('create');

  return (
    <div className="bg-blue-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
           <div className="flex items-center gap-4 mb-4 md:mb-0">
             <div className="bg-white p-2 rounded-full border border-eezy-dark/10">
               <Truck className="w-8 h-8 text-eezy-dark" />
             </div>
             <div>
                <h1 className="font-display font-black text-3xl text-eezy-dark uppercase">
                  Area Trasportatori
                </h1>
                <p className="text-sm text-gray-600">Gestisci la tua flotta e i tuoi viaggi</p>
             </div>
           </div>
           <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-eezy-dark text-white px-4 py-2 rounded-full text-sm shadow-lg">
                <User className="w-4 h-4" />
                <span>TransLog S.r.l.</span>
              </div>
           </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2 md:pb-0">
           <button 
             onClick={() => setActiveTab('create')}
             className={`px-6 py-3 rounded-full font-bold uppercase text-sm tracking-wider transition-all whitespace-nowrap ${activeTab === 'create' ? 'bg-eezy-yellow text-eezy-dark shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
           >
             Inserisci Nuova Tratta
           </button>
           <button 
             onClick={() => setActiveTab('bookings')}
             className={`px-6 py-3 rounded-full font-bold uppercase text-sm tracking-wider transition-all whitespace-nowrap ${activeTab === 'bookings' ? 'bg-eezy-yellow text-eezy-dark shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
           >
             Le Mie Prenotazioni
           </button>
        </div>

        {activeTab === 'create' ? (
          /* --- CREATE TRIP FORM --- */
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Step 1: Start */}
            <div className="bg-eezy-dark rounded-3xl p-8 mb-6 shadow-xl relative overflow-hidden">
               <div className="relative z-10">
                  <h2 className="font-display font-black text-2xl text-eezy-yellow uppercase mb-6">
                    1. Punto di Carico (Partenza)
                  </h2>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                     <div>
                        <div className="flex gap-4 mb-4 text-white text-sm">
                           <label className="flex items-center gap-2 cursor-pointer">
                              <input type="radio" name="startType" defaultChecked className="accent-eezy-yellow" />
                              Hub Logistico / Zona Industriale
                           </label>
                           <label className="flex items-center gap-2 cursor-pointer">
                              <input type="radio" name="startType" className="accent-eezy-yellow" />
                              Indirizzo Specifico
                           </label>
                        </div>
                        <input 
                          type="text" 
                          placeholder="Es. Interporto Bologna, Blocco 4" 
                          className="w-full bg-gray-50 text-eezy-dark p-4 rounded-xl focus:ring-4 focus:ring-eezy-yellow/50 outline-none"
                        />
                     </div>
                     
                     {/* Map Placeholder */}
                     <div className="bg-[#e6f4f1] rounded-xl h-48 md:h-64 relative overflow-hidden border-4 border-white">
                        <img 
                          src="https://picsum.photos/600/400?grayscale" 
                          className="w-full h-full object-cover opacity-60 mix-blend-multiply" 
                          alt="Map"
                        />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-red-600">
                           <MapPin className="w-10 h-10 drop-shadow-lg fill-red-600 text-white" />
                        </div>
                     </div>
                  </div>

                  <div className="mt-6">
                     <Button className="w-full uppercase font-black tracking-wider">Conferma Punto di Carico</Button>
                  </div>
               </div>
            </div>

            {/* Step 2: Destination */}
            <div className="bg-eezy-yellow rounded-3xl p-8 mb-6 shadow-xl">
               <h2 className="font-display font-black text-2xl text-eezy-dark uppercase mb-4">
                 2. Destinazione (Fine Viaggio)
               </h2>
               <Button className="bg-eezy-dark text-white hover:bg-gray-800 text-sm font-bold uppercase px-8">
                 Imposta Destinazione
               </Button>
            </div>

            {/* Step 3: Capacity Details */}
            <div className="bg-eezy-dark rounded-3xl p-8 shadow-xl text-white">
               <h2 className="font-display font-black text-2xl text-eezy-yellow uppercase mb-2">
                 3. Dettagli Spazio e Costi
               </h2>
               <p className="text-gray-300 text-sm mb-8 max-w-lg">
                 Definisci quanto spazio hai disponibile nel veicolo e il costo per unità (es. per pallet o per metro cubo).
               </p>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                     
                     {/* Capacity Input */}
                     <div>
                        <label className="text-xs uppercase font-bold text-gray-400 mb-1 block">Spazio Disponibile</label>
                        <div className="flex items-center justify-between bg-[#1a5f70] p-4 rounded-xl">
                           <div className="flex items-center gap-4">
                              <Package className="text-eezy-yellow" />
                              <input type="number" defaultValue={3} className="bg-transparent text-white font-bold text-xl w-16 outline-none text-center" />
                              <select className="bg-[#0f3c49] text-white p-1 rounded text-sm outline-none">
                                 <option>Pallet (EPAL)</option>
                                 <option>Metri Cubi (m³)</option>
                                 <option>Metri Lineari (LDM)</option>
                              </select>
                           </div>
                           <div className="flex flex-col ml-4">
                              <button className="bg-eezy-yellow text-eezy-dark w-6 h-4 flex items-center justify-center rounded-t text-xs mb-px hover:bg-white"><ChevronLeft className="rotate-90 w-3 h-3"/></button>
                              <button className="bg-eezy-yellow text-eezy-dark w-6 h-4 flex items-center justify-center rounded-b text-xs hover:bg-white"><ChevronRight className="rotate-90 w-3 h-3"/></button>
                           </div>
                        </div>
                     </div>

                     {/* Price Input */}
                     <div>
                         <label className="text-xs uppercase font-bold text-gray-400 mb-1 block">Prezzo per Unità</label>
                        <div className="relative">
                           <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">€</span>
                           <input 
                             type="number" 
                             placeholder="0.00"
                             className="w-full bg-[#1a5f70] p-4 pl-10 rounded-xl placeholder-gray-300 text-white outline-none focus:ring-2 focus:ring-eezy-yellow"
                           />
                        </div>
                     </div>

                     <Button className="w-full uppercase font-black">Pubblica Tratta Vuota</Button>
                  </div>

                  {/* Calendar Mockup */}
                  <div className="bg-white text-eezy-dark rounded-3xl p-6">
                     <div className="flex justify-between items-center mb-4">
                        <ChevronLeft className="w-5 h-5 cursor-pointer text-gray-400" />
                        <span className="font-display font-black text-xl uppercase tracking-wider">Gennaio 2024</span>
                        <ChevronRight className="w-5 h-5 cursor-pointer text-gray-400" />
                     </div>
                     {/* Simplified Grid */}
                     <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-gray-400 mb-2">
                        <span>L</span><span>M</span><span>M</span><span>G</span><span>V</span><span>S</span><span>D</span>
                     </div>
                     <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium text-gray-600">
                        <span className="opacity-30">29</span><span className="opacity-30">30</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                        <span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span>
                        <span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span className="bg-eezy-yellow text-white w-6 h-6 rounded-full flex items-center justify-center mx-auto shadow-md">19</span><span>20</span>
                        <span>21</span><span>22</span><span>23</span><span>24</span><span>25</span><span>26</span><span>27</span>
                        <span>28</span><span>29</span><span>30</span><span>31</span><span className="opacity-30">1</span><span className="opacity-30">2</span><span className="opacity-30">3</span>
                     </div>
                     
                     <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col items-center">
                        <label className="text-xs font-bold uppercase mb-2">Orario di Partenza</label>
                        <div className="flex gap-4 text-2xl font-black font-display text-eezy-dark">
                           <span>08</span>
                           <span>:</span>
                           <span>30</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        ) : (
          /* --- BOOKINGS DASHBOARD --- */
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
             
             {/* Dashboard Stats */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
               <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-eezy-dark">
                 <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Guadagno Totale</p>
                 <p className="font-display font-black text-3xl text-eezy-dark mt-2">€ 1.090,00</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-eezy-yellow">
                 <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Carichi Prenotati</p>
                 <p className="font-display font-black text-3xl text-eezy-dark mt-2">3</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-green-500">
                 <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Viaggi Completati</p>
                 <p className="font-display font-black text-3xl text-eezy-dark mt-2">12</p>
               </div>
             </div>

             {/* Filter Bar */}
             <div className="bg-white p-4 rounded-xl shadow-md mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="relative w-full md:w-96">
                   <input type="text" placeholder="Cerca prenotazione, azienda..." className="w-full bg-gray-50 pl-10 pr-4 py-2 rounded-lg text-sm outline-none focus:ring-2 focus:ring-eezy-yellow/50" />
                   <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                   <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-xs font-bold uppercase text-gray-600 hover:bg-gray-200">
                      <Filter className="w-3 h-3" /> Filtra
                   </button>
                   <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-xs font-bold uppercase text-gray-600 hover:bg-gray-200">
                      Export CSV
                   </button>
                </div>
             </div>

             {/* Reservations List */}
             <div className="space-y-4">
               {MOCK_RESERVATIONS.map((reservation) => {
                 const trip = MOCK_TRIPS.find(t => t.id === reservation.tripId);
                 if (!trip) return null;

                 return (
                   <div key={reservation.id} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:border-eezy-yellow transition-colors relative overflow-hidden group">
                      
                      {/* Status Badge */}
                      <div className={`absolute top-0 right-0 px-4 py-1 rounded-bl-xl text-xs font-bold uppercase tracking-wider
                        ${reservation.status === 'confirmed' ? 'bg-green-100 text-green-700' : 
                          reservation.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'}
                      `}>
                        {reservation.status === 'confirmed' && 'Confermata'}
                        {reservation.status === 'pending' && 'In Attesa'}
                        {reservation.status === 'completed' && 'Completata'}
                      </div>

                      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                         
                         {/* Trip Info */}
                         <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                               <span className="text-xs font-bold bg-eezy-dark text-white px-2 py-0.5 rounded">ID: {reservation.id}</span>
                               <span className="text-xs text-gray-400">{reservation.bookingDate}</span>
                            </div>
                            <h3 className="font-display font-black text-lg text-eezy-dark flex items-center gap-2">
                               {trip.from} <ChevronRight className="w-4 h-4 text-gray-400" /> {trip.to}
                            </h3>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                               <div className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4 text-eezy-yellow" /> {trip.date}
                               </div>
                               <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4 text-eezy-yellow" /> {trip.time}
                               </div>
                            </div>
                         </div>

                         {/* Customer Info */}
                         <div className="flex-1 border-l-2 border-gray-100 pl-0 md:pl-6">
                            <p className="text-xs font-bold uppercase text-gray-400 mb-1">Cliente</p>
                            <p className="font-bold text-eezy-dark text-lg">{reservation.companyName}</p>
                            <p className="text-sm text-gray-500">Carico: <span className="text-eezy-dark font-semibold">{reservation.quantity} {trip.capacityUnit}</span></p>
                         </div>

                         {/* Price & Action */}
                         <div className="text-right flex flex-col items-end min-w-[120px]">
                            <p className="text-xs font-bold uppercase text-gray-400 mb-1">Totale</p>
                            <p className="font-display font-black text-2xl text-eezy-dark">€ {reservation.totalPrice}</p>
                            
                            <div className="mt-2 flex gap-2">
                               <Button size="sm" variant="outline" className="text-xs border-gray-300 text-gray-600 hover:text-eezy-dark">
                                  Dettagli
                               </Button>
                            </div>
                         </div>

                      </div>
                   </div>
                 );
               })}
             </div>

             <div className="text-center mt-8">
                <Button variant="ghost" className="text-xs">Carica altre prenotazioni</Button>
             </div>
          </div>
        )}

      </div>
    </div>
  );
};