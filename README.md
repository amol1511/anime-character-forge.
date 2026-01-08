# Anime Character Forge ⚔️🎨

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini-8E75B2?style=for-the-badge&logo=google&logoColor=white)

An interactive, AI-powered web application that allows users to generate unique Anime characters from scratch. It utilizes Google's Gemini models to generate deep lore, high-fidelity visual portraits, and distinct voice lines, while also enabling real-time roleplay chat with the created character.

## ✨ Features

-   **AI Character Generation**: Creates detailed backstories, personality traits, and special abilities based on user inputs.
-   **High-Fidelity Image Synthesis**: Generates professional-grade anime portraits (`gemini-2.5-flash-image`).
-   **"Chaos Mode" (Surprise Me)**: Instantly randomizes traits for wild and unexpected character combinations.
-   **Interactive Roleplay Chat**: Chat with your character! They respond in their specific persona and tone using `gemini-3-flash-preview`.
-   **Voice Synthesis (TTS)**: Hear your character speak their tagline using `gemini-2.5-flash-preview-tts`.

## 🛠️ Tech Stack

-   **Frontend**: React 18, TypeScript
-   **Build Tool**: Vite
-   **Styling**: Tailwind CSS
-   **AI SDK**: Google GenAI SDK (`@google/genai`)

## 🚀 Getting Started

### Prerequisites

You will need a **Google Gemini API Key**. You can get one for free at [Google AI Studio](https://aistudio.google.com/).

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/anime-character-forge.git
    cd anime-character-forge
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up your environment variables:
    *   Create a file named `.env` in the root directory.
    *   Add your API key:
        ```env
        API_KEY=your_actual_api_key_here
        ```

4.  Run the development server:
    ```bash
    npm run dev
    ```

## ⚠️ Security Note

This project is a frontend-only application. The API key is exposed in the client-side code during network requests. For a production deployment, restrict your API key in the Google AI Studio console to only allow requests from your specific domain (e.g., your Vercel URL).

## 📄 License

Distributed under the MIT License.