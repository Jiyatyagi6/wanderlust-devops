import { ReactNode } from 'react';
import SiteMenu from '@/components/site-menu';
import usePageTitle from '@/utils/use-page-title';

interface PageLayoutProps {
  title: string;
  intro?: string;
  narrow?: boolean;
  children: ReactNode;
}

// Every page except the home page and the post page: menu, title, one sentence, content
export default function PageLayout({ title, intro, narrow = false, children }: PageLayoutProps) {
  usePageTitle(title);
  return (
    <main className="flex-grow pb-20">
      <SiteMenu />
      <div className="bg-night-950 pb-14 pt-36 text-night-50 md:pt-44">
        <div className={`page-width ${narrow ? '!max-w-3xl' : ''}`}>
          <h1 className="font-display text-4xl md:text-5xl">{title}</h1>
          {intro && <p className="mt-3 max-w-2xl text-night-200 md:text-lg">{intro}</p>}
        </div>
      </div>
      <div className={`page-width pt-10 ${narrow ? '!max-w-3xl' : ''}`}>{children}</div>
    </main>
  );
}
