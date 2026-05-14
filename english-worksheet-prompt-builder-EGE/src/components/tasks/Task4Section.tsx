import { Task4Config } from "../../types";

interface Props {
  config: Task4Config;
  onChange: (config: Task4Config) => void;
}

export default function Task4Section({ config, onChange }: Props) {
  const update = <K extends keyof Task4Config>(key: K, value: Task4Config[K]) => {
    onChange({ ...config, [key]: value });
  };

  const updateBullet = (index: number, value: string) => {
    const newB = [...config.bulletPoints];
    newB[index] = value;
    update("bulletPoints", newB);
  };

  const defaultBullets = [
    "explain the choice of the illustrations by briefly describing them and noting the differences",
    "mention the advantages (1–2) of the two options shown in the pictures",
    "mention the disadvantages (1–2) of the two options shown in the pictures",
    "express your opinion — which option you would prefer and why",
  ];

  return (
    <TaskCard
      number={4}
      title="Сравнение двух фотографий"
      description="Студент записывает голосовое сообщение, описывая и сравнивая 2 фото (3 мин, 12–15 предложений)"
      enabled={config.enabled}
      onToggle={(v) => update("enabled", v)}
      color="purple"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📁 Тема проекта
            </label>
            <input
              type="text"
              value={config.projectTopic}
              onChange={(e) => update("projectTopic", e.target.value)}
              placeholder="Например: Healthy Lifestyle, Travel, Sports..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-gray-50"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📷 Фото 1 — что изображено?
            </label>
            <textarea
              value={config.photo1Description}
              onChange={(e) => update("photo1Description", e.target.value)}
              placeholder="Например: two girls cooking healthy food at home in the kitchen"
              rows={2}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-gray-50 resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📷 Фото 2 — что изображено?
            </label>
            <textarea
              value={config.photo2Description}
              onChange={(e) => update("photo2Description", e.target.value)}
              placeholder="Например: a young woman doing cardio exercise on a bike at the gym"
              rows={2}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-gray-50 resize-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 p-3 bg-purple-50 rounded-xl">
          <div className="flex items-center gap-2 text-xs text-purple-700">
            <span className="text-2xl">📸</span>
            <span className="italic">
              {config.photo1Description || "Фото 1: [описание не задано]"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-purple-700">
            <span className="text-2xl">📸</span>
            <span className="italic">
              {config.photo2Description || "Фото 2: [описание не задано]"}
            </span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            📋 Пункты плана (bullet points)
          </label>
          <div className="space-y-2">
            {config.bulletPoints.slice(0, 4).map((b, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-2.5 w-2 h-2 rounded-full bg-purple-400 flex-shrink-0"></span>
                <input
                  type="text"
                  value={b}
                  onChange={(e) => updateBullet(i, e.target.value)}
                  placeholder={defaultBullets[i]}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-gray-50"
                />
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Оставьте пустыми для стандартных пунктов ЕГЭ
          </p>
        </div>

        <div className="p-3 bg-purple-50 rounded-xl text-xs text-purple-700">
          <strong>Формат:</strong> Инструкция → bullet points → жирный текст про длину ответа → 2 фото бок о бок внизу страницы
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
