import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Reveal from '@/components/reveal';
import Post from '@/types/post-type';
import formatPostTime from '@/utils/format-post-time';
import CategoryPill from '@/components/category-pill';
import { createSlug } from '@/utils/slug-generator';
import { TestProps } from '@/types/test-props';

export default function PostCard({ post, testId = 'postcard' }: { post: Post } & TestProps) {
  const navigate = useNavigate();
  const slug = createSlug(post.title);
  return (
    <Reveal className="group w-full md:w-1/2 lg:w-1/3 xl:w-1/4" testId={testId}>
      <motion.div
        className="glass glass-shine mb-4 cursor-pointer rounded-2xl transition-shadow duration-300 hover:shadow-2xl hover:shadow-orange-500/40 md:mr-8 md:mt-4"
        whileHover={{ y: -12, rotate: -1 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        onClick={() => navigate(`/details-page/${slug}/${post._id}`, { state: { post } })}
      >
        <div className="h-48 w-full overflow-hidden rounded-t-2xl">
          <img
            src={post.imageLink}
            alt={post.title}
            className="h-full w-full object-cover grayscale-[60%] transition duration-700 ease-out group-hover:scale-125 group-hover:grayscale-0"
          />
        </div>
        <div className="p-3">
          <div className="mb-1 text-xs text-light-info dark:text-dark-info">
            {post.authorName} • {formatPostTime(post.timeOfPost)}
          </div>
          <h2 className="mb-2 line-clamp-1 text-base font-semibold text-light-title dark:text-dark-title">
            {post.title}
          </h2>
          <p className="line-clamp-2 text-sm text-light-description dark:text-dark-description">
            {post.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.categories.map((category, index) => (
              <CategoryPill key={`${category}-${index}`} category={category} />
            ))}
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}
