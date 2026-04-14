export interface Question {
  text: string;
  years: string[];
  frequency: number;
  topic: string;
  importance: 'High' | 'Medium' | 'Low';
  marks?: string;
}

export interface TopicAnalysis {
  name: string;
  count: number;
  questions: Question[];
}

export const EXAM_DATA: Question[] = [
  // Topic: Introduction to ICT/IT
  {
    text: "Define the term 'Information' and write the contribution of Information Technology in modern society.",
    years: ["2022", "2021 Retake"],
    frequency: 2,
    topic: "Introduction to ICT/IT",
    importance: "High",
    marks: "2+3"
  },
  {
    text: "What is ICT and how does it differ from IT?",
    years: ["Image 1"],
    frequency: 1,
    topic: "Introduction to ICT/IT",
    importance: "Medium",
    marks: "3"
  },
  {
    text: "Define the term 'data' and differentiate it from 'information'.",
    years: ["Image 1"],
    frequency: 1,
    topic: "Introduction to ICT/IT",
    importance: "Medium",
    marks: "4"
  },
  {
    text: "Evaluate the differences between information technology and computer science.",
    years: ["Image 1", "2022 Final"],
    frequency: 2,
    topic: "Introduction to ICT/IT",
    importance: "High",
    marks: "3"
  },
  {
    text: "Discuss the influences of information and communication technology in national development.",
    years: ["2022", "2021 Retake"],
    frequency: 2,
    topic: "Introduction to ICT/IT",
    importance: "High",
    marks: "3"
  },
  {
    text: "Explain the idea - 'The influences of information technology in education sector is unlimited'.",
    years: ["2022", "2021 Retake"],
    frequency: 2,
    topic: "Introduction to ICT/IT",
    importance: "High",
    marks: "3"
  },

  // Topic: Computer Fundamentals
  {
    text: "What is a computer? Name the five basic components of a computer system.",
    years: ["Image 1"],
    frequency: 1,
    topic: "Computer Fundamentals",
    importance: "Medium",
    marks: "4"
  },
  {
    text: "What are the differences between system software and application software?",
    years: ["Image 1", "2022"],
    frequency: 2,
    topic: "Computer Fundamentals",
    importance: "High",
    marks: "3/5"
  },
  {
    text: "Explain different generation of computers with example.",
    years: ["Image 1"],
    frequency: 1,
    topic: "Computer Fundamentals",
    importance: "Medium",
    marks: "4"
  },
  {
    text: "Describe different types of computer memory.",
    years: ["Image 1"],
    frequency: 1,
    topic: "Computer Fundamentals",
    importance: "Medium",
    marks: "4"
  },
  {
    text: "Briefly describe the basic logical structure of computers for converting raw input data into information useful to users.",
    years: ["2022"],
    frequency: 1,
    topic: "Computer Fundamentals",
    importance: "Medium",
    marks: "6"
  },
  {
    text: "Explain the key characteristics of a computer.",
    years: ["2022"],
    frequency: 1,
    topic: "Computer Fundamentals",
    importance: "Medium",
    marks: "5"
  },
  {
    text: "Converts X bit of data into KB, MB, and TB respectively.",
    years: ["2022"],
    frequency: 1,
    topic: "Computer Fundamentals",
    importance: "Low",
    marks: "4"
  },
  {
    text: "Evaluate the difference between human brain and a super computer.",
    years: ["2022 Final"],
    frequency: 1,
    topic: "Computer Fundamentals",
    importance: "Low",
    marks: "4"
  },

  // Topic: Communication Systems
  {
    text: "What is a communication system? Explain the basic components of a communication system with a neat diagram.",
    years: ["Image 1", "2022", "2022 Final"],
    frequency: 3,
    topic: "Communication Systems",
    importance: "High",
    marks: "1+5 / 5 / 6"
  },
  {
    text: "Define bandwidth of a signal. On which factors of bandwidth data communication depends?",
    years: ["2022", "2022 Final"],
    frequency: 2,
    topic: "Communication Systems",
    importance: "High",
    marks: "4"
  },
  {
    text: "What are the series of process involved in the communication process?",
    years: ["2022"],
    frequency: 1,
    topic: "Communication Systems",
    importance: "Medium",
    marks: "4"
  },

  // Topic: Networking
  {
    text: "Describe briefly different types of computer networks.",
    years: ["2022 Final", "2021 Retake"],
    frequency: 2,
    topic: "Networking",
    importance: "High",
    marks: "6"
  },
  {
    text: "Write the advantages and disadvantages of WAN.",
    years: ["2022", "2022 Final", "2021 Retake"],
    frequency: 3,
    topic: "Networking",
    importance: "High",
    marks: "3/4"
  },
  {
    text: "Why is the computer network so important?",
    years: ["2022 Final", "2021 Retake"],
    frequency: 2,
    topic: "Networking",
    importance: "High",
    marks: "2"
  },

  // Topic: IoT (Internet of Things)
  {
    text: "What do you mean by Internet of Things (IoT)? Write down the benefits of IoT.",
    years: ["2022", "2021 Retake"],
    frequency: 2,
    topic: "IoT",
    importance: "High",
    marks: "4"
  },
  {
    text: "Describe the mechanism of three layers architecture of IoT.",
    years: ["2022", "2022 Final", "2021 Retake"],
    frequency: 3,
    topic: "IoT",
    importance: "High",
    marks: "6/5"
  },
  {
    text: "Mention the challenges of IoT.",
    years: ["2022", "2022 Final", "2021 Retake"],
    frequency: 3,
    topic: "IoT",
    importance: "High",
    marks: "3/4"
  },
  {
    text: "Distinguish between active sensors and passive sensors.",
    years: ["2022", "2022 Final", "2021 Retake"],
    frequency: 3,
    topic: "IoT",
    importance: "High",
    marks: "3/4"
  },
  {
    text: "How does the IoT affect our everyday lives?",
    years: ["2022 Final", "2021 Retake"],
    frequency: 2,
    topic: "IoT",
    importance: "High",
    marks: "3/4"
  },
  {
    text: "Write down the elements needed to deliver the functionality of IoT.",
    years: ["2022", "2021 Retake"],
    frequency: 2,
    topic: "IoT",
    importance: "High",
    marks: "4"
  },

  // Topic: IT Applications & E-Systems
  {
    text: "Describe the Role of ICT in Establishing E-Government System.",
    years: ["Image 1", "2022", "2022 Final", "2021 Retake"],
    frequency: 4,
    topic: "E-Systems",
    importance: "High",
    marks: "4/5"
  },
  {
    text: "What is E-commerce? Write down the advantages of E-commerce.",
    years: ["Image 1", "2022", "2021 Retake"],
    frequency: 3,
    topic: "E-Systems",
    importance: "High",
    marks: "2/4"
  },
  {
    text: "Discuss the importance of E-agriculture.",
    years: ["Image 1", "2022", "2021 Retake"],
    frequency: 3,
    topic: "E-Systems",
    importance: "High",
    marks: "3"
  },
  {
    text: "What is video conferencing? How video conferencing works?",
    years: ["2022", "2022 Final", "2021 Retake"],
    frequency: 3,
    topic: "E-Systems",
    importance: "High",
    marks: "4"
  },
  {
    text: "What is office automation system? Write down the benefits of an office automation system.",
    years: ["2022", "2022 Final", "2021 Retake"],
    frequency: 3,
    topic: "E-Systems",
    importance: "High",
    marks: "5"
  },
  {
    text: "Identify and explain the role of information technology in different sectors.",
    years: ["Image 1", "2022 Final"],
    frequency: 2,
    topic: "E-Systems",
    importance: "High",
    marks: "5"
  },

  // Topic: Advanced Topics
  {
    text: "Explain the terms Bit to Qubit and Quantum Computer.",
    years: ["Image 1", "2022 Final"],
    frequency: 2,
    topic: "Advanced Topics",
    importance: "High",
    marks: "4/4.5"
  }
];

export const LATEX_CODE = `
\\documentclass[a4paper,12pt]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{titlesec}
\\usepackage{xcolor}
\\usepackage{tabularx}
\\usepackage{booktabs}
\\usepackage{enumitem}

\\definecolor{primary}{HTML}{1A365D}
\\definecolor{secondary}{HTML}{2D3748}
\\definecolor{accent}{HTML}{E53E3E}

\\titleformat{\\section}{\\color{primary}\\normalfont\\Large\\bfseries}{\\thesection}{1em}{}
\\titleformat{\\subsection}{\\color{secondary}\\normalfont\\large\\bfseries}{\\thesubsection}{1em}{}

\\title{\\textbf{ICT Course Analysis \\& Exam Suggestions (2021--2024)}}
\\author{Comprehensive Suggestion Guide}
\\date{\\today}

\\begin{document}

\\maketitle

\\section{Executive Summary}
This document provides a detailed analysis of the ICT-1109 course questions from the last four examination cycles. The analysis identifies key recurring topics, frequency of specific questions, and importance levels to aid in strategic exam preparation.

\\section{Frequency Analysis \\& Importance}
\\begin{tabularx}{\\textwidth}{l X c c}
\\toprule
\\textbf{Topic} & \\textbf{Most Frequent Question} & \\textbf{Freq.} & \\textbf{Importance} \\\\
\\midrule
E-Systems & E-Government System Role & 4 & \\textcolor{accent}{High} \\\\
IoT & 3-Layer Architecture & 3 & \\textcolor{accent}{High} \\\\
Networking & WAN Advantages/Disadvantages & 3 & \\textcolor{accent}{High} \\\\
Comm. Systems & Block Diagram \\& Components & 3 & \\textcolor{accent}{High} \\\\
IoT & Active vs Passive Sensors & 3 & \\textcolor{accent}{High} \\\\
\\bottomrule
\\end{tabularx}

\\section{Topic-Wise Breakdown}

\\subsection{1. Introduction to ICT/IT}
\\begin{itemize}
    \\item \\textbf{IT vs CS Differences:} Appeared in Image 1 and 2022 Final. (Freq: 2)
    \\item \\textbf{IT in Education/Society:} Recurring theme in 2021 Retake and 2022.
\\end{itemize}

\\subsection{2. Computer Fundamentals}
\\begin{itemize}
    \\item \\textbf{System vs App Software:} High frequency comparison question.
    \\item \\textbf{Characteristics \\& Generations:} Found in Image 1 and 2022.
\\end{itemize}

\\subsection{3. IoT (Internet of Things)}
IoT is the most heavily weighted section in recent years.
\\begin{itemize}
    \\item \\textbf{Architecture (3-Layers):} Must-study for every exam.
    \\item \\textbf{Challenges \\& Sensors:} Distinguishing Active/Passive sensors is a common 3-4 mark question.
\\end{itemize}

\\subsection{4. E-Systems \\& Applications}
\\begin{itemize}
    \\item \\textbf{E-Government:} Appeared in every single paper analyzed.
    \\item \\textbf{Video Conferencing:} High frequency in 2022 and 2021 Retake.
\\end{itemize}

\\section{Preparation Strategy}
\\begin{enumerate}
    \\item \\textbf{Priority 1:} Master E-Government, IoT Architecture, and Communication System Diagrams.
    \\item \\textbf{Priority 2:} Understand the differences (IT vs CS, System vs App Software, Active vs Passive Sensors).
    \\item \\textbf{Priority 3:} Review WAN and Networking types.
\\end{enumerate}

\\end{document}
`;
