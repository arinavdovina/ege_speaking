export interface TaskConfig {
  enabled: boolean;
}

export interface Task1Config extends TaskConfig {
  textTopic: string;
  textLength: "short" | "medium" | "long";
}

export interface Task2Config extends TaskConfig {
  advertisementType: string;
  advertisementTopic: string;
  questions: string[];
}

export interface Task3Config extends TaskConfig {
  interviewTopic: string;
  channelName: string;
  questions: string[];
}

export interface Task4Config extends TaskConfig {
  projectTopic: string;
  photo1Description: string;
  photo2Description: string;
  bulletPoints: string[];
}

export interface FormData {
  // General
  studentLevel: "A1" | "A2" | "B1" | "B2";
  grade: string;
  topic: string;
  vocabulary: string;
  grammar: string;
  additionalRequirements: string;

  // Tasks
  task1: Task1Config;
  task2: Task2Config;
  task3: Task3Config;
  task4: Task4Config;

  // Style
  promptStyle: "detailed" | "concise" | "structured";
  imageStyle: "clean" | "colorful" | "minimalist";
  language: "english" | "russian-instructions";
}
