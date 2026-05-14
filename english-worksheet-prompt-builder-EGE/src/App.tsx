import { useState } from "react";
import PromptConstructor from "./components/PromptConstructor";
import GeneratedPrompt from "./components/GeneratedPrompt";
import { FormData } from "./types";

export default function App() {
  const [generatedPrompt, setGeneratedPrompt] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const handleGenerate = (data: FormData, prompt: string) => {
    setFormData(data);
    setGeneratedPrompt(prompt);
  };

  const handleBack = () => {
    setGeneratedPrompt(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {generatedPrompt && formData ? (
        <GeneratedPrompt prompt={generatedPrompt} formData={formData} onBack={handleBack} />
      ) : (
        <PromptConstructor onGenerate={handleGenerate} />
      )}
    </div>
  );
}
