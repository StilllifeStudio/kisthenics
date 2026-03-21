import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Manifesto from "@/components/sections/Manifesto";
import Moves from "@/components/sections/Moves";
import Videos from "@/components/sections/Videos";
import Stats from "@/components/sections/Stats";
import Timeline from "@/components/sections/Timeline";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const Divider = () => <div className="w-full h-[2px] bg-[#D8D0C4]" />;

  return (
    <main className="relative min-h-screen">
      <section id="hero" data-theme="dark"><Hero /></section>
      <section id="about" data-theme="light"><About /></section>
      <Divider />
      <section id="philosophy" data-theme="dark"><Manifesto /></section>
      <Divider />
      <section id="moves" data-theme="dark"><Moves /></section>
      <Divider />
      <section id="videos" data-theme="light"><Videos /></section>
      <Divider />
      <section id="stats" data-theme="light"><Stats /></section>
      <Divider />
      <section id="journey" data-theme="dark"><Timeline /></section>
      <section id="footer" data-theme="dark"><Footer /></section>
    </main>
  );
}
