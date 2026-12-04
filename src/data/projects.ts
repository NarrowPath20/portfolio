import meshAiImage from "../assets/projects/mesh-ai.jpg";
import recipeBrowserImage from "../assets/projects/recipe-browser.jpg";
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
    id: "recipe-browser",
    name: "Recipe Browser",
    description: [
      "Browse a collection of recipe cards with cuisine labels and short descriptions.",
    ],
    image: recipeBrowserImage,
    githubUrl: "https://github.com/NarrowPath20/ai-se_recipe-browser",
    liveUrl: "",
  },
];
