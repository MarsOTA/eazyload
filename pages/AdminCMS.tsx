import React, { useState } from 'react';
import { useContent, AppContent } from '../context/ContentContext';
import { Button } from '../components/ui/Button';
import { Save, RotateCcw, Layout, Type, Image as ImageIcon } from 'lucide-react';

export const AdminCMS: React.FC = () => {
  const { content, updateContent, resetContent } = useContent();
  const [localContent, setLocalContent] = useState<AppContent>(content);
  const [activeTab, setActiveTab] = useState<'branding' | 'hero' | 'features'>('branding');

  // Sync local state when global state changes (e.g. on reset)
  React.useEffect(() => {
    setLocalContent(content);
  }, [content]);

  const handleChange = (section: keyof AppContent, key: string, value: string) => {
    setLocalContent((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };

  const handleSave = () => {
    updateContent(localContent);
    alert('Contenuti aggiornati con successo!');
  };

  const handleReset = () => {
    if (confirm('Sei sicuro di voler ripristinare i contenuti originali?')) {
      resetContent();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-eezy-dark text-white py-12 mb-8">
        <div className="container mx-auto px-4">
          <h1 className="font-display font-black text-3xl uppercase">CMS Dashboard</h1>
          <p className="opacity-80">Gestisci i contenuti della tua applicazione in tempo reale.</p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden sticky top-24">
              <button
                onClick={() => setActiveTab('branding')}
                className={`w-full text-left p-4 font-bold flex items-center gap-3 border-b border-gray-100 transition-colors ${activeTab === 'branding' ? 'bg-eezy-yellow text-eezy-dark' : 'hover:bg-gray-50'}`}
              >
                <Layout className="w-5 h-5" /> Branding & Logo
              </button>
              <button
                onClick={() => setActiveTab('hero')}
                className={`w-full text-left p-4 font-bold flex items-center gap-3 border-b border-gray-100 transition-colors ${activeTab === 'hero' ? 'bg-eezy-yellow text-eezy-dark' : 'hover:bg-gray-50'}`}
              >
                <Type className="w-5 h-5" /> Hero Section
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`w-full text-left p-4 font-bold flex items-center gap-3 transition-colors ${activeTab === 'features' ? 'bg-eezy-yellow text-eezy-dark' : 'hover:bg-gray-50'}`}
              >
                <ImageIcon className="w-5 h-5" /> Sezioni & Features
              </button>
            </div>
            
            <div className="mt-6 space-y-3">
              <Button onClick={handleSave} fullWidth className="flex items-center justify-center gap-2 py-3 shadow-lg">
                <Save className="w-4 h-4" /> Salva Modifiche
              </Button>
              <Button onClick={handleReset} variant="outline" fullWidth className="flex items-center justify-center gap-2 border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600">
                <RotateCcw className="w-4 h-4" /> Ripristina Default
              </Button>
            </div>
          </div>

          {/* Editor Area */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              
              {activeTab === 'branding' && (
                <div className="space-y-6 animate-in fade-in">
                  <h2 className="font-display font-black text-2xl uppercase text-eezy-dark mb-4">Branding</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Nome Brand (Prefisso)</label>
                      <input 
                        type="text" 
                        value={localContent.branding.namePrefix}
                        onChange={(e) => handleChange('branding', 'namePrefix', e.target.value)}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-eezy-yellow outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Nome Brand (Suffisso - Giallo)</label>
                      <input 
                        type="text" 
                        value={localContent.branding.nameSuffix}
                        onChange={(e) => handleChange('branding', 'nameSuffix', e.target.value)}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-eezy-yellow outline-none"
                      />
                    </div>
                  </div>
                  <div className="mt-8 p-6 bg-gray-100 rounded-xl text-center">
                    <p className="text-xs uppercase text-gray-500 mb-2">Anteprima Logo</p>
                    <span className="font-display font-black text-3xl tracking-tighter text-eezy-dark">
                      {localContent.branding.namePrefix}<span className="text-eezy-yellow">{localContent.branding.nameSuffix}</span>
                    </span>
                  </div>
                </div>
              )}

              {activeTab === 'hero' && (
                <div className="space-y-6 animate-in fade-in">
                  <h2 className="font-display font-black text-2xl uppercase text-eezy-dark mb-4">Hero Section</h2>
                  
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Titolo Principale (Riga 1)</label>
                    <input 
                      type="text" 
                      value={localContent.hero.titleLine1}
                      onChange={(e) => handleChange('hero', 'titleLine1', e.target.value)}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-eezy-yellow outline-none font-display font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Titolo Principale (Riga 2 - Giallo)</label>
                    <input 
                      type="text" 
                      value={localContent.hero.titleLine2}
                      onChange={(e) => handleChange('hero', 'titleLine2', e.target.value)}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-eezy-yellow outline-none font-display font-bold text-eezy-orange"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Sottotitolo / Descrizione</label>
                    <textarea 
                      value={localContent.hero.subtitle}
                      onChange={(e) => handleChange('hero', 'subtitle', e.target.value)}
                      rows={3}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-eezy-yellow outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Testo Bottone CTA</label>
                    <input 
                      type="text" 
                      value={localContent.hero.ctaText}
                      onChange={(e) => handleChange('hero', 'ctaText', e.target.value)}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-eezy-yellow outline-none"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'features' && (
                <div className="space-y-8 animate-in fade-in">
                  
                  {/* Middle Section */}
                  <div>
                    <h3 className="font-bold text-lg border-b border-gray-200 pb-2 mb-4">Sezione Centrale (Illustrazione)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Titolo</label>
                        <input 
                          type="text" 
                          value={localContent.middleSection.title}
                          onChange={(e) => handleChange('middleSection', 'title', e.target.value)}
                          className="w-full p-3 border border-gray-200 rounded-lg outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Evidenziato (Giallo)</label>
                        <input 
                          type="text" 
                          value={localContent.middleSection.highlight}
                          onChange={(e) => handleChange('middleSection', 'highlight', e.target.value)}
                          className="w-full p-3 border border-gray-200 rounded-lg outline-none"
                        />
                      </div>
                    </div>
                    <div className="mt-4">
                       <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Descrizione</label>
                        <textarea 
                          value={localContent.middleSection.description}
                          onChange={(e) => handleChange('middleSection', 'description', e.target.value)}
                          rows={2}
                          className="w-full p-3 border border-gray-200 rounded-lg outline-none"
                        />
                    </div>
                  </div>

                  {/* Benefits Section */}
                  <div>
                    <h3 className="font-bold text-lg border-b border-gray-200 pb-2 mb-4">Sezione Benefits (Gialla)</h3>
                    <div className="mb-4">
                       <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Titolo Sezione</label>
                        <input 
                          type="text" 
                          value={localContent.benefits.title}
                          onChange={(e) => handleChange('benefits', 'title', e.target.value)}
                          className="w-full p-3 border border-gray-200 rounded-lg outline-none"
                        />
                    </div>

                    <div className="space-y-6">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="font-bold text-sm mb-2">Card 1</p>
                        <input type="text" value={localContent.benefits.card1Title} onChange={(e) => handleChange('benefits', 'card1Title', e.target.value)} className="w-full mb-2 p-2 rounded border border-gray-200" placeholder="Titolo" />
                        <textarea value={localContent.benefits.card1Text} onChange={(e) => handleChange('benefits', 'card1Text', e.target.value)} className="w-full p-2 rounded border border-gray-200" placeholder="Testo" rows={2} />
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="font-bold text-sm mb-2">Card 2</p>
                        <input type="text" value={localContent.benefits.card2Title} onChange={(e) => handleChange('benefits', 'card2Title', e.target.value)} className="w-full mb-2 p-2 rounded border border-gray-200" placeholder="Titolo" />
                        <textarea value={localContent.benefits.card2Text} onChange={(e) => handleChange('benefits', 'card2Text', e.target.value)} className="w-full p-2 rounded border border-gray-200" placeholder="Testo" rows={2} />
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="font-bold text-sm mb-2">Card 3</p>
                        <input type="text" value={localContent.benefits.card3Title} onChange={(e) => handleChange('benefits', 'card3Title', e.target.value)} className="w-full mb-2 p-2 rounded border border-gray-200" placeholder="Titolo" />
                        <textarea value={localContent.benefits.card3Text} onChange={(e) => handleChange('benefits', 'card3Text', e.target.value)} className="w-full p-2 rounded border border-gray-200" placeholder="Testo" rows={2} />
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};