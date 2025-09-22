import React, { useState, useCallback, useEffect } from 'react';
import { AppIdea } from './types';
import Header from './components/Header';
import InputForm from './components/InputForm';
import OutputDisplay from './components/OutputDisplay';
import Loader from './components/Loader';
import { generateAppDescription } from './services/geminiService';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [appIdea, setAppIdea] = useState<AppIdea>({
    problemStatement: '',
    coreFeatures: '',
    userExperience: '',
    technicalConsiderations: '',
  });
  const [generatedDescription, setGeneratedDescription] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAppIdea(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setGeneratedDescription('');

    try {
      const description = await generateAppDescription(appIdea);
      setGeneratedDescription(description);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen font-sans antialiased bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-white to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900 transition-all duration-500"></div>
        <main className="relative container mx-auto px-4 py-8 md:py-12 z-10">
          <Header onToggleTheme={toggleTheme} currentTheme={theme} />
          <div className="mt-10 p-6 md:p-8 bg-white/50 dark:bg-black/20 backdrop-blur-xl border border-white/30 dark:border-black/30 rounded-2xl shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputForm
                appIdea={appIdea}
                onInputChange={handleInputChange}
                onSubmit={handleSubmit}
                isLoading={isLoading}
              />
              <div className="flex flex-col">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Refined App Description</h2>
                <div className="relative flex-grow bg-white/30 dark:bg-gray-800/50 rounded-lg p-6 border border-white/50 dark:border-gray-700/50 min-h-[400px]">
                  {isLoading && <Loader />}
                  {error && <div className="text-red-500 dark:text-red-400 text-center">{error}</div>}
                  {!isLoading && !error && (
                    <OutputDisplay description={generatedDescription} />
                  )}
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default App;