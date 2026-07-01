import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ChatProvider } from "./contexts/ChatContext";
import { SceneProvider } from "./contexts/SceneContext";
import { ConversationProvider } from "./contexts/ConversationContext";
import { RoleProvider } from "./contexts/RoleContext";
import Onboarding from "./components/Onboarding";
import SubscribeDialog from "./components/SubscribeDialog";
import Home from "./pages/Home";
import Assets from "./pages/Assets";
import TeamAssets from "./pages/TeamAssets";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products" component={Assets} />
      <Route path="/team-assets" component={TeamAssets} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <SceneProvider>
            <RoleProvider>
              <ConversationProvider>
                <ChatProvider>
                  <Toaster position="top-center" />
                  <Router />
                  <Onboarding />
                  <SubscribeDialog />
                </ChatProvider>
              </ConversationProvider>
            </RoleProvider>
          </SceneProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
