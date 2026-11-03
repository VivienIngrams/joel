// components/context/LanguageProvider.tsx

'use client'

import React, { createContext, useContext, useState } from 'react';

// Create context to provide and consume language state
const LanguageContext = createContext(null);

export const useLanguage = () => {
  return useContext(LanguageContext);
};

// Helper function to set language in cookies
const setLanguageInCookies = (language) => {
  document.cookie = `language=${language}; path=/; max-age=${60 * 60 * 24 * 365}`; // 1 year expiration
};

// initialLanguage is read from the cookie on the server (see layout.tsx)
export const LanguageProvider = ({ children, initialLanguage = 'fr' }) => {
  const [language, setLanguage] = useState(initialLanguage);

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'fr' : 'en';
    setLanguage(newLanguage); // Update state
    setLanguageInCookies(newLanguage); // Update cookie
    if (typeof document !== 'undefined') {
      document.documentElement.lang = newLanguage; // Update lang attribute on HTML element
    }
    window.location.reload(); // Force reload to apply the language change
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
