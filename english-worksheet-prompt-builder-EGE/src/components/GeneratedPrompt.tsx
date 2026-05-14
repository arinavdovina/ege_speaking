import { useState } from "react";
import { FormData } from "../types";

interface Props {
  prompt: string;
  formData: FormData;
  onBack: () => void;
}

const AI_TOOLS = [
  {
    name: "Midjourney",
    icon: "🎨",
    url: "https://www.midjourney.com",
    color: "from-violet-500 to-purple-600",
    hint: "Лучший результат. Используй в Discord: /imagine [промпт]",
    badge: "Рекомендуется",
    badgeColor: "bg-green-100 text-green-700",
  },
  {
    name: "DALL·E 3",
    icon: "🤖",
    url: "https://chat.openai.com",
    color: "from-green-500 to-teal-600",
    hint: "В ChatGPT: вставь промпт и попроси создать изображение",
    badge: "ChatGPT Plus",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    name: "Adobe Firefly",
    icon: "🔥",
    url: "https://firefly.adobe.com",
    color: "from-orange-500 to-red-600",
    hint: "Хорошее качество текста на изображениях",
    badge: "Бесплатно",
    badgeColor: "bg-orange-100 text-orange-700",
  },
  {
    name: "Stable Diffusion",
    icon: "⚡",
    url: "https://stablediffusionweb.com",
    color: "from-blue-500 to-indigo-600",
    hint: "Через Leonardo.ai или Automatic1111",
    badge: "Открытый",
    badgeColor: "bg-gray-100 text-gray-700",
  },
  {
    name: "Canva AI",
    icon: "✏️",
    url: "https://www.canva.com",
    color: "from-cyan-500 to-blue-600",
    hint: "Magic Media в Canva — просто и удобно",
    badge: "Для начинающих",
    badgeColor: "bg-cyan-100 text-cyan-700",
  },
  {
    name: "Bing Image Creator",
    icon: "🌐",
    url: "https://www.bing.com/create",
    color: "from-blue-400 to-blue-600",
    hint: "Бесплатно на базе DALL·E 3",
    badge: "Бесплатно",
    badgeColor: "bg-green-100 text-green-700",
  },
];

export default function GeneratedPrompt({ prompt, formData, onBack }: Props) {
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState<"prompt" | "tips" | "tools">("prompt");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
      const el = document.createElement("textarea");
      el.value = prompt;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const enabledTasks = [
    formData.task1.enabled && "Task 1 (Чтение)",
    formData.task2.enabled && "Task 2 (Вопросы)",
    formData.task3.enabled && "Task 3 (Интервью)",
    formData.task4.enabled && "Task 4 (Фото)",
  ].filter(Boolean);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white shadow-xl">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="bg-white/20 hover:bg-white/30 rounded-xl p-2 transition-all"
            >
              ← Назад
            </button>
            <div className="bg-white/20 rounded-2xl p-3">
              <span className="text-3xl">✨</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Промпт готов!</h1>
              <p className="text-indigo-200 text-sm mt-1">
                Тема: <strong>{formData.topic}</strong> • {enabledTasks.join(", ")}
              </p>
            </div>
          </div>

          <div className="mt-5 flex gap-2">
            {(["prompt", "tips", "tools"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSection(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeSection === tab
                    ? "bg-white text-indigo-700 shadow-lg"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                {tab === "prompt" && "📋 Промпт"}
                {tab === "tips" && "💡 Советы"}
                {tab === "tools" && "🛠️ Инструменты"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Prompt Tab */}
        {activeSection === "prompt" && (
          <div className="space-y-5">
            {/* Summary cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatCard label="Тема" value={formData.topic || "—"} icon="🎯" color="indigo" />
              <StatCard label="Уровень" value={formData.studentLevel} icon="📊" color="blue" />
              <StatCard label="Класс" value={`${formData.grade} класс`} icon="🎓" color="green" />
              <StatCard label="Заданий" value={`${enabledTasks.length} из 4`} icon="📝" color="purple" />
            </div>

            {/* Prompt box */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                <div>
                  <h2 className="font-bold text-gray-800">📋 Ваш промпт</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Скопируйте и вставьте в нейросеть для генерации картинки
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs bg-gray-200 text-gray-600 px-3 py-1 rounded-full">
                    {prompt.length} символов
                  </span>
                  <button
                    onClick={handleCopy}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                      copied
                        ? "bg-green-500 text-white"
                        : "bg-indigo-600 text-white hover:bg-indigo-700"
                    }`}
                  >
                    {copied ? "✓ Скопировано!" : "📋 Копировать"}
                  </button>
                </div>
              </div>

              <div className="relative">
                <pre className="p-6 text-sm text-gray-700 whitespace-pre-wrap font-mono leading-relaxed bg-gray-50/30 max-h-[500px] overflow-y-auto">
                  {prompt}
                </pre>
              </div>
            </div>

            {/* Quick copy CTA */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">Готово! Что дальше?</h3>
                <p className="text-indigo-200 text-sm mt-1">
                  Скопируйте промпт и вставьте в любую нейросеть для генерации изображения
                </p>
              </div>
              <button
                onClick={handleCopy}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all flex-shrink-0 ${
                  copied
                    ? "bg-green-400 text-white"
                    : "bg-white text-indigo-700 hover:bg-indigo-50"
                }`}
              >
                {copied ? "✓ Скопировано!" : "📋 Скопировать промпт"}
              </button>
            </div>

            {/* Tags / metadata */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-800 mb-3">🏷️ Параметры этого промпта</h3>
              <div className="flex flex-wrap gap-2">
                <Tag label={`Тема: ${formData.topic}`} color="indigo" />
                <Tag label={`Уровень: ${formData.studentLevel}`} color="blue" />
                <Tag label={`Класс: ${formData.grade}`} color="green" />
                <Tag label={`Стиль: ${formData.promptStyle}`} color="gray" />
                <Tag label={`Дизайн: ${formData.imageStyle}`} color="purple" />
                {formData.task1.enabled && <Tag label="Task 1: Чтение" color="blue" />}
                {formData.task2.enabled && <Tag label="Task 2: Вопросы" color="green" />}
                {formData.task3.enabled && <Tag label="Task 3: Интервью" color="orange" />}
                {formData.task4.enabled && <Tag label="Task 4: Фото" color="purple" />}
                {formData.vocabulary && <Tag label={`Лексика: ${formData.vocabulary.substring(0, 30)}...`} color="teal" />}
                {formData.grammar && <Tag label={`Грамматика: ${formData.grammar.substring(0, 30)}...`} color="red" />}
              </div>
            </div>
          </div>
        )}

        {/* Tips Tab */}
        {activeSection === "tips" && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="font-bold text-gray-800 text-lg mb-4">💡 Советы по использованию промпта</h2>
              <div className="space-y-4">
                {[
                  {
                    icon: "🎯",
                    title: "Для лучшего результата в Midjourney",
                    tips: [
                      "Добавь в конце: --ar 3:4 --style raw (соотношение A4)",
                      "Используй --quality 2 для более чёткого текста",
                      "Попробуй --no watermark для удаления водяных знаков",
                      "Команда /imagine prompt: [твой текст] в Discord",
                    ],
                  },
                  {
                    icon: "🤖",
                    title: "Для DALL·E 3 в ChatGPT",
                    tips: [
                      "Начни с: 'Создай изображение рабочего листа...'",
                      "Попроси: 'Сделай текст чётким и читаемым'",
                      "Если текст нечёткий — попроси пересоздать",
                      "Можно уточнять деталь за деталью",
                    ],
                  },
                  {
                    icon: "✏️",
                    title: "Доработка в Canva",
                    tips: [
                      "Сгенерируй базовую картинку, затем доработай текст в Canva",
                      "Используй Text to image для фоновых элементов",
                      "Добавь реальные фотографии из Canva для Task 4",
                      "Используй шаблоны 'Worksheet' для форматирования",
                    ],
                  },
                  {
                    icon: "📐",
                    title: "Форматирование и печать",
                    tips: [
                      "Запрашивай изображение 2480×3508 px (A4 при 300 DPI)",
                      "При печати выбери 'Fit to page'",
                      "Сохраняй в PNG для лучшего качества текста",
                      "Проверь читаемость мелкого текста перед печатью",
                    ],
                  },
                ].map((section, i) => (
                  <div key={i} className="border border-gray-100 rounded-xl p-4">
                    <h3 className="font-semibold text-gray-800 mb-2">
                      {section.icon} {section.title}
                    </h3>
                    <ul className="space-y-1">
                      {section.tips.map((tip, j) => (
                        <li key={j} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-indigo-400 mt-0.5">→</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
              <h3 className="font-bold text-amber-800 mb-2">⚠️ Важно знать</h3>
              <ul className="space-y-2 text-sm text-amber-700">
                <li>• AI-нейросети не всегда воспроизводят текст точно — перепроверяй содержание перед выдачей ученикам</li>
                <li>• Для критически важных экзаменов лучше использовать AI как основу и дорабатывать вручную</li>
                <li>• Вопросы и тексты на русском языке можно добавить в сгенерированную картинку через Canva или Word</li>
                <li>• Если AI не воспроизводит нужный текст — попробуй более короткий промпт с одним заданием</li>
              </ul>
            </div>
          </div>
        )}

        {/* Tools Tab */}
        {activeSection === "tools" && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="font-bold text-gray-800 text-lg mb-1">🛠️ Где использовать промпт</h2>
              <p className="text-sm text-gray-500 mb-5">
                Выберите нейросеть и перейдите по ссылке. После этого скопируйте промпт и вставьте туда.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {AI_TOOLS.map((tool) => (
                  <a
                    key={tool.name}
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.color} text-white flex items-center justify-center text-xl flex-shrink-0`}>
                        {tool.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
                            {tool.name}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${tool.badgeColor}`}>
                            {tool.badge}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{tool.hint}</p>
                        <p className="text-xs text-indigo-500 mt-1.5 group-hover:text-indigo-700">
                          {tool.url} →
                        </p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="font-bold text-gray-800 mb-4">📋 Пошаговая инструкция</h2>
              <ol className="space-y-3">
                {[
                  { step: "1", text: "Нажмите «Скопировать промпт» на вкладке «Промпт»", icon: "📋" },
                  { step: "2", text: "Перейдите на сайт выбранной нейросети (например, ChatGPT или Midjourney)", icon: "🌐" },
                  { step: "3", text: "Вставьте промпт в поле для генерации изображения", icon: "✏️" },
                  { step: "4", text: "Дождитесь генерации (обычно 30–60 секунд)", icon: "⏳" },
                  { step: "5", text: "Скачайте изображение и проверьте содержание", icon: "✅" },
                  { step: "6", text: "При необходимости доработайте текст в Canva или Word", icon: "🖊️" },
                  { step: "7", text: "Распечатайте и используйте на уроке!", icon: "🖨️" },
                ].map((item) => (
                  <li key={item.step} className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                      {item.step}
                    </span>
                    <span className="text-sm text-gray-700 pt-1.5">
                      {item.icon} {item.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Bottom CTA */}
            <div className="text-center">
              <button
                onClick={handleCopy}
                className={`px-8 py-4 rounded-2xl font-bold text-base transition-all shadow-lg ${
                  copied
                    ? "bg-green-500 text-white"
                    : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700"
                }`}
              >
                {copied ? "✓ Промпт скопирован!" : "📋 Скопировать промпт"}
              </button>
              <p className="text-sm text-gray-400 mt-2">или вернитесь назад, чтобы изменить настройки</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: string;
  icon: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    indigo: "bg-indigo-50 border-indigo-100 text-indigo-700",
    blue: "bg-blue-50 border-blue-100 text-blue-700",
    green: "bg-green-50 border-green-100 text-green-700",
    purple: "bg-purple-50 border-purple-100 text-purple-700",
  };

  return (
    <div className={`rounded-xl border p-4 ${colorMap[color] || colorMap.indigo}`}>
      <div className="text-xl mb-1">{icon}</div>
      <div className="text-xs opacity-70">{label}</div>
      <div className="font-bold text-sm mt-0.5 truncate">{value}</div>
    </div>
  );
}

function Tag({
  label,
  color,
}: {
  label: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    indigo: "bg-indigo-100 text-indigo-700",
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    purple: "bg-purple-100 text-purple-700",
    gray: "bg-gray-100 text-gray-700",
    orange: "bg-orange-100 text-orange-700",
    teal: "bg-teal-100 text-teal-700",
    red: "bg-red-100 text-red-700",
  };

  return (
    <span className={`text-xs px-3 py-1 rounded-full font-medium ${colorMap[color] || colorMap.gray}`}>
      {label}
    </span>
  );
}
