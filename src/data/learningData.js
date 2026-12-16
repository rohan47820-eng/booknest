export const subjects = [
  "Computer Science",
  "Programming",
  "Data Structures",
  "Database Management",
  "Computer Networks",
  "Mathematics",
  "Artificial Intelligence",
  "Operating Systems",
  "Kannada",
  "English Grammar"
];

export const initialVideos = [
  {
    id: 1,
    title: "Introduction to C Programming",
    subject: "Programming",
    description: "Learn the basics of C programming, variables and data types.",
    url: "https://www.youtube.com/watch?v=irqbmMNs2Bo",
    duration: "Beginner",
    level: "Beginner"
  },
  {
    id: 2,
    title: "Data Structures Introduction",
    subject: "Data Structures",
    description: "Understand arrays, stacks, queues and linked lists.",
    url: "https://www.youtube.com/results?search_query=data+structures+for+beginners",
    duration: "Learning series",
    level: "Beginner"
  },
  {
    id: 3,
    title: "Database Management System",
    subject: "Database Management",
    description: "Learn database concepts, SQL and relational databases.",
    url: "https://www.youtube.com/results?search_query=DBMS+for+beginners",
    duration: "Learning series",
    level: "Beginner"
  },
  {
    id: 4,
    title: "Operating System Fundamentals",
    subject: "Operating Systems",
    description: "Learn processes, memory management and scheduling.",
    url: "https://www.youtube.com/results?search_query=operating+system+tutorial",
    duration: "Learning series",
    level: "Beginner"
  },
  {
    id: 5,
    title: "Introduction to Artificial Intelligence",
    subject: "Artificial Intelligence",
    description: "Explore AI concepts and real-world applications.",
    url: "https://www.youtube.com/results?search_query=artificial+intelligence+for+beginners",
    duration: "Learning series",
    level: "Beginner"
  }

  ,
  {
    id: 6,
    title: "Kannada Varnamala - ಕನ್ನಡ ವರ್ಣಮಾಲೆ",
    subject: "Kannada",
    description: "Learn Kannada vowels, consonants and the Kannada alphabet.",
    url: "https://www.youtube.com/results?search_query=kannada+varnamala+for+beginners",
    duration: "Learning series",
    level: "Beginner"
  },
  {
    id: 7,
    title: "English Grammar for Beginners",
    subject: "English Grammar",
    description: "Learn tenses, articles, prepositions, nouns and basic English grammar.",
    url: "https://www.youtube.com/results?search_query=english+grammar+for+beginners",
    duration: "Learning series",
    level: "Beginner"
  }];

export const initialQuizzes = [
  {
    id: 1,
    title: "C Programming Basics",
    subject: "Programming",
    description: "Test your knowledge of basic C programming.",
    questions: [
      { question: "Which symbol is used to end a statement in C?", options: [":", ";", ".", ","], answer: 1 },
      { question: "Which function is the starting point of a C program?", options: ["start()", "run()", "main()", "printf()"], answer: 2 },
      { question: "Which header file is used for printf()?", options: ["string.h", "math.h", "stdio.h", "stdlib.h"], answer: 2 },
      { question: "Which function is used to display output in C?", options: ["scanf()", "printf()", "input()", "read()"], answer: 1 },
      { question: "Which function is commonly used to read input in C?", options: ["printf()", "display()", "scanf()", "show()"], answer: 2 },
      { question: "Which data type is used to store whole numbers?", options: ["float", "int", "char", "double"], answer: 1 },
      { question: "Which data type is used to store a single character?", options: ["int", "float", "char", "void"], answer: 2 },
      { question: "Which format specifier is used for an integer?", options: ["%c", "%f", "%d", "%s"], answer: 2 },
      { question: "Which format specifier is used for a character?", options: ["%d", "%c", "%f", "%lf"], answer: 1 },
      { question: "Which operator is used for assignment in C?", options: ["==", "=", "!=", ">="], answer: 1 },
      { question: "Which operator checks whether two values are equal?", options: ["=", "==", "+", "&&"], answer: 1 },
      { question: "Which keyword is used to make a decision in C?", options: ["if", "for", "break", "return"], answer: 0 },
      { question: "Which loop checks its condition before executing the body?", options: ["do-while", "while", "Both always execute first", "None"], answer: 1 },
      { question: "Which loop is commonly used when the number of repetitions is known?", options: ["if", "switch", "for", "break"], answer: 2 },
      { question: "What is the index of the first element in a C array?", options: ["1", "-1", "0", "2"], answer: 2 },
      { question: "Which keyword is used to return a value from a function?", options: ["break", "return", "continue", "goto"], answer: 1 },
      { question: "Which symbol begins a single-line comment in C?", options: ["//", "##", "<!--", "**"], answer: 0 },
      { question: "Which operator gives the remainder after division?", options: ["/", "*", "%", "+"], answer: 2 },
      { question: "Which keyword is used to define a constant variable qualifier?", options: ["fixed", "const", "staticvalue", "constant"], answer: 1 },
      { question: "What does the break statement do inside a loop?", options: ["Restarts the loop", "Exits the loop", "Skips the program", "Declares a variable"], answer: 1 }
    ]
  },
  {
    id: 2,
    title: "Data Structures Basics",
    subject: "Data Structures",
    description: "Test your understanding of stacks and queues.",
    questions: [
      { question: "Which principle does a stack follow?", options: ["FIFO", "LIFO", "Random", "None"], answer: 1 },
      { question: "Which principle does a queue follow?", options: ["LIFO", "FIFO", "FILO only", "None"], answer: 1 },
      { question: "Which operation inserts an element into a stack?", options: ["Pop", "Push", "Dequeue", "Delete"], answer: 1 },
      { question: "Which operation removes the top element from a stack?", options: ["Push", "Peek", "Pop", "Enqueue"], answer: 2 },
      { question: "Which operation adds an element to a queue?", options: ["Push", "Pop", "Enqueue", "Peek"], answer: 2 },
      { question: "Which operation removes an element from a queue?", options: ["Dequeue", "Enqueue", "Push", "Insert"], answer: 0 },
      { question: "Which end of a queue is used for insertion?", options: ["Front", "Rear", "Middle", "Top"], answer: 1 },
      { question: "Which end of a queue is used for deletion?", options: ["Rear", "Top", "Front", "Middle"], answer: 2 },
      { question: "What is an array?", options: ["A collection of same-type elements", "A single operator", "A programming language", "A type of loop"], answer: 0 },
      { question: "In a typical array, how are elements stored?", options: ["In random locations only", "In contiguous memory locations", "Only in a database", "Only in a stack"], answer: 1 },
      { question: "What is a node in a linked list commonly made of?", options: ["Data and a link", "Only an index", "Only a loop", "A function and a file"], answer: 0 },
      { question: "What does the last node of a singly linked list usually point to?", options: ["The first node", "NULL", "The middle node", "The array index"], answer: 1 },
      { question: "Which data structure is used in function calls and recursion?", options: ["Queue", "Stack", "Graph", "Array only"], answer: 1 },
      { question: "Which data structure is commonly used for printer job scheduling?", options: ["Stack", "Queue", "Tree", "Graph"], answer: 1 },
      { question: "What is stack overflow?", options: ["Removing from an empty stack", "Pushing onto a full stack", "Viewing the top element", "Creating a queue"], answer: 1 },
      { question: "What is stack underflow?", options: ["Pushing onto a full stack", "Removing from an empty stack", "Sorting a stack", "Adding a queue element"], answer: 1 },
      { question: "Which data structure represents hierarchical relationships?", options: ["Stack", "Queue", "Tree", "Array"], answer: 2 },
      { question: "What is the topmost node of a tree called?", options: ["Leaf", "Root", "Edge", "Child"], answer: 1 },
      { question: "Which data structure consists of vertices and edges?", options: ["Stack", "Graph", "Queue", "Array"], answer: 1 },
      { question: "Which search method requires sorted data to work correctly in its usual form?", options: ["Linear search", "Binary search", "Sequential scan", "Random search"], answer: 1 }
    ]
  },
  {
    id: 3,
    title: "Computer Fundamentals",
    subject: "Computer Science",
    description: "Check your basic computer science knowledge.",
    questions: [
      { question: "What is the brain of a computer?", options: ["RAM", "Monitor", "CPU", "Keyboard"], answer: 2 },
      { question: "Which is temporary memory?", options: ["ROM", "RAM", "Hard disk", "DVD"], answer: 1 },
      { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], answer: 0 },
      { question: "Which part of the CPU performs arithmetic and logical operations?", options: ["ALU", "Monitor", "Keyboard", "Hard disk"], answer: 0 },
      { question: "Which device is used to enter text into a computer?", options: ["Printer", "Monitor", "Keyboard", "Speaker"], answer: 2 },
      { question: "Which device displays visual output?", options: ["Mouse", "Monitor", "Scanner", "Microphone"], answer: 1 },
      { question: "Which of these is an operating system?", options: ["Windows", "MS Word", "Google Chrome", "HTML"], answer: 0 },
      { question: "What is the smallest unit of data in computing?", options: ["Byte", "Bit", "Kilobyte", "Megabyte"], answer: 1 },
      { question: "How many bits are there in one byte?", options: ["4", "8", "16", "32"], answer: 1 },
      { question: "Which number system does a computer use internally?", options: ["Decimal", "Roman", "Binary", "Octal only"], answer: 2 },
      { question: "Which of these is computer hardware?", options: ["Operating system", "Keyboard", "Web browser", "Application"], answer: 1 },
      { question: "Which of these is software?", options: ["Mouse", "Monitor", "Linux", "Printer"], answer: 2 },
      { question: "Which component connects major parts of a computer?", options: ["Motherboard", "Speaker", "Mouse pad", "Webcam"], answer: 0 },
      { question: "Which memory usually stores firmware and retains data without power?", options: ["RAM", "Cache", "ROM", "Register"], answer: 2 },
      { question: "Which device produces a paper copy of a document?", options: ["Scanner", "Printer", "Monitor", "Microphone"], answer: 1 },
      { question: "What is the full form of USB?", options: ["Universal Serial Bus", "United System Board", "Universal Storage Block", "User Service Bus"], answer: 0 },
      { question: "Which storage device commonly uses flash memory?", options: ["SSD", "DVD", "Floppy disk", "Magnetic tape"], answer: 0 },
      { question: "What is the main purpose of an operating system?", options: ["Only to browse websites", "Manage computer hardware and software resources", "Only to print documents", "Only to create images"], answer: 1 },
      { question: "Which of these is an output device?", options: ["Mouse", "Keyboard", "Scanner", "Speaker"], answer: 3 },
      { question: "What does LAN stand for?", options: ["Large Access Network", "Local Area Network", "Linked Application Node", "Long Area Number"], answer: 1 }
    ]
  }

  ,
  {
    id: 4,
    title: "ಕನ್ನಡ ರಸಪ್ರಶ್ನೆ – ಸಾಮಾನ್ಯ ಜ್ಞಾನ",
    subject: "Kannada",
    description: "ಕನ್ನಡದ 20 ಸಾಮಾನ್ಯ ಜ್ಞಾನ ಪ್ರಶ್ನೆಗಳ ಮೂಲಕ ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ.",
    questions: [
      { question: "ಕನ್ನಡ ವರ್ಣಮಾಲೆಯಲ್ಲಿ ಸ್ವರಗಳು ಯಾವುವು?", options: ["ಅ, ಆ, ಇ, ಈ...", "ಕ, ಖ, ಗ, ಘ...", "ಯ, ರ, ಲ, ವ...", "ಶ, ಷ, ಸ, ಹ..."], answer: 0 },
      { question: "ಕನ್ನಡದ ಮೊದಲ ಸ್ವರ ಯಾವುದು?", options: ["ಆ", "ಅ", "ಇ", "ಉ"], answer: 1 },
      { question: "ಕನ್ನಡದ ಎರಡನೇ ಸ್ವರ ಯಾವುದು?", options: ["ಇ", "ಈ", "ಆ", "ಉ"], answer: 2 },
      { question: "ಸ್ವರಗಳ ನಂತರ ಬರುವ ಅಕ್ಷರಗಳ ಗುಂಪನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", options: ["ಸ್ವರಗಳು", "ಯೋಗವಾಹಗಳು", "ವ್ಯಂಜನಗಳು", "ಒತ್ತಕ್ಷರಗಳು"], answer: 2 },
      { question: "ಕ ವರ್ಗದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?", options: ["ಖ", "ಕ", "ಗ", "ಘ"], answer: 1 },
      { question: "ಕ ವರ್ಗದ ಅಕ್ಷರಗಳ ಸರಿಯಾದ ಕ್ರಮ ಯಾವುದು?", options: ["ಕ, ಖ, ಗ, ಘ, ಙ", "ಚ, ಛ, ಜ, ಝ, ಞ", "ಟ, ಠ, ಡ, ಢ, ಣ", "ತ, ಥ, ದ, ಧ, ನ"], answer: 0 },
      { question: "ಚ ವರ್ಗದ ಕೊನೆಯ ಅಕ್ಷರ ಯಾವುದು?", options: ["ಜ", "ಛ", "ಞ", "ಚ"], answer: 2 },
      { question: "ಟ ವರ್ಗದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?", options: ["ತ", "ಟ", "ಡ", "ಣ"], answer: 1 },
      { question: "ತ ವರ್ಗದ ಮೂರನೇ ಅಕ್ಷರ ಯಾವುದು?", options: ["ಥ", "ದ", "ಧ", "ನ"], answer: 1 },
      { question: "ಪ ವರ್ಗದ ಕೊನೆಯ ಅಕ್ಷರ ಯಾವುದು?", options: ["ಬ", "ಭ", "ಮ", "ಫ"], answer: 2 },
      { question: "ಕನ್ನಡದ ಯೋಗವಾಹಗಳು ಯಾವುವು?", options: ["ಅ ಮತ್ತು ಆ", "ಅಂ ಮತ್ತು ಅಃ", "ಕ ಮತ್ತು ಖ", "ಯ ಮತ್ತು ರ"], answer: 1 },
      { question: "ಅನುಸ್ವಾರದ ಚಿಹ್ನೆ ಯಾವುದು?", options: ["ಃ", "ಂ", "ಾ", "ಿ"], answer: 1 },
      { question: "ವಿಸರ್ಗದ ಚಿಹ್ನೆ ಯಾವುದು?", options: ["ಂ", "ೀ", "ಃ", "ು"], answer: 2 },
      { question: "ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಹ್ರಸ್ವ ಸ್ವರ ಯಾವುದು?", options: ["ಆ", "ಈ", "ಅ", "ಊ"], answer: 2 },
      { question: "ಕೆಳಗಿನವುಗಳಲ್ಲಿ ದೀರ್ಘ ಸ್ವರ ಯಾವುದು?", options: ["ಇ", "ಉ", "ಋ", "ಆ"], answer: 3 },
      { question: "ಅಂತಸ್ಥ ವ್ಯಂಜನಗಳಲ್ಲಿ ಒಂದು ಯಾವುದು?", options: ["ಯ", "ಕ", "ಚ", "ಟ"], answer: 0 },
      { question: "ಊಷ್ಮ ವ್ಯಂಜನಗಳಲ್ಲಿ ಒಂದು ಯಾವುದು?", options: ["ಗ", "ಸ", "ದ", "ಬ"], answer: 1 },
      { question: "'ಕ' ಅಕ್ಷರಕ್ಕೆ 'ಉ' ಸ್ವರ ಸೇರಿಸಿದ ರೂಪ ಯಾವುದು?", options: ["ಕಾ", "ಕಿ", "ಕು", "ಕೆ"], answer: 2 },
      { question: "ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಮೂರ್ಧನ್ಯ ವ್ಯಂಜನ ಯಾವುದು?", options: ["ತ", "ಪ", "ಟ", "ಕ"], answer: 2 },
      { question: "ಕನ್ನಡ ವರ್ಣಮಾಲೆಯ ಅಧ್ಯಯನವು ಯಾವುದನ್ನು ತಿಳಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", options: ["ಅಕ್ಷರಗಳ ಸ್ವರೂಪ ಮತ್ತು ಕ್ರಮ", "ಕೇವಲ ಗಣಿತದ ಲೆಕ್ಕ", "ಕೇವಲ ಚಿತ್ರಕಲೆ", "ಕೇವಲ ಸಂಗೀತ"], answer: 0 }
    ]
  }

  ,
  {
    id: 5,
    title: "English Grammar",
    subject: "English Grammar",
    description: "Test your knowledge of tenses, articles, prepositions, nouns, pronouns, verbs and sentence correction.",
    questions: [
      { question: "She ___ to college every day.", options: ["go", "goes", "going", "gone"], answer: 1 },
      { question: "They ___ playing football now.", options: ["is", "am", "are", "was"], answer: 2 },
      { question: "I ___ my homework yesterday.", options: ["completed", "complete", "completing", "completes"], answer: 0 },
      { question: "We ___ visit Bengaluru tomorrow.", options: ["did", "are", "have", "will"], answer: 3 },
      { question: "He is ___ honest man.", options: ["a", "an", "the", "no article"], answer: 1 },
      { question: "The book is on ___ table.", options: ["a", "an", "the", "no article"], answer: 2 },
      { question: "She is good ___ mathematics.", options: ["at", "in", "on", "for"], answer: 0 },
      { question: "The train arrived ___ time.", options: ["at", "on", "in", "by"], answer: 1 },
      { question: "What is the plural form of 'child'?", options: ["childs", "childes", "children", "childrens"], answer: 2 },
      { question: "Which of these is an abstract noun?", options: ["Table", "Honesty", "Garden", "Pencil"], answer: 1 },
      { question: "Which pronoun can replace 'Riya and Meena'?", options: ["He", "She", "It", "They"], answer: 3 },
      { question: "Choose the reflexive pronoun: 'She made the cake herself.'", options: ["She", "Made", "Herself", "Cake"], answer: 2 },
      { question: "Identify the verb in: 'Birds fly in the sky.'", options: ["Birds", "Fly", "Sky", "The"], answer: 1 },
      { question: "Identify the adjective in: 'It is a beautiful garden.'", options: ["It", "Is", "Beautiful", "Garden"], answer: 2 },
      { question: "Which word is an adverb in: 'He runs quickly.'?", options: ["He", "Runs", "Quickly", "None"], answer: 2 },
      { question: "Choose the grammatically correct sentence.", options: ["He don't like coffee.", "He doesn't likes coffee.", "He doesn't like coffee.", "He not like coffee."], answer: 2 },
      { question: "Which punctuation mark completes this question: 'Where are you going___'?", options: [".", ",", "!", "?"], answer: 3 },
      { question: "Choose the correct verb: 'Neither of the boys ___ present.'", options: ["are", "is", "were", "have"], answer: 1 },
      { question: "What is the comparative form of 'good'?", options: ["Gooder", "Best", "Better", "More good"], answer: 2 },
      { question: "Which sentence is in the passive voice?", options: ["Ravi wrote a letter.", "Ravi is writing a letter.", "Ravi writes letters.", "The letter was written by Ravi."], answer: 3 }
    ]
  }];

