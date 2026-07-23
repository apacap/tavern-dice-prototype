import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { initializePlatform } from "./platform/platform";

async function startApplication(): Promise<void> {
  const rootElement = document.getElementById("root");

  if (!rootElement) {
    throw new Error("Unable to find the React root element.");
  }

  try {
    await initializePlatform();

    createRoot(rootElement).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  } catch (error) {
    console.error("Application startup failed:", error);

    rootElement.innerHTML = `
      <main style="
        padding: 24px;
        color: white;
        background: #1c1210;
        min-height: 100vh;
        font-family: sans-serif;
      ">
        <h1>Tavern Dice could not start</h1>
        <p>Check the developer console for details.</p>
      </main>
    `;
  }
}

void startApplication();