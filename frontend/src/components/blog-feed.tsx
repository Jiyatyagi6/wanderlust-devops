import axios from 'axios';
import { useEffect, useState } from 'react';
import CategoryPill from '@/components/category-pill';
import FeaturedPostCard from '@/components/featured-post-card';
import LatestPostCard from '@/components/latest-post-card';
import Notice from '@/components/notice';
import { FeaturedPostCardSkeleton } from '@/components/skeletons/featured-post-card-skeleton';
import { LatestPostCardSkeleton } from '@/components/skeletons/latest-post-card-skeleton';
import Post from '@/types/post-type';
import { apiUrl, errorMessage } from '@/utils/api';
import { categories } from '@/utils/category-colors';

const FEATURED = 'featured';

// Loads a list of posts. "retry" loads it again after an error.
function usePosts(path: string) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true; // false when the visitor has already chosen another topic
    setLoading(true);
    setError('');
    axios
      .get(apiUrl(path))
      .then((response) => current && setPosts(response.data))
      .catch((reason) => current && setError(errorMessage(reason)))
      .finally(() => current && setLoading(false));
    return () => {
      current = false;
    };
  }, [path, attempt]);

  return { posts, loading, error, retry: () => setAttempt(attempt + 1) };
}

export default function BlogFeed() {
  const [topic, setTopic] = useState(FEATURED);
  const main = usePosts(
    topic === FEATURED ? '/api/posts/featured' : `/api/posts/categories/${topic}`
  );
  const latest = usePosts('/api/posts/latest');

  return (
    <div>
      <div role="group" aria-label="Topics" className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            aria-label={category}
            aria-pressed={topic === category}
            type="button"
            onClick={() => setTopic(topic === category ? FEATURED : category)}
          >
            <CategoryPill
              category={category}
              selected={topic === category}
              className="px-4 py-2 text-sm"
            />
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div>
          <h3 className="mb-4 text-2xl font-semibold text-light-title dark:text-dark-title">
            {topic === FEATURED ? 'Featured Posts' : `Posts related to "${topic}"`}
          </h3>
          <div className="flex flex-col gap-5">
            {main.loading &&
              Array.from({ length: 5 }, (_, index) => <FeaturedPostCardSkeleton key={index} />)}
            {!main.loading && main.error && (
              <Notice
                title="These stories did not load"
                action={{ label: 'Try again', onClick: main.retry }}
              >
                {main.error}
              </Notice>
            )}
            {!main.loading && !main.error && main.posts.length === 0 && (
              <Notice title="No stories here yet">
                Nobody has written about this topic. Choose another topic, or write the first story.
              </Notice>
            )}
            {!main.loading &&
              !main.error &&
              main.posts.slice(0, 5).map((post) => <FeaturedPostCard key={post._id} post={post} />)}
          </div>
        </div>
        <aside>
          <h3 className="mb-4 text-2xl font-semibold text-light-title dark:text-dark-title">
            Latest Posts
          </h3>
          <div className="flex flex-col gap-4">
            {latest.loading &&
              Array.from({ length: 5 }, (_, index) => <LatestPostCardSkeleton key={index} />)}
            {!latest.loading && latest.posts.length === 0 && (
              <p className="text-light-description dark:text-dark-description">
                {latest.error || 'No stories yet.'}
              </p>
            )}
            {!latest.loading &&
              latest.posts.slice(0, 5).map((post) => <LatestPostCard key={post._id} post={post} />)}
          </div>
        </aside>
      </div>
    </div>
  );
}
