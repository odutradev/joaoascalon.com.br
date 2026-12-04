import { Skeleton } from "@mui/material";

import PageSection from "@components/pageSection";
import StatsGrid from "@components/statsGrid";
import { BalanceCard } from "./styles";

const HomeSkeleton = () => (
  <div aria-busy="true" aria-label="Carregando início">
    <BalanceCard>
      <Skeleton variant="text" width={110} />
      <Skeleton variant="text" width={240} height={56} />
    </BalanceCard>
    <PageSection>
      <Skeleton variant="text" width={160} height={32} sx={{ mb: 1 }} />
      <StatsGrid featured="last">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} variant="rounded" height={88} />
        ))}
      </StatsGrid>
    </PageSection>
    <Skeleton variant="rounded" height={300} />
  </div>
);

export default HomeSkeleton;
