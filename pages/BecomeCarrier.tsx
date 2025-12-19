import React, { useState } from 'react';
import { Truck, ShieldCheck, FileCheck, Coins, ArrowRight, Upload, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';

export const BecomeCarrier: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: '',
    vat: '',
    email: '',
    insuranceFile: null as File | null,
    alboFile: null as File | null
  });
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'insurance' | 'albo') => {
    if (e.target.files && e.target.files[0]) {
       setFormData(prev => ({ ...prev, [type === 'insurance' ? 'insuranceFile' : 'alboFile']: e.target.files![0] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      // In a real app, this would register the user and redirect to dashboard
      setTimeout(() => navigate('/login'), 3000);
    }, 1500);
  };

  if (submitted) {
     return (
        <div className="min-h-screen bg-white flex items-center justify-center p-4">
           <div className="text-center max-w-lg">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                 <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="font-display font-black text-3xl text-eezy-dark mb-4">Richiesta Inviata!</h2>
              <p className="text-gray-600 mb-8">
                 Il nostro team verificherà la tua documentazione (Albo e Assicurazione) nelle prossime 24 ore. Riceverai una mail di conferma per attivare il tuo account.
              </p>
              <p className="text-sm text-gray-400">Verrai reindirizzato al login...</p>
           </div>
        </div>
     )
  }

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-eezy-dark text-white py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-12">
           <div className="md:w-1/2">
              <span className="text-eezy-yellow font-bold uppercase tracking-wider text-sm mb-2 block">Per Autotrasportatori</span>
              <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
                Trasforma i tuoi <br/>
                <span className="text-eezy-yellow">viaggi a vuoto</span> in profitti.
              </h1>
              <p className="text-gray-300 text-lg mb-8 max-w-lg">
                Non viaggiare mai più scarico. Unisciti al network EezyLoad, carica i tuoi documenti e trova carichi sulla tua rotta di ritorno.
              </p>
              <div className="flex gap-4">
                 <Button onClick={() => document.getElementById('onboarding-form')?.scrollIntoView({ behavior: 'smooth'})}>
                    Inizia Ora
                 </Button>
              </div>
           </div>
           
           <div className="md:w-1/2 relative">
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 relative">
                 <div className="absolute -top-6 -right-6 bg-eezy-yellow text-eezy-dark p-4 rounded-xl shadow-lg animate-bounce">
                    <p className="font-bold font-display text-sm uppercase">Guadagno Extra</p>
                    <p className="font-black text-2xl">+ €1.200/mese</p>
                 </div>
                 <img 
                   src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800" 
                   alt="Truck Driver" 
                   className="rounded-2xl shadow-2xl opacity-90"
                 />
              </div>
           </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
         <div className="container mx-auto px-4">
            <h2 className="text-center font-display font-black text-3xl text-eezy-dark uppercase mb-16">Perché unirsi a noi?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
               <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-eezy-yellow">
                  <Coins className="w-12 h-12 text-eezy-dark mb-4" />
                  <h3 className="font-bold text-xl mb-2">Zero Costi Fissi</h3>
                  <p className="text-gray-600 text-sm">Nessun abbonamento mensile. Paghi una piccola commissione solo quando confermi un viaggio.</p>
               </div>
               <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-eezy-yellow">
                  <ShieldCheck className="w-12 h-12 text-eezy-dark mb-4" />
                  <h3 className="font-bold text-xl mb-2">Pagamenti Garantiti</h3>
                  <p className="text-gray-600 text-sm">Il pagamento viene bloccato al momento della prenotazione e rilasciato alla consegna.</p>
               </div>
               <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-eezy-yellow">
                  <FileCheck className="w-12 h-12 text-eezy-dark mb-4" />
                  <h3 className="font-bold text-xl mb-2">Network Verificato</h3>
                  <p className="text-gray-600 text-sm">Solo aziende verificate. Richiediamo documenti in regola per garantire la qualità del servizio.</p>
               </div>
            </div>
         </div>
      </section>

      {/* Onboarding Form */}
      <section id="onboarding-form" className="py-20 bg-white">
         <div className="container mx-auto px-4 max-w-3xl">
            <div className="bg-blue-50 rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-blue-100">
               <div className="text-center mb-10">
                  <h2 className="font-display font-black text-3xl text-eezy-dark uppercase mb-2">Registrati come Partner</h2>
                  <p className="text-gray-600">Compila il form e carica i documenti richiesti per accreditarti.</p>
               </div>

               <form onSubmit={handleSubmit} className="space-y-8">
                  
                  {/* Company Info */}
                  <div className="space-y-4">
                     <h3 className="font-bold text-eezy-dark uppercase text-sm border-b border-gray-200 pb-2">Dati Aziendali</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input 
                          type="text" 
                          placeholder="Ragione Sociale" 
                          required
                          className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-eezy-yellow bg-white shadow-sm"
                          onChange={e => setFormData({...formData, companyName: e.target.value})}
                        />
                         <input 
                          type="text" 
                          placeholder="Partita IVA" 
                          required
                          className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-eezy-yellow bg-white shadow-sm"
                          onChange={e => setFormData({...formData, vat: e.target.value})}
                        />
                     </div>
                     <input 
                          type="email" 
                          placeholder="Email Aziendale" 
                          required
                          className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-eezy-yellow bg-white shadow-sm"
                          onChange={e => setFormData({...formData, email: e.target.value})}
                        />
                  </div>

                  {/* Documents Upload */}
                  <div className="space-y-6">
                     <h3 className="font-bold text-eezy-dark uppercase text-sm border-b border-gray-200 pb-2">Documenti Obbligatori</h3>
                     
                     {/* Insurance Upload */}
                     <div className={`border-2 border-dashed rounded-xl p-6 transition-colors ${formData.insuranceFile ? 'border-green-400 bg-green-50' : 'border-gray-300 bg-white hover:border-eezy-dark'}`}>
                        <div className="flex items-start gap-4">
                           <div className="bg-eezy-light p-3 rounded-full text-eezy-dark">
                              <ShieldCheck className="w-6 h-6" />
                           </div>
                           <div className="flex-grow">
                              <p className="font-bold text-eezy-dark">Assicurazione R.C. Vettoriale</p>
                              <p className="text-xs text-gray-500 mb-2">Carica una copia della tua polizza merci in corso di validità.</p>
                              
                              <label className="cursor-pointer inline-flex items-center gap-2 text-sm font-bold text-eezy-dark hover:text-eezy-orange transition-colors">
                                 <Upload className="w-4 h-4" />
                                 {formData.insuranceFile ? formData.insuranceFile.name : 'Seleziona File (PDF, JPG)'}
                                 <input type="file" accept=".pdf,.jpg,.png" className="hidden" onChange={(e) => handleFileChange(e, 'insurance')} required />
                              </label>
                           </div>
                           {formData.insuranceFile && <CheckCircle className="w-6 h-6 text-green-500" />}
                        </div>
                     </div>

                     {/* Albo Upload */}
                     <div className={`border-2 border-dashed rounded-xl p-6 transition-colors ${formData.alboFile ? 'border-green-400 bg-green-50' : 'border-gray-300 bg-white hover:border-eezy-dark'}`}>
                        <div className="flex items-start gap-4">
                           <div className="bg-eezy-light p-3 rounded-full text-eezy-dark">
                              <FileCheck className="w-6 h-6" />
                           </div>
                           <div className="flex-grow">
                              <p className="font-bold text-eezy-dark">Certificato Albo Autotrasportatori</p>
                              <p className="text-xs text-gray-500 mb-2">Per garantire la professionalità, richiediamo l'iscrizione all'albo.</p>
                              
                              <label className="cursor-pointer inline-flex items-center gap-2 text-sm font-bold text-eezy-dark hover:text-eezy-orange transition-colors">
                                 <Upload className="w-4 h-4" />
                                 {formData.alboFile ? formData.alboFile.name : 'Seleziona File (PDF, JPG)'}
                                 <input type="file" accept=".pdf,.jpg,.png" className="hidden" onChange={(e) => handleFileChange(e, 'albo')} required />
                              </label>
                           </div>
                           {formData.alboFile && <CheckCircle className="w-6 h-6 text-green-500" />}
                        </div>
                     </div>
                  </div>

                  <Button fullWidth size="lg" className="py-6 text-lg shadow-xl mt-4">
                     Invia Richiesta di Iscrizione <ArrowRight className="ml-2 w-6 h-6" />
                  </Button>

               </form>
            </div>
         </div>
      </section>
    </div>
  );
};