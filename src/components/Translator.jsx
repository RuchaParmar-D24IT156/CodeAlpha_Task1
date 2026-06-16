import React, { useState, useEffect } from 'react';
import { Sparkles, Trash2, AlertCircle, Check, Languages } from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import ResultCard from './ResultCard';
import { translateText } from '../services/geminiService';

/**
 * Toast component for inline success/error notifications.
 */
const Toast = ({ message, isError, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div className={`toast ${isError ? 'toast-error' : ''}`} role="alert">
      {!isError && <Check size={16} className="toast-success-icon" />}
      <span>{message}</span>
    </div>
  );
};

/**
 * Main Translator component holding translation logic and child components.
 */
const Translator = () => {
  // State variables
  const [sourceLanguage, setSourceLanguage] = useState('Detect Language');
  const [targetLanguage, setTargetLanguage] = useState('Spanish');
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Toast notifications state
  const [toastMessage, setToastMessage] = useState(null);
  const [toastIsError, setToastIsError] = useState(false);

  // Maximum character limit
  const CHAR_LIMIT = 5000;

  // Trigger copy/notification toast
  const triggerToast = (message, isError = false) => {
    setToastMessage(message);
    setToastIsError(isError);
  };

  const clearToast = () => {
    setToastMessage(null);
  };

  // Perform translation
  const handleTranslate = async (e) => {
    if (e) e.preventDefault();

    // 1. Empty input validation
    if (!inputText || inputText.trim() === '') {
      setError('Please enter some text to translate. The text box cannot be empty.');
      triggerToast('Text box is empty!', true);
      return;
    }

    // Clear previous results/errors
    setError(null);
    setTranslatedText('');
    setIsLoading(true);

    try {
      // 2. Call service layer
      const translation = await translateText(inputText, sourceLanguage, targetLanguage);
      setTranslatedText(translation);
    } catch (err) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred during translation.');
      triggerToast('Translation failed!', true);
    } finally {
      setIsLoading(false);
    }
  };

  // Clear input and output
  const handleClear = () => {
    setInputText('');
    setTranslatedText('');
    setError(null);
  };

  // Swap language selections and copy translated text back to input
  const handleSwap = () => {
    if (sourceLanguage === 'Detect Language') return;

    const prevSource = sourceLanguage;
    const prevTarget = targetLanguage;
    const prevInput = inputText;
    const prevTranslated = translatedText;

    setSourceLanguage(prevTarget);
    setTargetLanguage(prevSource);
    setInputText(prevTranslated || '');
    setTranslatedText(prevInput || '');
    setError(null);
    triggerToast('Swapped languages!');
  };

  // Handle textarea change with character limit clamp
  const handleTextChange = (e) => {
    const text = e.target.value;
    if (text.length <= CHAR_LIMIT) {
      setInputText(text);
      if (error && text.trim() !== '') {
        setError(null);
      }
    }
  };

  // Check if character limit is close (90% +)
  const isLimitNear = inputText.length >= CHAR_LIMIT * 0.9;

  return (
    <div className="translator-card">
      {/* Error banner */}
      {error && (
        <div className="error-banner">
          <AlertCircle size={20} />
          <div>{error}</div>
        </div>
      )}

      {/* Language selectors and Swap */}
      <LanguageSelector
        sourceLanguage={sourceLanguage}
        targetLanguage={targetLanguage}
        onSourceChange={setSourceLanguage}
        onTargetChange={setTargetLanguage}
        onSwap={handleSwap}
      />

      {/* Text area inputs & outputs */}
      <div className="translator-panels">
        {/* Input Panel */}
        <div className="panel">
          <div className="panel-header">
            <span>Source Text</span>
            {inputText && (
              <button
                type="button"
                className="clear-button"
                onClick={handleClear}
                title="Clear text"
                aria-label="Clear text input"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
          
          <div className="panel-body">
            <textarea
              id="source-text-input"
              className="textarea-input"
              placeholder={
                sourceLanguage === 'Detect Language'
                  ? 'Type here to auto-detect language...'
                  : `Type here to translate from ${sourceLanguage}...`
              }
              value={inputText}
              onChange={handleTextChange}
              aria-label="Source text to translate"
            />
          </div>

          <div className="panel-footer">
            <span className={`char-counter ${isLimitNear ? 'limit-near' : ''}`}>
              {inputText.length} / {CHAR_LIMIT}
            </span>
          </div>
        </div>

        {/* Output Panel / ResultCard */}
        <ResultCard
          translatedText={translatedText}
          targetLanguage={targetLanguage}
          isLoading={isLoading}
          onCopy={triggerToast}
        />
      </div>

      {/* Translate Button */}
      <div className="translate-action-wrapper">
        <button
          type="button"
          id="translate-submit-btn"
          className="translate-btn"
          onClick={handleTranslate}
          disabled={isLoading}
          aria-label="Translate text"
        >
          <Sparkles size={18} />
          {isLoading ? 'Translating...' : 'Translate'}
        </button>
      </div>

      {/* Animated Toast notification */}
      {toastMessage && (
        <div className="toast-container">
          <Toast message={toastMessage} isError={toastIsError} onClose={clearToast} />
        </div>
      )}
    </div>
  );
};

export default Translator;
