import { createRoot } from "react-dom/client";

import { App } from "./app.js";
import { registerProductionServiceWorker } from "./register-service-worker.js";
import "./styles.css";
import { WorldRuntimeProvider } from "./world/use-world.js";

async function start() {
  const root = createRoot(document.getElementById("root")!);
  if (import.meta.env.MODE === "pages") {
    try {
      const { createTabCity } = await import("./world/tab-city.js");
      const dependencies = await createTabCity();
      root.render(<WorldRuntimeProvider dependencies={dependencies}><App /></WorldRuntimeProvider>);
    } catch {
      root.render(<main className="city-start" role="alert">
        <h1>Meridian</h1>
        <p>The city couldn’t start. Try refreshing in a recent browser with JavaScript enabled.</p>
        <a href="https://github.com/CreeleyDigitalSystems/meridian-public">Run Meridian locally</a>
      </main>);
    }
    return;
  }
  await registerProductionServiceWorker(import.meta.env.PROD, navigator);
  root.render(<WorldRuntimeProvider><App /></WorldRuntimeProvider>);
}
await start();
