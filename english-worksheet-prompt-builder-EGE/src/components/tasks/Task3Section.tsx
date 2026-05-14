import { Task3Config } from "../../types";

interface Props {
  config: Task3Config;
  onChange: (config: Task3Config) => void;
  mainTopic: string;
}

export default function Task3Section({ config, onChange, mainTopic }: Props) {
  const update = <K extends keyof Task3Config>(key: K, value: Task3Config[K]) => {
    onChange({ ...config, [key]: value });
  };

  const updateQuestion = (index: number, value: string) => {
    const newQ = [...config.questions];
    newQ[index] = value;
    update("questions", newQ);
  };

  const defaultQuestions = mainTopic
    ? [
        `Is ${mainTopic.toLowerCase()} important in your life? Why?`,
        `How often do you think about / deal with ${mainTopic.toLowerCase()}?`,
        `What do you enjoy most about ${mainTopic.toLowerCase()}?`,
        `What problems or challenges do you face related to ${mainTopic.toLowerCase()}?`,
        `What advice would you give to other teenagers about ${mainTopic.toLowerCase()}?`,
      ]
    : [
        "Question 1 (about the topic)",
        "Question 2 (personal experience)",
        "Question 3 (opinion / attitude)",
        "Question 4 (challenges / problems)",
        "Question 5 (advice / future)",
      ];

  const channelSuggestions = [
    "Teenagers Round the World",
    "Youth Voices Channel",
    "Teen Talk Show",
    "Global Youth Network",
    "Student Life Channel",
  ];

  return (
    <TaskCard
      number={3}
      title="Интервью"
      description="Студент отвечает на 5 вопросов интервьюера (40 сек на ответ, 2–3 предложения)"
      enabled={config.enabled}
      onToggle={(v) => update("enabled", v)}
      color="orange"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📺 Название канала / шоу
            </label>
            <input
              type="text"
              value={config.channelName}
              onChange={(e) => update("channelName", e.target.value)}
              placeholder="Teenagers Round the World Channel"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 bg-gray-50"
            />
            <div className="flex flex-wrap gap-1 mt-2">
              {channelSuggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => update("channelName", s)}
                  className="text-xs px-2 py-1 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 border border-orange-200"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              🎙️ Тема интервью
            </label>
            <input
              type="text"
              value={config.interviewTopic}
              onChange={(e) => update("interviewTopic", e.target.value)}
              placeholder={mainTopic || "Например: friendship, technology..."}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 bg-gray-50"
            />
            <p className="text-xs text-gray-400 mt-1">
              По умолчанию используется общая тема: "{mainTopic || "тема не задана"}"
            </p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            ❓ 5 вопросов интервью
          </label>
          <div className="space-y-2">
            {config.questions.slice(0, 5).map((q, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-700 text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <input
                  type="text"
                  value={q}
                  onChange={(e) => updateQuestion(i, e.target.value)}
                  placeholder={defaultQuestions[i]}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 bg-gray-50"
                />
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Оставьте пустыми — будут автоматически созданы подходящие вопросы на основе темы
          </p>
        </div>

        <div className="p-3 bg-orange-50 rounded-xl text-xs text-orange-700">
          <strong>Формат:</strong> Инструкция → линия → вступительный монолог интервьюера → нумерованный список 5 вопросов
        </div>
      </div>
    </TaskCard>
  );
}

interface TaskCardProps {
  number: number;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: (v: boolean) => void;
  color: "blue" | "green" | "orange" | "purple";
  children: React.ReactNode;
}

const colorMap = {
  blue: { circle: "bg-blue-600", border: "border-blue-200", bg: "bg-blue-600" },
  green: { circle: "bg-green-600", border: "border-green-200", bg: "bg-green-600" },
  orange: { circle: "bg-orange-500", border: "border-orange-200", bg: "bg-orange-500" },
  purple: { circle: "bg-purple-600", border: "border-purple-200", bg: "bg-purple-600" },
};

function TaskCard({ number, title, description, enabled, onToggle, color, children }: TaskCardProps) {
  const colors = colorMap[color];

  return (
    <div className={`bg-white rounded-2xl shadow-sm border-2 transition-all ${enabled ? colors.border : "border-gray-100"} overflow-hidden`}>
      <div className="px-6 py-4 flex items-center justify-between bg-gray-50/50">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-full ${enabled ? colors.circle : "bg-gray-300"} text-white flex items-center justify-center font-bold text-sm`}>
            {number}
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-sm">Task {number}: {title}</h3>
            <p className="text-xs text-gray-500">{description}</p>
          </div>
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <span className="text-xs text-gray-500">{enabled ? "Включено" : "Отключено"}</span>
          <div
            className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${enabled ? colors.bg : "bg-gray-300"}`}
            onClick={() => onToggle(!enabled)}
          >
            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${enabled ? "translate-x-6" : "translate-x-1"}`} />
          </div>
        </label>
      </div>
      {enabled && (
        <div className="p-6">
          {children}
        </div>
      )}
    </div>
  );
}
