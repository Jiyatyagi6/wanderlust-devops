import { useEffect } from 'react';

export default function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Wanderlust` : 'Wanderlust: travel guides and stories';
  }, [title]);
}
