import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Reveal from '@/components/reveal';
import Post from '@/types/post-type';
import formatPostTime from '@/utils/format-post-time';
import CategoryPill from '@/components/category-pill';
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
        className="glass glass-shine group flex h-auto cursor-pointer flex-col gap-2 rounded-2xl transition-shadow duration-300 hover:shadow-2xl hover:shadow-orange-500/40 sm:h-48 sm:flex-row"
        whileHover={{ scale: 1.02, x: 8 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        onClick={() => navigate(`/details-page/${slug}/${post._id}`, { state: { post } })}
      >
        <div className="w-full overflow-hidden rounded-2xl sm:w-1/3">
          <img
            src={post.imageLink}
            alt={post.title}
            className="h-48 w-full object-cover grayscale-[60%] transition duration-700 ease-out group-hover:scale-125 group-hover:grayscale-0 sm:h-full"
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
            {post.authorName} • {formatPostTime(post.timeOfPost)}
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}
