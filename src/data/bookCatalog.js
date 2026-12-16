const editions = [
  { name: "Complete Beginner Guide", level: "Beginner" },
  { name: "Practical Learning Workbook", level: "Intermediate" },
  { name: "Advanced Concepts and Projects", level: "Advanced" }
];

const collections = [
  {
    category: "Programming Languages",
    language: "English",
    topics: [
      "Python Programming",
      "Java Programming",
      "C Programming",
      "C++ Programming",
      "JavaScript Programming",
      "Data Types and Variables",
      "Object Oriented Programming",
      "Functions and Recursion",
      "Programming Logic",
      "Problem Solving with Code"
    ]
  },
  {
    category: "Data Structures and Algorithms",
    language: "English",
    topics: [
      "Arrays and Strings",
      "Linked Lists",
      "Stacks and Queues",
      "Trees and Binary Trees",
      "Graphs and Graph Algorithms",
      "Searching Techniques",
      "Sorting Algorithms",
      "Hashing Techniques",
      "Dynamic Programming",
      "Algorithm Design and Analysis"
    ]
  },
  {
    category: "Core Computer Science",
    language: "English",
    topics: [
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Computer Organization",
      "Digital Logic Design",
      "Software Engineering",
      "Compiler Design",
      "Theory of Computation",
      "Computer Architecture",
      "Information Systems"
    ]
  },
  {
    category: "Web and App Development",
    language: "English",
    topics: [
      "HTML and CSS",
      "React Development",
      "Node.js Development",
      "Frontend Web Development",
      "Backend Web Development",
      "Full Stack Development",
      "Responsive Web Design",
      "Mobile App Development",
      "UI and UX Design",
      "Website Project Development"
    ]
  },
  {
    category: "Advanced Technology",
    language: "English",
    topics: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Data Science",
      "Cybersecurity",
      "Cloud Computing",
      "Internet of Things",
      "Blockchain Technology",
      "Big Data Analytics",
      "Generative AI"
    ]
  },
  {
    category: "Engineering Mathematics",
    language: "English",
    topics: [
      "Engineering Mathematics",
      "Discrete Mathematics",
      "Linear Algebra",
      "Differential Calculus",
      "Integral Calculus",
      "Probability and Statistics",
      "Numerical Methods",
      "Graph Theory",
      "Boolean Algebra",
      "Mathematical Logic"
    ]
  },
  {
    category: "English Learning",
    language: "English",
    topics: [
      "English Grammar",
      "English Vocabulary",
      "Spoken English",
      "English Communication Skills",
      "Academic Writing",
      "Reading Comprehension",
      "Creative Writing",
      "Business English",
      "English Pronunciation",
      "Professional Communication"
    ]
  },
  {
    category: "Kannada Learning",
    language: "Kannada",
    topics: [
      "ಕನ್ನಡ ವರ್ಣಮಾಲೆ",
      "ಕನ್ನಡ ವ್ಯಾಕರಣ",
      "ಕನ್ನಡ ಪದ ಸಂಪತ್ತು",
      "ಕನ್ನಡ ಓದುವ ಕೌಶಲ್ಯ",
      "ಕನ್ನಡ ಬರವಣಿಗೆ",
      "ಕನ್ನಡ ಸಾಹಿತ್ಯ ಪರಿಚಯ",
      "ಕನ್ನಡ ಗದ್ಯ ಮತ್ತು ಪದ್ಯ",
      "ಕನ್ನಡ ಪ್ರಬಂಧ ರಚನೆ",
      "ಕನ್ನಡ ಭಾಷಾ ಅಭ್ಯಾಸ",
      "ಕನ್ನಡ ಸಂವಹನ ಕೌಶಲ್ಯ"
    ]
  },
  {
    category: "Hindi Learning",
    language: "Hindi",
    topics: [
      "हिंदी वर्णमाला",
      "हिंदी व्याकरण",
      "हिंदी शब्दावली",
      "हिंदी पठन कौशल",
      "हिंदी लेखन कौशल",
      "हिंदी साहित्य परिचय",
      "हिंदी गद्य और पद्य",
      "हिंदी निबंध लेखन",
      "हिंदी भाषा अभ्यास",
      "हिंदी संवाद कौशल"
    ]
  },
  {
    category: "Science and General Knowledge",
    language: "English",
    topics: [
      "Fundamentals of Physics",
      "Basic Chemistry",
      "Environmental Science",
      "Biology Fundamentals",
      "Space Science",
      "Scientific Discoveries",
      "Indian General Knowledge",
      "World Geography",
      "Modern Technology",
      "Everyday Science"
    ]
  }
];

const descriptions = {
  Beginner: "Learn fundamental concepts with simple explanations, examples and exercises.",
  Intermediate: "Strengthen your understanding through practical examples, activities and problem-solving.",
  Advanced: "Explore advanced concepts, practical applications and challenging projects."
};

const coverColors = [
  "#4f46e5", "#0891b2", "#db2777", "#d97706",
  "#059669", "#7c3aed", "#dc2626", "#2563eb",
  "#0f766e", "#9333ea"
];

const coverEmojis = [
  "💻", "🧩", "🖥️", "🌐", "🤖",
  "📐", "📘", "📗", "📕", "🔬"
];

export const bookCatalog = collections.flatMap((collection, categoryIndex) =>
  collection.topics.flatMap((topic, topicIndex) =>
    editions.map((edition, editionIndex) => {
      const id = categoryIndex * 30 + topicIndex * 3 + editionIndex + 1;

      return {
        id,
        title: `${topic} - ${edition.name}`,
        author: "BookNest Learning Team",
        category: collection.category,
        language: collection.language,
        level: edition.level,
        description: `${descriptions[edition.level]} Topic: ${topic}.`,
        coverColor: coverColors[categoryIndex],
        coverEmoji: coverEmojis[categoryIndex],
        publishedYear: 2026,
        available: true,
        totalCopies: 3,
        popularity: 300 - id,
        type: "Educational"
      };
    })
  )
);

export const bookCategories = collections.map(item => item.category);

export const bookLanguages = [
  "All Languages",
  "English",
  "Kannada",
  "Hindi"
];

export const bookLevels = [
  "All Levels",
  "Beginner",
  "Intermediate",
  "Advanced"
];

export const getBookById = (id) =>
  bookCatalog.find(book => book.id === Number(id));

export default bookCatalog;
