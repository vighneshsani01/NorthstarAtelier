import { memo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import LazyImage from '../ui/LazyImage';

interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  spotlight: string;
}

function CategoryCard({ title, description, image, spotlight }: CategoryCardProps): JSX.Element {
  return (
    <Link
      to={`/products?category=${encodeURIComponent(title)}`}
      className="group glass-panel overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-glow"
    >
      <div className="relative h-72 overflow-hidden rounded-[30px]">
        <LazyImage
          src={image}
          alt={title}
          className="h-full"
          imageClassName="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/5 to-transparent" />
        <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur">
          {title}
        </div>
      </div>
      <div className="flex items-start justify-between gap-4 px-5 py-5">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{spotlight}</p>
          <h3 className="mt-2 font-display text-2xl text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
        </div>
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-white transition group-hover:bg-accent dark:bg-white dark:text-slate-950">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
    </Link>
  );
}

export default memo(CategoryCard);
