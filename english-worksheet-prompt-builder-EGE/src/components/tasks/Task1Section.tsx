import { Task1Config } from "../../types";

interface Props {
  config: Task1Config;
  onChange: (config: Task1Config) => void;
}

export default function Task1Section({ config, onChange }: Props) {
  const update = <K extends keyof Task1Config>(key: K, value: Task1Config[K]) => {
    onChange({ ...config, [key]: value });
  };

  return (
    <TaskCard
      number={1}
      title="Чтение вслух"
      description="Студент читает текст в слух (1.5 мин подготовки + 1.5 мин чтения)"
      enabled={config.enabled}
      onToggle={(v) => update("enabled", v)}
      color="blue"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            📖 Тема текста для чтения
          </label>
          <input
            type="text"
            value={config.textTopic}
            onChange={(e) => update("textTopic", e.target.value)}
            placeholder="Оставьте пустым — будет использована общая тема"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-50"
          />
          <p className="text-xs text-gray-400 mt-1">
            Текст должен быть информационным, ~150–180 слов
          </p>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            📏 Длина текста
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "short", label: "Короткий", desc: "8–10 предл." },
              { id: "medium", label: "Средний", desc: "12–15 предл." },
              { id: "long", label: "Длинный", desc: "15–18 предл." },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => update("textLength", opt.id as Task1Config["textLength"])}
                className={`p-2 rounded-lg border-2 text-center text-xs transition-all ${
                  config.textLength === opt.id
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 text-gray-600 hover:border-blue-200"
                }`}
              >
                <div className="font-semibold">{opt.label}</div>
                <div className="text-gray-400 mt-0.5">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 p-3 bg-blue-50 rounded-xl text-xs text-blue-700">
        <strong>Формат в рабочем листе:</strong> Инструкция → горизонтальная линия → информационный текст по теме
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
            className={`w-11 h-6 rounded-full transition-colors relative ${enabled ? colors.bg : "bg-gray-300"}`}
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
