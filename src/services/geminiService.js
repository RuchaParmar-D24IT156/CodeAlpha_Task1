import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Service to handle translations using the Gemini API.
 */

// Retrieve the API key from Vite environment variables
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Check if the API key is missing or is the placeholder value
const isApiKeyInvalid = !API_KEY || API_KEY.trim() === '' || API_KEY === 'YOUR_API_KEY_HERE';

let genAI = null;
if (!isApiKeyInvalid) {
  genAI = new GoogleGenerativeAI(API_KEY);
}

/**
 * Translates the provided text from sourceLanguage to targetLanguage using Gemini-3.5-Flash.
 * 
 * @param {string} text The text to translate.
 * @param {string} sourceLanguage The name of the source language (or 'Detect Language').
 * @param {string} targetLanguage The name of the target language.
 * @returns {Promise<string>} The translated text.
 */
export const translateText = async (text, sourceLanguage, targetLanguage) => {
  // 1. Validation checks
  if (isApiKeyInvalid) {
    throw new Error(
      'Gemini API key is not configured. Please create a `.env` file containing `VITE_GEMINI_API_KEY=YOUR_API_KEY_HERE` (replace with your actual key from Google AI Studio) and restart the development server.'
    );
  }

  if (!text || text.trim() === '') {
    throw new Error('Please enter some text to translate.');
  }

  try {
    // 2. Initialize the model
    // Using gemini-3.5-flash (since gemini-1.5-flash has been retired)
    const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' });

    // 3. Construct the prompt dynamically
    const sourceText = sourceLanguage === 'Detect Language' 
      ? 'Detect the language of the text automatically and translate'
      : `from ${sourceLanguage}`;

    const prompt = `Translate the following text ${sourceText} to ${targetLanguage}.

Rules:
- Return only the translated text.
- Do not add explanations.
- Do not add notes.
- Preserve formatting where possible.

Text:
${text}`;

    // 4. Call the API
    const response = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3, // Low temperature for consistent translation results
      }
    });

    const resultText = response.response.text();
    
    if (!resultText) {
      throw new Error('Received an empty response from the translation API.');
    }

    return resultText.trim();
  } catch (error) {
    console.error('Translation error detailed:', error);
    
    // Map specific Gemini errors to user-friendly messages
    const errorMessage = error.message || '';
    
    if (errorMessage.includes('API_KEY_INVALID') || errorMessage.includes('key is invalid') || errorMessage.includes('API key not valid')) {
      throw new Error('Invalid API Key. Please verify your Gemini API key in your `.env` file.');
    }
    
    if (errorMessage.includes('quota') || errorMessage.includes('429') || errorMessage.includes('ResourceExhausted') || errorMessage.includes('rate limit')) {
      throw new Error('API rate limit exceeded or quota exhausted. Please wait a moment and try again.');
    }
    
    if (errorMessage.includes('fetch failed') || errorMessage.includes('NetworkError') || errorMessage.includes('Failed to fetch')) {
      throw new Error('Network error. Please check your internet connection and try again.');
    }

    // Default error mapping fallback
    throw new Error(error.message || 'Translation failed. Please try again later.');
  }
};
