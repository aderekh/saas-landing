import { NavBar } from "@/components/sections/NavBar";
import { Hero } from "@/components/sections/Hero";
import { Dashboard } from "@/components/sections/Dashboard";
import { Problem } from "@/components/sections/Problem";
import { Bento } from "@/components/sections/Bento";
import { Policy } from "@/components/sections/Policy";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Security } from "@/components/sections/Security";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <main className="relative">
      <NavBar />
      <Hero />
      <Dashboard />
      <Problem />
      <Bento />
      <Policy />
      <HowItWorks />
      <Security />
      <FinalCTA />
      <Footer />
    </main>
  );
}
