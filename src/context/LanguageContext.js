import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocalizedStrings } from '../localization/strings';

const LanguageContext = createContext();

const LANGUAGE_KEY = 'selectedLanguage';
const LANGUAGE_SELECTED_KEY = 'isLanguageSelected';
const DEFAULT_LANGUAGE = 'en';

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);
  const [isLoading, setIsLoading] = useState(true);
  const [isLanguageSelected, setIsLanguageSelected] = useState(false);
  const [strings, setStrings] = useState(getLocalizedStrings(DEFAULT_LANGUAGE));
  

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);
        const isSelected = await AsyncStorage.getItem(LANGUAGE_SELECTED_KEY);
        
        if (savedLanguage) {
          setLanguage(savedLanguage);
          setStrings(getLocalizedStrings(savedLanguage));
        }
        
        if (isSelected === 'true') {
          setIsLanguageSelected(true);
        }
      } catch (error) {
        console.log('Error loading language:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadLanguage();
  }, []);

  const changeLanguage = async (languageCode) => {
    try {
      setLanguage(languageCode);
      setStrings(getLocalizedStrings(languageCode));
      
      await AsyncStorage.setItem(LANGUAGE_KEY, languageCode);
      
      if (!isLanguageSelected) {
        setIsLanguageSelected(true);
        await AsyncStorage.setItem(LANGUAGE_SELECTED_KEY, 'true');
      }
      
      return true;
    } catch (error) {
      console.log('Error changing language:', error);
      return false;
    }
  };

  const setLanguageSelected = async (languageCode) => {
    try {
      const success = await changeLanguage(languageCode);
      if (success) {
        setIsLanguageSelected(true);
        await AsyncStorage.setItem(LANGUAGE_SELECTED_KEY, 'true');
      }
      return success;
    } catch (error) {
      console.log('Error setting language selected:', error);
      return false;
    }
  };

  const skipLanguageSelection = async () => {
    try {
      setIsLanguageSelected(true);
      await AsyncStorage.setItem(LANGUAGE_SELECTED_KEY, 'true');
      return true;
    } catch (error) {
      console.log('Error skipping language selection:', error);
      return false;
    }
  };

  const resetLanguage = async () => {
    try {
      setLanguage(DEFAULT_LANGUAGE);
      setStrings(getLocalizedStrings(DEFAULT_LANGUAGE));
      setIsLanguageSelected(false);
      await AsyncStorage.multiRemove([LANGUAGE_KEY, LANGUAGE_SELECTED_KEY]);
      return true;
    } catch (error) {
      console.log('Error resetting language:', error);
      return false;
    }
  };

  const value = {
    language,
    strings,
    changeLanguage,
    setLanguageSelected,
    skipLanguageSelection,
    resetLanguage,
    isLanguageSelected,
    isLoading,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
