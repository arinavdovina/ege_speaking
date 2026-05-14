import { FormData } from "../types";

export function generatePrompt(data: FormData): string {
  const parts: string[] = [];

  const levelMap = {
    A1: "Beginner (A1)",
    A2: "Elementary (A2)",
    B1: "Pre-Intermediate / Intermediate (B1) — OGE level",
    B2: "Upper-Intermediate (B2)",
  };

  const styleInstructions = {
    detailed: "Be very detailed and explicit in all instructions.",
    concise: "Keep instructions concise but clear.",
    structured:
      "Use clear structured formatting with numbered lists and bullet points.",
  };

  const imageStyleInstructions = {
    clean:
      "The worksheet should have a clean, professional look with a white background, clear borders, and black text. Use simple numbered circles for task labels.",
    colorful:
      "The worksheet should have a colorful, engaging design with light pastel backgrounds for task boxes, colored accents, and visually appealing layout.",
    minimalist:
      "The worksheet should have a minimalist design — white space, minimal decorations, clean typography.",
  };

  // Header
  parts.push(
    `Create a high-quality image of an OGE English oral exam worksheet (устная часть ЕГЭ по английскому языку) for Russian school students, Grade ${data.grade || "9"}, level ${levelMap[data.studentLevel]}.`
  );

  parts.push(`\nTOPIC: "${data.topic}"`);

  if (data.vocabulary.trim()) {
    parts.push(
      `\nVOCABULARY TO INCLUDE: ${data.vocabulary}. The tasks should naturally require students to use these words and expressions.`
    );
  }

  if (data.grammar.trim()) {
    parts.push(
      `\nGRAMMAR FOCUS: ${data.grammar}. The tasks should be designed so that students naturally need to use these grammar structures in their answers.`
    );
  }

  parts.push(`\n${styleInstructions[data.promptStyle]}`);
  parts.push(`\n${imageStyleInstructions[data.imageStyle]}`);

  parts.push(`\n\n=== WORKSHEET STRUCTURE ===`);
  parts.push(
    `The image should look like a printed A4 worksheet page with the following tasks:`
  );

  // Task 1
  if (data.task1.enabled) {
    parts.push(`\n\n--- TASK 1 (Reading Aloud) ---`);
    parts.push(
      `Show a numbered circle with "1" and bold task instructions: "Task 1. Imagine that you are preparing a project with your friend. You have found some interesting material for the presentation and you want to read this text to your friend. You have 1.5 minutes to read the text silently, then be ready to read it out loud. You will not have more than 1.5 minutes to read it."`
    );
    parts.push(
      `Below the instructions, show a ${data.task1.textLength === "short" ? "short (8–10 sentences)" : data.task1.textLength === "medium" ? "medium (12–15 sentences)" : "long (15–18 sentences)"} informational text about "${data.task1.textTopic || data.topic}". The text should be level-appropriate for B1, factual, engaging, and written in simple clear English. The text should be formatted with justified alignment and displayed in a readable font.`
    );
  }

  // Task 2
  if (data.task2.enabled) {
    parts.push(`\n\n--- TASK 2 (Asking Questions) ---`);
    parts.push(
      `Show a numbered circle with "2" and bold task instructions: "Task 2. Study the advertisement."`
    );
    parts.push(
      `Show a two-column layout: on the left, bold text saying "You are considering ${data.task2.advertisementTopic || "visiting a place"} and you'd like to get more information. In 1.5 minutes you are to ask four direct questions to find out the following:" followed by a numbered list of 4 questions:`
    );
    const t2questions =
      data.task2.questions.filter((q) => q.trim()).length > 0
        ? data.task2.questions.filter((q) => q.trim())
        : [
            "location",
            "opening hours",
            "price / entrance fee",
            "discounts for students",
          ];
    t2questions.slice(0, 4).forEach((q, i) => {
      parts.push(`  ${i + 1}. ${q}`);
    });
    parts.push(
      `On the right column, show a realistic-looking advertisement box for "${data.task2.advertisementTopic || data.topic}" with a headline like "Visit our ${data.task2.advertisementType || "place"}!" and a relevant stock-photo-style image inside the ad.`
    );
    parts.push(
      `Below, add: "You have 20 seconds to ask each question." in bold.`
    );
  }

  // Task 3
  if (data.task3.enabled) {
    parts.push(`\n\n--- TASK 3 (Interview) ---`);
    parts.push(
      `Show a numbered circle with "3" and bold task instructions: "Task 3. You are going to give an interview. You have to answer five questions. Give full answers to the questions (2–3 sentences). Remember that you have 40 seconds to answer each question."`
    );
    parts.push(
      `Show a horizontal divider line, then an interviewer introduction in bold: "Interviewer: Hello everybody! It's ${data.task3.channelName || "Teenagers Round the World Channel"}. Our guest today is a teenager from Russia and we are going to discuss ${data.task3.interviewTopic || data.topic}. We'd like to know our guest's point of view on this issue. Please answer five questions. So, let's get started."`
    );
    const t3questions =
      data.task3.questions.filter((q) => q.trim()).length > 0
        ? data.task3.questions.filter((q) => q.trim())
        : [
            `Is ${data.topic} important in your daily life?`,
            `How often do you think about ${data.topic}?`,
            `What do you enjoy most about ${data.topic}?`,
            `What challenges do you face related to ${data.topic}?`,
            `What advice would you give others about ${data.topic}?`,
          ];
    parts.push(`Show a numbered list of 5 interview questions:`);
    t3questions.slice(0, 5).forEach((q, i) => {
      parts.push(`  ${i + 1}. ${q}`);
    });
  }

  // Task 4
  if (data.task4.enabled) {
    parts.push(`\n\n--- TASK 4 (Photo Comparison) ---`);
    parts.push(
      `Show a numbered circle with "4" and bold task instructions: "Task 4. Imagine that you and your friend are doing a school project \\"${data.task4.projectTopic || data.topic}\\". You have found some photos to illustrate it but for technical reasons you cannot send them now. Leave a voice message to your friend explaining your choice of the photos and sharing some ideas about the project. In 2.5 minutes be ready to:"`
    );
    const t4bullets =
      data.task4.bulletPoints.filter((b) => b.trim()).length > 0
        ? data.task4.bulletPoints.filter((b) => b.trim())
        : [
            "explain the choice of the illustrations for the project by briefly describing them and noting the differences",
            `mention the advantages (1–2) of the two aspects of ${data.task4.projectTopic || data.topic}`,
            `mention the disadvantages (1–2) of the two aspects of ${data.task4.projectTopic || data.topic}`,
            `express your opinion on the subject of the project – which option you would prefer and why`,
          ];
    parts.push(`Show bullet points:`);
    t4bullets.forEach((b) => {
      parts.push(`  • ${b}`);
    });
    parts.push(
      `\nThen show in bold: "You will speak for not more than 3 minutes (12–15 sentences). You have to talk continuously."`
    );
    parts.push(
      `\nBelow, show two side-by-side realistic photographs: Photo 1 showing "${data.task4.photo1Description || "first aspect of " + (data.task4.projectTopic || data.topic)}" and Photo 2 showing "${data.task4.photo2Description || "second aspect of " + (data.task4.projectTopic || data.topic)}". The photos should look like real stock photography, placed in a 2-column grid at the bottom of the page.`
    );
  }

  // Footer instructions
  parts.push(`\n\n=== FORMATTING REQUIREMENTS ===`);
  parts.push(
    `- The entire output should look like a single scanned/printed A4 page`
  );
  parts.push(`- Font: clean serif or sans-serif, professional`);
  parts.push(`- Task numbers: displayed in filled circles (like ①②③④)`);
  parts.push(`- Task titles: bold`);
  parts.push(`- Body text: regular weight, justified alignment`);
  parts.push(`- Horizontal rules/dividers between task instructions and content`);
  parts.push(`- Adequate margins and white space`);
  parts.push(
    `- The worksheet should look authentic, like a real Russian OGE exam handout`
  );
  parts.push(
    `- Do NOT add any watermarks, logos, or extraneous text outside the worksheet`
  );
  parts.push(`- Image dimensions: portrait orientation (A4 ratio ~1:1.414)`);

  if (data.additionalRequirements.trim()) {
    parts.push(
      `\n\nADDITIONAL REQUIREMENTS: ${data.additionalRequirements}`
    );
  }

  return parts.join("\n");
}
