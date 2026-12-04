import { Skeleton } from "@mui/material";

import StatsGrid from "@components/statsGrid";

const CashManagementSkeleton = () => (
  <div aria-busy="true" aria-label="Carregando caixa">
    <Skeleton variant="text" width={140} height={48} sx={{ mb: 3 }} />
    <Skeleton variant="rounded" width={260} height={48} sx={{ mb: 1.5 }} />
    <StatsGrid columns={5} featured="first" gutterBottom>
      {Array.from({ length: 5 }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={88} />
      ))}
    </StatsGrid>
    <Skeleton variant="rounded" height={360} />
  </div>
);

export default CashManagementSkeleton;
