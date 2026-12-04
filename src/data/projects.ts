import flashCardsImage from "../assets/projects/flash-cards.jpg";
import hangmanImage from "../assets/projects/hangman.jpg";
import meshAiImage from "../assets/projects/mesh-ai.jpg";
import portfolioImage from "../assets/projects/portfolio.jpg";
import recipeBrowserImage from "../assets/projects/recipe-browser.jpg";
import sundayShowdownImage from "../assets/projects/sunday-showdown.jpg";
import workspaceHubImage from "../assets/projects/workspacehub.jpg";
import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "mesh-ai",
    name: "MeshAI",
    description: [
      "Upload PDF documents to a personal knowledge base and ask questions about them through chat.",
      "Retrieval-augmented generation uses relevant passages from the uploaded documents to ground the assistant’s answers.",
    ],
    image: meshAiImage,
    githubUrl: "https://github.com/NarrowPath20/ai-se_project_mesh-ai",
    liveUrl: "http://54.234.20.30",
  },
  {
    id: "workspacehub",
    name: "WorkspaceHub",
    description: [
      "Organize projects, assign tasks, and schedule bookings in a shared workspace.",
      "Task discussions keep comments with the relevant work, and booking conflict checks help prevent overlapping reservations.",
    ],
    image: workspaceHubImage,
    githubUrl: "https://github.com/NarrowPath20/ai-se_project_workspacehub",
    liveUrl: "https://ai-se-project-workspacehub-bk4p.vercel.app",
  },
  {
    id: "sunday-showdown",
    name: "Sunday Showdown",
    description: [
      "Host a team trivia game with category boards, timers, wagers, and a final challenge.",
      "Use a built-in board, fetch questions from The Trivia API, or import a custom question set.",
    ],
    image: sundayShowdownImage,
    githubUrl: "https://github.com/NarrowPath20/Sunday_Showdown",
    liveUrl: "https://narrowpath20.github.io/Sunday_Showdown/",
  },
  {
    id: "hangman",
    name: "Hangman",
    description: [
      "Play a browser-based phrase guessing game with preset and custom phrases, keyboard controls, and customizable themes.",
    ],
    image: hangmanImage,
    githubUrl: "https://github.com/NarrowPath20/Hangman",
    liveUrl: "https://narrowpath20.github.io/Hangman/",
  },
  {
    id: "flash-cards",
    name: "Flash Cards",
    description: [
      "Organize web development flashcards into color-coded decks and review each card one side at a time.",
      "The app saves decks through the TripleTen API and uses hash-based navigation.",
    ],
    image: flashCardsImage,
    githubUrl: "https://github.com/NarrowPath20/ai-se_project_flashcards",
    liveUrl: "https://narrowpath20.github.io/ai-se_project_flashcards/",
  },
  {
    id: "portfolio",
    name: "Developer Portfolio",
    description: [
      "A responsive React and TypeScript portfolio with project cards, grouped skills, a mobile menu, and contact links.",
    ],
    image: portfolioImage,
    githubUrl: "https://github.com/NarrowPath20/portfolio",
    liveUrl: "https://portfolio-git-sprint-12-narrow5.vercel.app",
  },
  {
    id: "recipe-browser",
    name: "Recipe Browser",
    description: [
      "Browse a collection of recipe cards with cuisine labels and short descriptions.",
    ],
    image: recipeBrowserImage,
    githubUrl: "https://github.com/NarrowPath20/ai-se_recipe-browser",
    liveUrl: "",
  },
  {
    id: "recipe-browser-router",
    name: "Recipe Browser with React Router",
    description: [
      "A TripleTen practice app for learning client-side routing with a recipe catalog.",
    ],
    image: "",
    githubUrl:
      "https://github.com/NarrowPath20/ai-se_recipe-browser_react-router",
    liveUrl: "",
  },
  {
    id: "articles-api",
    name: "Articles API",
    description: [
      "A TypeScript API that processes articles into text chunks and uses embeddings and vector search to answer queries.",
    ],
    image: "",
    githubUrl: "https://github.com/NarrowPath20/ai-se_articles-api",
    liveUrl: "",
  },
  {
    id: "bookshelf-api",
    name: "Bookshelf API",
    description: [
      "A TripleTen practice API for learning how to build a bookshelf backend with Express and MongoDB.",
    ],
    image: "",
    githubUrl: "https://github.com/NarrowPath20/ai-se_bookshelf-api",
    liveUrl: "",
  },
  {
    id: "notes-api",
    name: "Notes API",
    description: [
      "An Express and MongoDB practice API with routes for listing, creating, and deleting notes.",
    ],
    image: "",
    githubUrl: "https://github.com/NarrowPath20/ai-se_notes-api",
    liveUrl: "",
  },
  {
    id: "notes-api-security",
    name: "Notes API Security",
    description: [
      "A separate version of the notes API used to practice authentication and access control in Express.",
    ],
    image: "",
    githubUrl: "https://github.com/NarrowPath20/ai-se_notes-api_security",
    liveUrl: "",
  },
  {
    id: "image-gallery",
    name: "Image Gallery",
    description: ["An image gallery project organized as a Maven repository."],
    image: "",
    githubUrl: "https://github.com/NarrowPath20/ai-se_image-gallery",
    liveUrl: "",
  },
  {
    id: "git-blog",
    name: "The Git Blog",
    description: [
      "A static educational site introducing Git history and common version control terms.",
    ],
    image: "",
    githubUrl: "https://github.com/NarrowPath20/my-first-remote-repo",
    liveUrl: "",
  },
  {
    id: "aps-failure-prediction",
    name: "APS Failure Prediction",
    description: [
      "An ENMU machine learning capstone on predicting air pressure system failures using cost-sensitive classification.",
      "The repository includes the analysis notebook, report, and poster.",
    ],
    image: "",
    githubUrl:
      "https://github.com/NarrowPath20/CS-460-ML-Final-Project-Dustin-Bates",
    liveUrl: "",
  },
  {
    id: "hotel-management",
    name: "Hotel Management System",
    description: [
      "A university team project for managing hotel reservations and providing guests with information about their stays.",
    ],
    image: "",
    githubUrl:
      "https://github.com/NarrowPath20/CS_472_Software_Engineering_Spring2024",
    liveUrl: "",
  },
];
