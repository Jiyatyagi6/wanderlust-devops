import axios from 'axios';
import { useEffect, useState } from 'react';
import BlogFeed from '@/components/blog-feed';
import PostCarousel from '@/components/post-carousel';
import Post from '@/types/post-type';
import { PostCardSkeleton } from '@/components/skeletons/post-card-skeleton';
import Header from '@/layouts/header-layout';
import ScrollStory from '@/components/scroll-story';
import MovingWords from '@/components/moving-words';

function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    axios
      .get(import.meta.env.VITE_API_PATH + '/api/posts')
      .then((response) => {
        setPosts(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div className="w-full cursor-default">
      <Header />
      <ScrollStory />
      <MovingWords />
      <div id="stories" className="mx-4 scroll-mt-4 md:mx-8 lg:mx-16">
        <BlogFeed />
        <h1 className="cursor-text pb-4 text-xl font-semibold dark:text-dark-primary sm:pb-0">
          All Posts
        </h1>
        {posts.length === 0 ? (
          <div className="flex flex-wrap">
            {Array(8)
              .fill(0)
              .map((_, index) => (
                <PostCardSkeleton key={index} />
              ))}
          </div>
        ) : (
          <PostCarousel posts={posts} />
        )}
      </div>
    </div>
  );
}

export default HomePage;
