import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Reveal from '@/components/reveal';
import Post from '@/types/post-type';
import formatPostTime from '@/utils/format-post-time';
import CategoryPill from '@/components/category-pill';
import { readingMinutes } from '@/utils/post-text';
import { createSlug } from '@/utils/slug-generator';
import { TestProps } from '@/types/test-props';

export default function FeaturedPostCard({
  post,
  testId = 'featuredPostCard',
}: { post: Post } & TestProps) {
  const navigate = useNavigate();
  const slug = createSlug(post.title);
  return (
    <Reveal from="left" testId={testId}>
      <motion.div
        className="glass glass-shine group flex h-auto cursor-pointer flex-col gap-2 rounded-2xl transition-shadow duration-300 hover:shadow-2xl hover:shadow-coral-500/40 sm:h-48 sm:flex-row"
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        role="link"
        tabIndex={0}
        onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.click()}
        onClick={() => navigate(`/details-page/${slug}/${post._id}`, { state: { post } })}
      >
        <div className="w-full overflow-hidden rounded-2xl sm:w-1/3">
          <img
            src={post.imageLink}
            alt={post.title}
            className="h-48 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-full"
          />
        </div>
        <div className="flex h-full w-full flex-col gap-2 p-3 sm:w-2/3">
          <div className="line-clamp-1 text-base font-semibold text-light-title dark:text-dark-title">
            {post.title}
          </div>
          <div className="flex flex-wrap gap-2">
            {post.categories.map((category, index) => (
              <CategoryPill key={`${category}-${index}`} category={category} />
            ))}
          </div>
          <div className="line-clamp-2 sm:line-clamp-3">
            <p className="overflow-ellipsis text-light-description dark:text-dark-description">
              {post.description}
            </p>
          </div>
          <div className="flex flex-1 items-end text-xs text-light-info dark:text-dark-info">
            {post.authorName} • {formatPostTime(post.timeOfPost)} •{' '}
            {readingMinutes(post.description)} min read
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}
