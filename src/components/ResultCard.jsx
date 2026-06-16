import React, { useState, useEffect } from 'react';
import { Copy, Check, Volume2, VolumeX, FileText } from 'lucide-react';
import { LANGUAGES } from './LanguageSelector';

/**
 * ResultCard component to display translation output and provide utility tools.
 */
const ResultCard = ({ translatedText, targetLanguage, isLoading, onCopy }) => {
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  // Check if Web Speech API is supported
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSpeechSupported(true);
    }
  }, []);

  // Reset copied status when translated text changes
  useEffect(() => {
    setCopied(false);
  }, [translatedText]);

  // Handle Copy to clipboard
  const handleCopy = async () => {
    if (!translatedText) return;
    
    try {
      await navigator.clipboard.writeText(translatedText);
      setCopied(true);
      if (onCopy) onCopy('Translation copied to clipboard!');
      
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      if (onCopy) onCopy('Failed to copy text', true);
    }
  };

  // Find target language code/locale for Speech Synthesis
  const getLanguageLocale = () => {
    const lang = LANGUAGES.find((l) => l.name === targetLanguage);
    return lang ? lang.locale : 'en-US';
  };

  // Handle Text-to-Speech (TTS)
  const handleSpeech = () => {
    if (!speechSupported || !translatedText) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(translatedText);
    const locale = getLanguageLocale();
    utterance.lang = locale;

    // Optional: Try to match a native voice for the specific locale
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find((v) => v.lang.startsWith(locale) || v.lang.includes(locale.split('-')[0]));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = (e) => {
      console.error('Speech synthesis error:', e);
      setIsSpeaking(false);
    };

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Cancel speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const charCount = translatedText ? translatedText.length : 0;

  return (
    <div className="panel">
      <div className="panel-header">
        <span>Translation ({targetLanguage})</span>
        {translatedText && !isLoading && (
          <div className="result-actions">
            {/* Speech synthesis button */}
            {speechSupported && (
              <button
                type="button"
                className={`action-icon-button ${isSpeaking ? 'success' : ''}`}
                onClick={handleSpeech}
                title={isSpeaking ? 'Stop speaking' : 'Read translation aloud'}
                aria-label="Read translation aloud"
              >
                {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                <span className="tooltip">{isSpeaking ? 'Stop' : 'Listen'}</span>
              </button>
            )}

            {/* Copy button */}
            <button
              type="button"
              className={`action-icon-button ${copied ? 'success' : ''}`}
              onClick={handleCopy}
              title="Copy translation"
              aria-label="Copy translation to clipboard"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span className="tooltip">{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        )}
      </div>
      
      <div className="panel-body">
        {isLoading ? (
          <div className="panel-loading-overlay">
            <div className="spinner"></div>
            <div className="loading-text">Translating into {targetLanguage}...</div>
          </div>
        ) : null}

        {translatedText ? (
          <div className="result-display-wrapper" id="translation-result">
            {translatedText}
          </div>
        ) : (
          <div className="result-placeholder">
            <FileText size={40} strokeWidth={1} color="var(--text-muted)" />
            <p>Your translation will appear here.</p>
          </div>
        )}
      </div>

      <div className="panel-footer">
        <span className="char-counter">
          {charCount} character{charCount !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  );
};

export default ResultCard;
