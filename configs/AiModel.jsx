const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 8192,
  responseMimeType: "application/json",
};

export const generateCourseLayout_AI = model.startChat({
  generationConfig,
  history: [
    {
      role: "user",
      parts: [
        {
          text:
            "Generate a course tutorial on the following details with fields as course name, description, along with chapter name, about, duration: category: 'Programming', topic: Python, level: Basic, duration: 1 hour, noOfChapters: 5, in JSON format.",
        },
      ],
    },
    {
      role: "model",
      parts: [
        {
          text: `{
  "category": "",
  "topic": "",
  "level": "",
  "duration": "",
  "noOfChapters": 0,
  "course": {
    "course_name": "",
    "description": ""
  },
  "chapters": [
    {
      "chapter_name": "",
      "about": "",
      "duration": ""
    }
  ]
}`,
        },
      ],
    },
  ],
});


// This is the new part to generate the chapter details
export const generateChapterContent_AI = model.startChat({
  generationConfig,
  history: [
    {
      role: "user",
      parts: [
        {
          text: `Explain the concept in detail on Topic: 'Python Programming', Chapter: 'Introduction to Python', in JSON Format with a list of arrays with fields as title, description in detail, Code Example (Code field in <precode> format) if applicable.`,
        },
      ],
    },
    {
      role: "model",
      parts: [
        {
          text: `[
            {
              "title": "",
              "description": "",
              "code_example": {
                "code": "<precode></precode>"
              }
            }
          ]`,
        },
      ],
    },
  ],
});