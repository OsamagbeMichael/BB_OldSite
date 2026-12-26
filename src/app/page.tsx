import Chapter from "@/components/Chapter";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Newsletter from "@/components/Newsletter";
import Process from "@/components/Process";
import Quote from "@/components/Quote";
import SectorIndex from "@/components/SectorIndex";
import Studio from "@/components/Studio";
import { chapters } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {chapters.map((c) => (
          <Chapter key={c.n} c={c} total={chapters.length} />
        ))}
        <Studio />
        <SectorIndex />
        <Quote />
        <Process />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
