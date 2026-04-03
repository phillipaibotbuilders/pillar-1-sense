import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import NotFound from "@/pages/not-found";

import SenseEntry from "./pages/sense-entry";
import SenseMain from "./pages/sense-main";
import SenseBridge from "./pages/sense-bridge";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function HomeRedirect() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (localStorage.getItem("sense_entry_done")) {
      setLocation("/sense-main");
    } else {
      setLocation("/sense-entry");
    }
  }, [setLocation]);

  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center bg-background">
      <div className="animate-pulse text-muted-foreground font-light tracking-widest">
        ...
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomeRedirect} />
      <Route path="/sense-entry" component={SenseEntry} />
      <Route path="/sense-main" component={SenseMain} />
      <Route path="/sense-bridge" component={SenseBridge} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
