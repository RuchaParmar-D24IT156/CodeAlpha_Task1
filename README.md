# Language Translation Tool

A production-quality, responsive web application for real-time translation using React, Vite, and the Gemini API, designed with a premium, portfolio-ready Brown & Beige aesthetic.

---

## Features

- **Intuitive Translation Interface**: Seamless layout mapping from input source to output result.
- **Smart Auto-Language Detection**: Supports automatic language detection powered by Gemini AI, identifying languages on the fly.
- **Robust Predefined Languages**: Includes support for English, Hindi, Spanish, French, German, Italian, Portuguese, Arabic, Chinese, Japanese, Korean, and Russian.
- **Text-to-Speech (TTS) Read Aloud**: Auditory feedback allows users to hear translated text spoken aloud using high-quality browser-native speech synthesis.
- **Copy to Clipboard & Inline Toasts**: Single-click copy option with smooth, interactive slide-up toast notifications.
- **Clear & Character Counter Utility**: Clear input instantly with one click, while tracking real-time character limit counts (up to 5,000 characters).
- **Graceful Error Handling**: Detects empty fields, rate limits, invalid API keys, and internet disconnects, serving clear user-friendly notifications.
- **Brown & Beige Premium Aesthetic**: Curated color palette featuring rich gradients, soft box-shadows, modern Google Fonts (Outfit & Inter), responsive design layouts, and micro-interactive animations.

---

## Technologies Used

- **React**: Modern components, state management, and lifecycle hooks.
- **Vite**: Rapid local bundler and hot module replacement (HMR).
- **Gemini API**: Integration via official `@google/generative-ai` package using the fast, context-aware `gemini-3.5-flash` model.
- **Modern CSS**: Fully responsive layouts using Flexbox, CSS Grid, custom variables, smooth transitions, and keyframe animations.
- **Lucide React**: Clean, modern iconography system.

---

## Setup Instructions

Follow these instructions to run the project locally on your machine:

### 1. Clone the Repository
```bash
git clone <repository-url>
cd CodeAlpha_Task1_LanguageTranslationTool
```

### 2. Install Dependencies
Ensure you have Node.js installed on your machine.
```bash
npm install
```

### 3. Create your `.env` Configuration File
Duplicate the `.env.example` file and name it `.env` in the root of the project directory.
```bash
cp .env.example .env
```
Open the `.env` file and insert your Gemini API Key:
```env
VITE_GEMINI_API_KEY=YOUR_API_KEY_HERE
```
> **Note:** To obtain a Gemini API key, go to [Google AI Studio](https://aistudio.google.com/) and click "Get API Key".

### 4. Start the Application locally
Run the local Vite development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 5. Build for Production
Generate optimized static bundle assets:
```bash
npm run build
```
The output files will be created in the `dist` directory.

---

## Screenshots

Below are placeholder links for the project screenshots. Once deployed, you can update these links with your application's actual visual screenshots.

- **Desktop View**: ![Desktop Interface Placeholder](https://via.placeholder.com/1200x600/F5F0E6/2F241F?text=LinguaBlend+Desktop+Interface)
- **Mobile Responsive View**: ![Mobile Interface Placeholder](https://via.placeholder.com/400x800/F5F0E6/2F241F?text=LinguaBlend+Mobile+Interface)
- **Error State**: ![Error Banner Interface Placeholder](https://via.placeholder.com/800x400/FBEBEB/A04040?text=LinguaBlend+Error+State)

---

## Assignment Mapping

The following mapping outlines how this application meets the official assignment requirements:

| Assignment Requirement | Implementation |
| :--- | :--- |
| **Enter text to translate** | Styled `<textarea>` input field in `src/components/Translator.jsx` with character counter and clear functions. |
| **Select a source language** | Dropdown menu in `src/components/LanguageSelector.jsx` featuring predefined languages and Auto Detect. |
| **Select a target language** | Dropdown menu in `src/components/LanguageSelector.jsx` mapped to target predefined options. |
| **Use a translation API** | Interfaces with the Google Gemini API using `gemini-3.5-flash` model (`src/services/geminiService.js`). |
| **Send text & selections** | Sends user text and selected languages formatted into a strict, zero-explanation system prompt to the API. |
| **Receive translated response** | Parses the generated output content synchronously through `@google/generative-ai` response text getters. |
| **Display translated text** | Renders within the `ResultCard.jsx` displaying clear spacing, layout flow, and placeholder text states. |
| **Copy Translation button** | Integrated Copy button in the translation results card header that updates dynamically to checkmark. |
| **VITE_GEMINI_API_KEY** | Configured environment variables parsing with detailed user configuration errors fallback. |
| **Aesthetic Theme** | Designed using a custom Brown & Beige UI (#6F4E37, #4B2E1E, #F5F0E6, #E8DCCB, #D2B48C) in `src/index.css`. |

---

## Future Improvements

The application architecture is modular to support easy extensions for:
1. **Translation History**: Store past translations locally using browser `localStorage` to view offline.
2. **Favorites/Bookmarked Translations**: Save translations for quick access later.
3. **Dark Mode**: Add a dark theme toggle leveraging CSS custom properties.
4. **Speech-to-Text Input**: Use browser speech recognition to speak the text you want translated.
5. **PDF/Document Upload**: Upload docx, txt, or pdf files to translate whole documents.
