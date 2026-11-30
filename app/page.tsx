import { Estudio } from "@/components/sections/Estudio";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Servicios } from "@/components/sections/Servicios";
import { Trabajo } from "@/components/sections/Trabajo";
import { PageEffects } from "@/components/ui/PageEffects";

export default function HomePage() {
  return (
    <>
      <PageEffects />
      <Header />
      <main>
        <Hero />
        <Servicios />
        <Trabajo />
        <Estudio />
      </main>
      <Footer />
    </>
  );
}
