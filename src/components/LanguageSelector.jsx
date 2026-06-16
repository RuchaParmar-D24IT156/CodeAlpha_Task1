import React, { useState } from 'react';
import { ArrowLeftRight, ChevronDown } from 'lucide-react';

// List of predefined languages with code and speech locale mappings
export const LANGUAGES = [
  { name: 'English', code: 'en', locale: 'en-US' },
  { name: 'Hindi', code: 'hi', locale: 'hi-IN' },
  { name: 'Spanish', code: 'es', locale: 'es-ES' },
  { name: 'French', code: 'fr', locale: 'fr-FR' },
  { name: 'German', code: 'de', locale: 'de-DE' },
  { name: 'Italian', code: 'it', locale: 'it-IT' },
  { name: 'Portuguese', code: 'pt', locale: 'pt-BR' },
  { name: 'Arabic', code: 'ar', locale: 'ar-SA' },
  { name: 'Chinese', code: 'zh', locale: 'zh-CN' },
  { name: 'Japanese', code: 'ja', locale: 'ja-JP' },
  { name: 'Korean', code: 'ko', locale: 'ko-KR' },
  { name: 'Russian', code: 'ru', locale: 'ru-RU' },
];

/**
 * LanguageSelector component.
 * Allows choosing source and target languages, and swapping them.
 */
const LanguageSelector = ({
  sourceLanguage,
  targetLanguage,
  onSourceChange,
  onTargetChange,
  onSwap,
}) => {
  const [isRotating, setIsRotating] = useState(false);

  const handleSwapClick = () => {
    // Only swap if source is not 'Detect Language'
    if (sourceLanguage === 'Detect Language') {
      return;
    }
    
    setIsRotating(true);
    onSwap();
    
    // Reset rotation state after animation ends
    setTimeout(() => {
      setIsRotating(false);
    }, 400); // matches --transition-normal in index.css
  };

  return (
    <div className="translator-toolbar">
      {/* Source Language Select */}
      <div className="select-wrapper">
        <span className="select-label">From</span>
        <select
          id="source-language-select"
          className="language-select"
          value={sourceLanguage}
          onChange={(e) => onSourceChange(e.target.value)}
          aria-label="Select source language"
        >
          <option value="Detect Language">✨ Auto Detect Language</option>
          {LANGUAGES.map((lang) => (
            <option key={`source-${lang.code}`} value={lang.name}>
              {lang.name}
            </option>
          ))}
        </select>
        <ChevronDown size={18} className="select-chevron" />
      </div>

      {/* Swap Button */}
      <div className="swap-button-wrapper">
        <button
          type="button"
          className={`swap-button ${isRotating ? 'rotating' : ''}`}
          onClick={handleSwapClick}
          disabled={sourceLanguage === 'Detect Language'}
          title={sourceLanguage === 'Detect Language' ? 'Cannot swap with auto-detect' : 'Swap languages'}
          aria-label="Swap source and target languages"
        >
          <ArrowLeftRight size={18} />
        </button>
      </div>

      {/* Target Language Select */}
      <div className="select-wrapper">
        <span className="select-label">To</span>
        <select
          id="target-language-select"
          className="language-select"
          value={targetLanguage}
          onChange={(e) => onTargetChange(e.target.value)}
          aria-label="Select target language"
        >
          {LANGUAGES.filter(lang => lang.name !== 'Detect Language').map((lang) => (
            <option key={`target-${lang.code}`} value={lang.name}>
              {lang.name}
            </option>
          ))}
        </select>
        <ChevronDown size={18} className="select-chevron" />
      </div>
    </div>
  );
};

export default LanguageSelector;
