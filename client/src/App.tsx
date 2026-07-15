import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AccessGate from "@/components/AccessGate";
import AccessibilityWidget from "@/components/AccessibilityWidget";
import Home from "@/pages/Home";
import Questionnaire from "@/pages/Questionnaire";
import Profile from "@/pages/Profile";
import Results from "@/pages/Results";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/questionnaire" component={Questionnaire} />
      <Route path="/profile" component={Profile} />
      <Route path="/results" component={Results} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <AccessGate>
          <Router />
          <AccessibilityWidget />
        </AccessGate>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
