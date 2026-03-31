interface LoadingSkeletonProps {
  className?: string;
}

function LoadingSkeleton({ className = '' }: LoadingSkeletonProps): JSX.Element {
  return <div className={`animate-pulse rounded-3xl bg-slate-200/70 dark:bg-white/10 ${className}`} />;
}

export default LoadingSkeleton;
