import { Skeleton } from "@mui/material";

import PageSection from "@components/pageSection";
import StatsGrid from "@components/statsGrid";

const HomeSkeleton = () => (
  <div aria-busy="true" aria-label="Carregando início">
    <PageSection>
      <Skeleton variant="text" width={160} height={32} sx={{ mb: 1 }} />
      <StatsGrid columns={4} featured="first">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} variant="rounded" height={88} />
        ))}
      </StatsGrid>
    </PageSection>
    <Skeleton variant="rounded" height={300} />
  </div>
);

export default HomeSkeleton;
