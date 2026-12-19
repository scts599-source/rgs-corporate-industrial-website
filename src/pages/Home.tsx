import HeroVideoPlaylist from "../components/HeroVideoPlaylist";
import LegacySection from "../components/LegacySection";
import ClientMarquee from "../components/ClientMarquee";

export default function Home() {
  return (
    <>
      {/* 1 · Hero */}
      <HeroVideoPlaylist />
      {/* 2 · RGS Legacy + client logo roll */}
      <LegacySection />
      <ClientMarquee />
    </>
  );
}
