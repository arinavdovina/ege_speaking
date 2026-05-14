import { Task2Config } from "../../types";

interface Props {
  config: Task2Config;
  onChange: (config: Task2Config) => void;
}

const advertisementTypes = [
  { id: "language school", label: "Языковая школа" },
  { id: "sports club", label: "Спортивный клуб" },
  { id: "museum", label: "Музей" },
  { id: "summer camp", label: "Летний лагерь" },
  { id: "shop / store", label: "Магазин" },
  { id: "cafe / restaurant", label: "Кафе" },
  { id: "event / festival", label: "Мероприятие" },
  { id: "online course", label: "Онлайн-курс" },
];

export default function Task2Section({ config, onChange }: Props) {
  const update = <K extends keyof Task2Config>(key: K, value: Task2Config[K]) => {
    onChange({ ...config, [key]: value });
  };

  const updateQuestion = (index: number, value: string) => {
    const newQ = [...config.questions];
    newQ[index] = value;
    update("questions", newQ);
  };

  return (
    <TaskCard
      number={2}
      title="Вопросы по объявлению"
      description="Студент задаёт 4 вопроса по рекламному объявлению (20 сек на вопрос)"
      enabled={config.enabled}
      onToggle={(v) => update("enabled", v)}
      color="green"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📢 Тип объявления
            </label>
            <div className="grid grid-cols-2 gap-2">
              {advertisementTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => update("advertisementType", type.id)}
                  className={`p-2 rounded-lg border-2 text-xs text-center transition-all ${
                    config.advertisementType === type.id
                      ? "border-green-500 bg-green-50 text-green-700 font-semibold"
                      : "border-gray-200 text-gray-600 hover:border-green-200"
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📝 Тема объявления (уточнение)
            </label>
            <input
              type="text"
              value={config.advertisementTopic}
              onChange={(e) => update("advertisementTopic", e.target.value)}
              placeholder="Например: learning French, fitness classes..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"
            />
            <p className="text-xs text-gray-400 mt-1">
              Вариант: "learn French at a language school"
            </p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            ❓ 4 пункта для вопросов студента
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {config.questions.slice(0, 4).map((q, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <input
                  type="text"
                  value={q}
                  onChange={(e) => updateQuestion(i, e.target.value)}
                  placeholder={
                    ["location", "opening hours / schedule", "price / cost", "discounts for students"][i]
                  }
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"
                />
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Оставьте пустыми для автоматического заполнения (location, hours, price, discounts)
          </p>
        </div>

        <div className="p-3 bg-green-50 rounded-xl text-xs text-green-700">
          <strong>Формат:</strong> Двухколоночный макет — слева задание + список пунктов, справа реалистичное рекламное объявление с фото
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
