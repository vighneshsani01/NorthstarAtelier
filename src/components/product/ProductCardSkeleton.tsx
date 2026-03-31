import LoadingSkeleton from '../ui/LoadingSkeleton';

function ProductCardSkeleton(): JSX.Element {
  return (
    <div className="glass-panel p-3">
      <LoadingSkeleton className="h-72 w-full rounded-[28px]" />
      <div className="space-y-3 px-2 pb-2 pt-5">
        <LoadingSkeleton className="h-3 w-20" />
        <LoadingSkeleton className="h-4 w-28" />
        <LoadingSkeleton className="h-7 w-3/4" />
        <LoadingSkeleton className="h-3 w-full" />
        <LoadingSkeleton className="h-3 w-5/6" />
        <div className="flex gap-2">
          <LoadingSkeleton className="h-7 w-24 rounded-full" />
          <LoadingSkeleton className="h-7 w-24 rounded-full" />
        </div>
        <div className="flex items-center justify-between pt-4">
          <div className="space-y-2">
            <LoadingSkeleton className="h-6 w-20" />
            <LoadingSkeleton className="h-3 w-14" />
          </div>
          <LoadingSkeleton className="h-11 w-24 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default ProductCardSkeleton;
