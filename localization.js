import {changeLanguage} from 'i18next';
import LocalizedStrings from 'react-native-localization'

let strings = new LocalizedStrings({
  en: {
    welcome: "Welcome",
    select_language: "Select Your Language",
    continue: "Continue",
  },
  gu: {
    welcome: "સ્વાગત છે",
    select_language: "તમારી ભાષા પસંદ કરો",
    continue: "ચાલુ રાખો",
  },
  hi: {
    welcome: "स्वागत है",
    select_language: "अपनी भाषा चुनें",
    continue: "जारी रखें",
  },
  mr: {
    welcome: "आपले स्वागत आहे",
    select_language: "आपली भाषा निवडा",
    continue: "सुरू ठेवा",
  },
  ta: {
    welcome: "வரவேற்பு",
    select_language: "உங்கள் மொழியை தேர்ந்தெடுக்கவும்",
    continue: "தொடரவும்",
  },
});