import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAppStore } from "@/lib/store";
import { useEffect } from "react";

import NotFound from "@/pages/not-found";
import Layout from "@/components/layout";
import LandingPage from "@/pages/landing-page";
import AuthPage from "@/pages/auth-page";
import OnboardingFlow from "@/pages/onboarding-flow";
import Dashboard from "@/pages/dashboard";
import ChatCounsellor from "@/pages/chat-counsellor";
import UniversityBrowser from "@/pages/university-browser";
import ApplicationGuide from "@/pages/application-guide";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, user } = useAppStore();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/auth");
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated || !user) return null;

  return <Component />;
}

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={LandingPage} />
        <Route path="/auth" component={AuthPage} />
        
        {/* Protected Routes */}
        <Route path="/onboarding">
          <ProtectedRoute component={OnboardingFlow} />
        </Route>
        <Route path="/dashboard">
          <ProtectedRoute component={Dashboard} />
        </Route>
        <Route path="/chat">
          <ProtectedRoute component={ChatCounsellor} />
        </Route>
        <Route path="/universities">
          <ProtectedRoute component={UniversityBrowser} />
        </Route>
        <Route path="/application">
          <ProtectedRoute component={ApplicationGuide} />
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
