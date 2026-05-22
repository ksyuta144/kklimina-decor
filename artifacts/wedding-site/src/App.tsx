import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Router as WouterRouter, Switch, Route } from "wouter";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import ContactsSection from "@/pages/home";
import PortfolioSection from "@/pages/about";
import CalculatorSection from "@/pages/calculator";
import PrivacyPage from "@/pages/privacy";

const queryClient = new QueryClient();

function MainLayout() {
  return (
    <div className="flex min-h-screen bg-background flex-col">
      <div className="flex flex-1">
        <Nav />
        <main className="flex-1 md:ml-48 pb-20 md:pb-0">
          <section id="contacts" className="min-h-screen">
            <ContactsSection />
          </section>
          <section id="portfolio" className="min-h-screen">
            <PortfolioSection />
          </section>
          <section id="calculator">
            <CalculatorSection />
          </section>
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
            <Route component={MainLayout} />
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
