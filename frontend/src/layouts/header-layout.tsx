import Hero from '@/components/hero';
import SiteMenu from '@/components/site-menu';

export default function Header() {
  return (
    <div className="relative h-[1130px] overflow-hidden bg-night-950 text-night-50 sm:h-[1040px] lg:h-screen lg:max-h-[860px] lg:min-h-[760px]">
      <SiteMenu />
      <Hero />
    </div>
  );
}
