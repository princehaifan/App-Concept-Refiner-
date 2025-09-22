import React from 'react';
import { AppIdea } from '../types';

interface InputFormProps {
  appIdea: AppIdea;
  onInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
}

const Section: React.FC<{ title: string; description: string; children: React.ReactNode }> = ({ title, description, children }) => (
  <div>
    <label className="block text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</label>
    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{description}</p>
    {children}
  </div>
);

const InputForm: React.FC<InputFormProps> = ({ appIdea, onInputChange, onSubmit, isLoading }) => {
  const textAreaClassName = "w-full h-28 p-3 bg-black/10 dark:bg-black/20 border border-gray-400/50 dark:border-gray-500/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Describe Your App Idea</h2>
      <Section title="Problem Statement" description="What pain points does it solve? Who is the target audience? How do existing solutions fall short?">
        <textarea
          name="problemStatement"
          value={appIdea.problemStatement}
          onChange={onInputChange}
          placeholder="e.g., 'My app solves...' for 'professionals' by..."
          className={textAreaClassName}
          required
        />
      </Section>

      <Section title="Core Features" description="List essential features, describe user authentication, task management, and any unique differentiators.">
        <textarea
          name="coreFeatures"
          value={appIdea.coreFeatures}
          onChange={onInputChange}
          placeholder="e.g., 'The main features include task creation, social login (OAuth), drag-and-drop prioritization...'"
          className={textAreaClassName}
          required
        />
      </Section>
      
      <Section title="User Experience" description="How will users interact with the app? What platforms will it support? Describe key user workflows.">
        <textarea
          name="userExperience"
          value={appIdea.userExperience}
          onChange={onInputChange}
          placeholder="e.g., 'Users will interact via a clean, minimal interface on web and mobile (React Native)...'"
          className={textAreaClassName}
          required
        />
      </Section>
      
      <Section title="Technical Considerations" description="Any specific tech preferences? Integration needs? Data storage and sync requirements?">
        <textarea
          name="technicalConsiderations"
          value={appIdea.technicalConsiderations}
          onChange={onInputChange}
          placeholder="e.g., 'Built with the MERN stack, integrates with Google Calendar API, data stored in MongoDB Atlas...'"
          className={textAreaClassName}
          required
        />
      </Section>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/50 transform hover:-translate-y-0.5"
      >
        {isLoading ? 'Refining...' : 'Generate App Description'}
      </button>
    </form>
  );
};

export default InputForm;