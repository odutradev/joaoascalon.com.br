import { Skeleton } from "@mui/material";

const MembersSkeleton = () => (
  <div aria-busy="true" aria-label="Carregando pessoas">
    <Skeleton variant="text" width={160} height={48} />
    <Skeleton variant="text" width={280} sx={{ mb: 3 }} />
    <Skeleton variant="rounded" height={40} sx={{ mb: 1.5, maxWidth: 420 }} />
    <Skeleton variant="rounded" height={420} />
  </div>
);

export default MembersSkeleton;
