import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/clerk-react";
import App from "./App";
import "./index.css";
import { CLERK_PUBLISHABLE_KEY } from "./lib/auth";
import { installDomTranslationGuard } from "./lib/domTranslationGuard";

// Must run before React mounts — keeps browser page-translation from crashing
// React's DOM reconciliation.
installDomTranslationGuard();

createRoot(document.getElementById("root")!).render(
  <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
    <App />
  </ClerkProvider>,
);
