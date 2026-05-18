import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Router as WouterRouter } from "wouter";
import { Nav } from "@/components/layout/nav";
import ContactsSection from "@/pages/home";
import PortfolioSection from "@/pages/about";
import CalculatorSection from "@/pages/calculator";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <div className="flex min-h-screen bg-background">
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
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
