import React, { useState } from 'react';
import { AppState, CharacterInputs, GeneratedCharacter } from './types';
import { INITIAL_INPUTS } from './constants';
import { CharacterForm } from './components/CharacterForm';
import { CharacterCard } from './components/CharacterCard';
import { LoadingOverlay } from './components/LoadingOverlay';
import { generateCharacterImage, generateCharacterProfile } from './services/geminiService';

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [inputs, setInputs] = useState<CharacterInputs>(INITIAL_INPUTS);
  const [character, setCharacter] = useState<GeneratedCharacter | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setAppState(AppState.GENERATING_TEXT);
    setError(null);

    try {
      // Step 1: Generate Text/Lore
      const profile = await generateCharacterProfile(inputs);
      
      setAppState(AppState.GENERATING_IMAGE);

      // Step 2: Generate Image using the visual prompt from Step 1
      let imageUrl = '';
      try {
        imageUrl = await generateCharacterImage(profile.visualPrompt);
      } catch (imageError) {
        console.error("Image generation failed", imageError);
        // We continue even if image fails, to show the text result
        imageUrl = ''; 
        setError("Image generation failed, but here is your character profile.");
      }

      setCharacter({
        ...profile,
        imageUrl
      });

      setAppState(AppState.RESULT);

    } catch (e) {
      console.error(e);
      setError("Failed to generate character. The AI models might be busy or the content was flagged.");
      setAppState(AppState.INPUT);
    }
  };

  const handleReset = () => {
    setCharacter(null);
    setAppState(AppState.INPUT);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-fixed bg-center">
      {/* Overlay for background readability */}
      <div className="min-h-screen w-full bg-slate-900/90 backdrop-blur-sm overflow-y-auto">
        
        {/* Header */}
        <header className="w-full border-b border-slate-700 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-white text-xl">
                  A
               </div>
               <span className="text-2xl font-bold text-white tracking-wider" style={{fontFamily: 'Rajdhani'}}>ANIME FORGE</span>
             </div>
             {appState === AppState.RESULT && (
                <button onClick={handleReset} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                   Reset Forge
                </button>
             )}
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8 lg:py-12">
           
           {error && (
             <div className="mb-8 p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-center gap-3 text-red-200">
               <span className="font-bold">Error:</span> {error}
             </div>
           )}

           {(appState === AppState.INPUT || appState === AppState.GENERATING_TEXT || appState === AppState.GENERATING_IMAGE) && (
              <div className="space-y-4">
                 <div className="text-center mb-10">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]" style={{fontFamily: 'Rajdhani'}}>
                      CREATE YOUR PROTAGONIST
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                      Define the soul, role, and style of your character. The AI will weave their backstory and render their portrait in high fidelity.
                    </p>
                 </div>
                 <CharacterForm 
                    inputs={inputs}
                    setInputs={setInputs}
                    onSubmit={handleGenerate}
                    isGenerating={appState === AppState.GENERATING_TEXT || appState === AppState.GENERATING_IMAGE}
                 />
              </div>
           )}

           {appState === AppState.RESULT && character && (
              <CharacterCard character={character} onReset={handleReset} />
           )}
        </main>

        {/* Loading Overlay */}
        {(appState === AppState.GENERATING_TEXT || appState === AppState.GENERATING_IMAGE) && (
           <LoadingOverlay state={appState} />
        )}
        
      </div>
    </div>
  );
}