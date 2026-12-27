import { Skeleton, SkeletonCard, SkeletonText } from "../../index";

// ============================================
// PAGE
// ============================================

export const PageSkeleton = () => (
  <div className="flex flex-col gap-8">
    <div className="flex flex-col gap-4">
      <Skeleton variant="rounded" width="min(28rem, 70%)" height={44} />
      <SkeletonText lines={2} lastLineWidth="45%" />
    </div>

    <div className="glass flex flex-col gap-5 p-6">
      <Skeleton variant="rounded" width="30%" height={18} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>

    <div className="glass flex flex-col gap-5 p-6">
      <Skeleton variant="rounded" width="24%" height={18} />
      <div className="flex flex-wrap gap-3">
        <Skeleton variant="rounded" width={120} height={40} />
        <Skeleton variant="rounded" width={96} height={40} />
        <Skeleton variant="rounded" width={140} height={40} />
      </div>
      <SkeletonText lines={3} />
    </div>
  </div>
);

// ============================================
// HOME
// ============================================

export const HomeSkeleton = () => (
  <div className="mx-auto max-w-6xl px-4 pt-32 pb-24">
    <div className="mb-24 flex flex-col items-center gap-6 text-center">
      <Skeleton variant="rounded" width={180} height={16} />
      <Skeleton variant="rounded" width="min(32rem, 80%)" height={72} />
      <div className="w-full max-w-2xl">
        <SkeletonText lines={2} lastLineWidth="55%" />
      </div>
      <div className="flex gap-3">
        <Skeleton variant="rounded" width={150} height={44} />
        <Skeleton variant="rounded" width={170} height={44} />
      </div>
      <Skeleton variant="rounded" width="min(48rem, 100%)" height={96} />
    </div>

    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <SkeletonCard media={false} showAuthor={false} />
      <SkeletonCard media={false} showAuthor={false} />
      <SkeletonCard media={false} showAuthor={false} />
      <SkeletonCard media={false} showAuthor={false} />
    </div>
  </div>
);
