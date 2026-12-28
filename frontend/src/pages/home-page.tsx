import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import BlogFeed from '@/components/blog-feed';
import DestinationGuide from '@/components/destination-guide';
import Faq from '@/components/faq';
import Notice from '@/components/notice';
import PostCarousel from '@/components/post-carousel';
import ScrollStory from '@/components/scroll-story';
import SectionHeading from '@/components/section-heading';
import TravelTips from '@/components/travel-tips';
import Post from '@/types/post-type';
import { PostCardSkeleton } from '@/components/skeletons/post-card-skeleton';
import Header from '@/layouts/header-layout';
import { apiUrl, errorMessage } from '@/utils/api';
import usePageTitle from '@/utils/use-page-title';

// Menu links such as /#tips scroll to that section, also when they come from another page
function useScrollToSection() {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(
      () => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }),
      150
    );
    return () => clearTimeout(timer);
  }, [hash, key]);
}

function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  usePageTitle();
  useScrollToSection();

  const loadPosts = useCallback(() => {
    setLoading(true);
    setError('');
    axios
      .get(apiUrl('/api/posts'))
      .then((response) => setPosts(response.data))
      .catch((reason) => setError(errorMessage(reason)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(loadPosts, [loadPosts]);

  return (
    <main className="w-full">
      <Header />
      <DestinationGuide />
      <ScrollStory />
      <TravelTips />
      <section id="stories" className="page-width section">
        <SectionHeading label="Stories" title="Read what other travellers write">
          Choose a topic, or look through every story below.
        </SectionHeading>
        <BlogFeed />
        <h3 className="mt-12 text-2xl font-semibold text-light-title dark:text-dark-title">
          All Posts
        </h3>
        {loading && (
          <div className="flex flex-wrap">
            {Array.from({ length: 8 }, (_, index) => (
              <PostCardSkeleton key={index} />
            ))}
          </div>
        )}
        {!loading && error && (
          <div className="mt-6">
            <Notice
              title="The stories did not load"
              action={{ label: 'Try again', onClick: loadPosts }}
            >
              {error}
            </Notice>
          </div>
        )}
        {!loading && !error && posts.length === 0 && (
          <div className="mt-6">
            <Notice title="No stories yet">Be the first to write one.</Notice>
          </div>
        )}
        {posts.length > 0 && !loading && <PostCarousel posts={posts} />}
      </section>
      <Faq />
    </main>
  );
}

export default HomePage;
