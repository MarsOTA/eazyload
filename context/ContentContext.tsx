import React, { createContext, useState, useEffect, useContext } from 'react';

// Define the shape of our editable content
export interface AppContent {
  branding: {
    namePrefix: string;
    nameSuffix: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaText: string;
  };
  middleSection: {
    title: string;
    highlight: string;
    description: string;
  };
  benefits: {
    title: string;
    card1Title: string;
    card1Text: string;
    card2Title: string;
    card2Text: string;
    card3Title: string;
    card3Text: string;
  };
}

// Default content (what is currently hardcoded)
const defaultContent: AppContent = {
  branding: {
    namePrefix: 'Eezy',
    nameSuffix: 'LOAD',
  },
  hero: {
    titleLine1: 'Trasporta e Risparmia,',
    titleLine2: 'Prenota un viaggio a vuoto',
    subtitle: 'Trova trasportatori che stanno già percorrendo la tua tratta e risparmia fino al 50% sulle tue spedizioni.',
    ctaText: 'Trova Carico',
  },
  middleSection: {
    title: 'Spedizioni Smart &',
    highlight: 'Green',
    description: 'Ottimizza la logistica sfruttando i viaggi di ritorno degli autotrasportatori. Meno camion vuoti, meno CO2, più risparmio.',
  },
  benefits: {
    title: 'Perché EezyLoad?',
    card1Title: '-50% sui Costi',
    card1Text: 'Accedendo alle tariffe "empty leg", riduci drasticamente i costi di spedizione rispetto ai corrieri tradizionali.',
    card2Title: 'Affidabilità Top',
    card2Text: 'Solo trasportatori verificati con licenza, DURC e assicurazione merci. La tua merce viaggia in mani sicure.',
    card3Title: 'Eco-Friendly',
    card3Text: 'Riempiamo camion che viaggerebbero vuoti. Riduciamo le emissioni di CO2 e ottimizziamo la logistica europea.',
  }
};

interface ContentContextType {
  content: AppContent;
  updateContent: (newContent: Partial<AppContent>) => void;
  resetContent: () => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<AppContent>(defaultContent);

  useEffect(() => {
    // Load from local storage on mount
    const savedContent = localStorage.getItem('eezy_cms_content');
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent);
        // Merge with default to ensure structure integrity
        setContent((prev) => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error("Failed to parse saved content", e);
      }
    }
  }, []);

  const updateContent = (newContent: Partial<AppContent>) => {
    setContent((prev) => {
      const updated = { ...prev, ...newContent };
      localStorage.setItem('eezy_cms_content', JSON.stringify(updated));
      return updated;
    });
  };

  const resetContent = () => {
    setContent(defaultContent);
    localStorage.removeItem('eezy_cms_content');
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, resetContent }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};