import { useState } from "react";
import { FormData } from "../types";
import { generatePrompt } from "../utils/promptGenerator";
import Task1Section from "./tasks/Task1Section";
import Task2Section from "./tasks/Task2Section";
import Task3Section from "./tasks/Task3Section";
import Task4Section from "./tasks/Task4Section";

interface Props {
  onGenerate: (data: FormData, prompt: string) => void;
}

const defaultFormData: FormData = {
  studentLevel: "B1",
  grade: "9",
  topic: "",
  vocabulary: "",
  grammar: "",
  additionalRequirements: "",
  task1: {
    enabled: true,
    textTopic: "",
    textLength: "medium",
  },
  task2: {
    enabled: true,
    advertisementType: "school",
    advertisementTopic: "",
    questions: ["", "", "", ""],
  },
  task3: {
    enabled: true,
    interviewTopic: "",
    channelName: "",
    questions: ["", "", "", "", ""],
  },
  task4: {
    enabled: true,
    projectTopic: "",
    photo1Description: "",
    photo2Description: "",
    bulletPoints: ["", "", "", ""],
  },
  promptStyle: "detailed",
  imageStyle: "clean",
  language: "english",
};

export default function PromptConstructor({ onGenerate }: Props) {
  const [formData, setFormData] = useState<FormData>(defaultFormData);
  const [activeTab, setActiveTab] = useState<"general" | "tasks" | "style">("general");

  const updateField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    const prompt = generatePrompt(formData);
    onGenerate(formData, prompt);
  };

  const tabs = [
    { id: "general", label: "🌍 Общее", icon: "📋" },
    { id: "tasks", label: "📝 Задания", icon: "📝" },
    { id: "style", label: "🎨 Стиль", icon: "🎨" },
  ] as const;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white shadow-xl">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 rounded-2xl p-3">
              <span className="text-3xl">🇬🇧</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Конструктор промптов для ЕГЭ
              </h1>
              <p className="text-indigo-200 text-sm mt-1">
                Устная часть • Английский язык • Генерация рабочего листа
              </p>
            </div>
          </div>

          {/* Progress indicator */}
          <div className="mt-5 flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-white text-indigo-700 shadow-lg"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* General Tab */}
        {activeTab === "general" && (
          <div className="space-y-6">
            <SectionCard title="📚 Основные параметры" subtitle="Тема и уровень учеников">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    🎯 Тема урока / варианта *
                  </label>
                  <input
                    type="text"
                    value={formData.topic}
                    onChange={(e) => updateField("topic", e.target.value)}
                    placeholder="Например: Friendship, Healthy Lifestyle, Technology..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-gray-50"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {["Friendship", "Healthy Lifestyle", "Technology", "Environment", "Travel", "Education", "Sports", "Social Media"].map((t) => (
                      <button
                        key={t}
                        onClick={() => updateField("topic", t)}
                        className={`text-xs px-2.5 py-1 rounded-full border transition-all ${formData.topic === t ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-600 border-gray-200 hover:border-indigo-300"}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    🎓 Класс
                  </label>
                  <select
                    value={formData.grade}
                    onChange={(e) => updateField("grade", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-50"
                  >
                    <option value="8">8 класс</option>
                    <option value="9">9 класс (ЕГЭ)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    📊 Уровень учеников
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {(["A1", "A2", "B1", "B2"] as const).map((level) => (
                      <button
                        key={level}
                        onClick={() => updateField("studentLevel", level)}
                        className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                          formData.studentLevel === level
                            ? "bg-indigo-600 border-indigo-600 text-white shadow-md"
                            : "border-gray-200 text-gray-600 hover:border-indigo-300 bg-white"
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Для ЕГЭ рекомендуется B1
                  </p>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="📖 Лексика и грамматика" subtitle="Укажите, что нужно включить в задания">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    💬 Лексика (слова и фразы)
                  </label>
                  <textarea
                    value={formData.vocabulary}
                    onChange={(e) => updateField("vocabulary", e.target.value)}
                    placeholder="Например: make friends, spend time together, get on well with, reliable, trustworthy, loyal, supportive..."
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-50 resize-none"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Перечислите слова через запятую или фразу
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    🔤 Грамматика
                  </label>
                  <textarea
                    value={formData.grammar}
                    onChange={(e) => updateField("grammar", e.target.value)}
                    placeholder="Например: Present Perfect, Conditional sentences (Type 1 and 2), modal verbs (should/must/might), comparatives and superlatives..."
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-50 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    ✏️ Дополнительные пожелания
                  </label>
                  <textarea
                    value={formData.additionalRequirements}
                    onChange={(e) =>
                      updateField("additionalRequirements", e.target.value)
                    }
                    placeholder="Например: сделать задания проще/сложнее, добавить определённый контекст, использовать конкретный стиль..."
                    rows={2}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-50 resize-none"
                  />
                </div>
              </div>
            </SectionCard>

            <div className="flex justify-end">
              <button
                onClick={() => setActiveTab("tasks")}
                className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-md flex items-center gap-2"
              >
                Далее: Задания →
              </button>
            </div>
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === "tasks" && (
          <div className="space-y-6">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
              💡 <strong>Совет:</strong> Настройте каждое из 4 заданий устной части ЕГЭ. 
              Включите или отключите нужные задания. Поля можно оставить пустыми — тогда будут 
              использованы значения по умолчанию на основе общей темы.
            </div>

            <Task1Section
              config={formData.task1}
              onChange={(config: FormData["task1"]) => updateField("task1", config)}
            />
            <Task2Section
              config={formData.task2}
              onChange={(config: FormData["task2"]) => updateField("task2", config)}
            />
            <Task3Section
              config={formData.task3}
              onChange={(config: FormData["task3"]) => updateField("task3", config)}
              mainTopic={formData.topic}
            />
            <Task4Section
              config={formData.task4}
              onChange={(config: FormData["task4"]) => updateField("task4", config)}
            />

            <div className="flex justify-between">
              <button
                onClick={() => setActiveTab("general")}
                className="border border-gray-300 text-gray-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all flex items-center gap-2"
              >
                ← Назад
              </button>
              <button
                onClick={() => setActiveTab("style")}
                className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-md flex items-center gap-2"
              >
                Далее: Стиль →
              </button>
            </div>
          </div>
        )}

        {/* Style Tab */}
        {activeTab === "style" && (
          <div className="space-y-6">
            <SectionCard title="🎨 Стиль промпта" subtitle="Как будет сформирован итоговый промпт">
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    📝 Стиль описания
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      {
                        id: "detailed",
                        label: "Подробный",
                        desc: "Максимально детальные инструкции для AI",
                        icon: "📄",
                      },
                      {
                        id: "concise",
                        label: "Краткий",
                        desc: "Чёткий и лаконичный промпт",
                        icon: "⚡",
                      },
                      {
                        id: "structured",
                        label: "Структурированный",
                        desc: "С чёткой иерархией и разделами",
                        icon: "🗂️",
                      },
                    ].map((style) => (
                      <button
                        key={style.id}
                        onClick={() =>
                          updateField(
                            "promptStyle",
                            style.id as FormData["promptStyle"]
                          )
                        }
                        className={`p-4 rounded-xl border-2 text-left transition-all ${
                          formData.promptStyle === style.id
                            ? "border-indigo-500 bg-indigo-50"
                            : "border-gray-200 hover:border-indigo-200 bg-white"
                        }`}
                      >
                        <div className="text-2xl mb-2">{style.icon}</div>
                        <div className="font-semibold text-gray-800 text-sm">
                          {style.label}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {style.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    🖼️ Стиль рабочего листа
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      {
                        id: "clean",
                        label: "Чистый / официальный",
                        desc: "Белый фон, чёрный текст — как настоящий бланк ЕГЭ",
                        icon: "📋",
                        preview: "bg-white border-2 border-gray-300",
                      },
                      {
                        id: "colorful",
                        label: "Яркий / красочный",
                        desc: "Цветные акценты, пастельные блоки",
                        icon: "🌈",
                        preview: "bg-gradient-to-br from-blue-100 to-purple-100 border-2 border-purple-300",
                      },
                      {
                        id: "minimalist",
                        label: "Минималистичный",
                        desc: "Много пространства, минимум украшений",
                        icon: "⬜",
                        preview: "bg-gray-50 border border-gray-200",
                      },
                    ].map((style) => (
                      <button
                        key={style.id}
                        onClick={() =>
                          updateField(
                            "imageStyle",
                            style.id as FormData["imageStyle"]
                          )
                        }
                        className={`p-4 rounded-xl border-2 text-left transition-all ${
                          formData.imageStyle === style.id
                            ? "border-indigo-500 bg-indigo-50"
                            : "border-gray-200 hover:border-indigo-200 bg-white"
                        }`}
                      >
                        <div
                          className={`w-full h-10 rounded-lg mb-3 ${style.preview}`}
                        ></div>
                        <div className="font-semibold text-gray-800 text-sm">
                          {style.icon} {style.label}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {style.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* Preview summary */}
            <SectionCard title="📋 Итог — что будет включено" subtitle="">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { num: 1, label: "Чтение вслух", enabled: formData.task1.enabled },
                  { num: 2, label: "Вопросы по рекламе", enabled: formData.task2.enabled },
                  { num: 3, label: "Интервью", enabled: formData.task3.enabled },
                  { num: 4, label: "Сравнение фото", enabled: formData.task4.enabled },
                ].map((t) => (
                  <div
                    key={t.num}
                    className={`p-3 rounded-xl border-2 text-center ${
                      t.enabled
                        ? "border-green-300 bg-green-50"
                        : "border-gray-200 bg-gray-50 opacity-50"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-2 ${
                        t.enabled
                          ? "bg-green-500 text-white"
                          : "bg-gray-300 text-gray-500"
                      }`}
                    >
                      {t.num}
                    </div>
                    <div className="text-xs font-medium text-gray-700">
                      {t.label}
                    </div>
                    <div
                      className={`text-xs mt-1 ${
                        t.enabled ? "text-green-600" : "text-gray-400"
                      }`}
                    >
                      {t.enabled ? "✓ включено" : "отключено"}
                    </div>
                  </div>
                ))}
              </div>
              {formData.topic && (
                <div className="mt-4 p-3 bg-indigo-50 rounded-xl">
                  <p className="text-sm text-indigo-700">
                    <span className="font-semibold">Тема:</span> {formData.topic}
                  </p>
                  {formData.vocabulary && (
                    <p className="text-sm text-indigo-700 mt-1">
                      <span className="font-semibold">Лексика:</span>{" "}
                      {formData.vocabulary.substring(0, 60)}
                      {formData.vocabulary.length > 60 ? "..." : ""}
                    </p>
                  )}
                  {formData.grammar && (
                    <p className="text-sm text-indigo-700 mt-1">
                      <span className="font-semibold">Грамматика:</span>{" "}
                      {formData.grammar.substring(0, 60)}
                      {formData.grammar.length > 60 ? "..." : ""}
                    </p>
                  )}
                </div>
              )}
            </SectionCard>

            <div className="flex justify-between">
              <button
                onClick={() => setActiveTab("tasks")}
                className="border border-gray-300 text-gray-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all flex items-center gap-2"
              >
                ← Задания
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formData.topic.trim()}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-base"
              >
                ✨ Сгенерировать промпт
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface SectionCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

function SectionCard({ title, subtitle, children }: SectionCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/50">
        <h2 className="font-bold text-gray-800">{title}</h2>
        {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}
