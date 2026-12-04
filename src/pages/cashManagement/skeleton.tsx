import { Skeleton } from "@mui/material";

import StatsGrid from "@components/statsGrid";

const CashManagementSkeleton = () => (
  <div aria-busy="true" aria-label="Carregando caixa">
    <Skeleton variant="text" width={140} height={48} />
    <Skeleton variant="text" width={200} sx={{ mb: 3 }} />
    <Skeleton variant="rounded" width={260} height={48} sx={{ mb: 1.5 }} />
    <StatsGrid columns={4} gutterBottom>
      {Array.from({ length: 4 }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={88} />
      ))}
    </StatsGrid>
    <Skeleton variant="rounded" height={360} />
  </div>
);

export default CashManagementSkeleton;
