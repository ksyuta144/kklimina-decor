import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Router as WouterRouter, Switch, Route } from "wouter";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import ContactsPage from "@/pages/home";
import AboutPage from "@/pages/about-bio";
import PortfolioPage from "@/pages/portfolio";
import RequestPage from "@/pages/request";
import CalculatorPage from "@/pages/calculator";
import PrivacyPage from "@/pages/privacy";

const queryClient = new QueryClient();

function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background flex-col">
      <div className="flex flex-1">
        <Nav />
        <main className="flex-1 md:ml-48 pt-14 md:pt-0">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/privacy" component={PrivacyPage} />
            <Route path="/about">
              <PageLayout><AboutPage /></PageLayout>
            </Route>
            <Route path="/portfolio">
              <PageLayout><PortfolioPage /></PageLayout>
            </Route>
            <Route path="/request">
              <PageLayout><RequestPage /></PageLayout>
            </Route>
            <Route path="/calculator">
              <PageLayout><CalculatorPage /></PageLayout>
            </Route>
            <Route>
              <PageLayout><ContactsPage /></PageLayout>
            </Route>
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
