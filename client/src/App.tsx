import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { useAuth } from "@/hooks/useAuth";

import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import Biography from "@/pages/biography";
import Collection from "@/pages/collection";
import Gallery from "@/pages/gallery";
import Community from "@/pages/community";
import Profile from "@/pages/profile";
import AdminDashboard from "@/pages/admin";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/biografia" component={Biography} />
          <Route path="/galeria" component={Gallery} />
        </>
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/biografia" component={Biography} />
          <Route path="/coleccion" component={Collection} />
          <Route path="/galeria" component={Gallery} />
          <Route path="/comunidad" component={Community} />
          <Route path="/perfil" component={Profile} />
          <Route path="/admin" component={AdminDashboard} />
        </>
      )}
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
