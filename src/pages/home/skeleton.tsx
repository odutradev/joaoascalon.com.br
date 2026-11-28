import { Skeleton } from "@mui/material";

import { BalanceCard, Section, StatsGrid } from "./styles";

const HomeSkeleton = () => (
  <div aria-busy="true" aria-label="Carregando início">
    <BalanceCard>
      <Skeleton variant="text" width={110} />
      <Skeleton variant="text" width={240} height={56} />
    </BalanceCard>
    <Section>
      <Skeleton variant="text" width={160} height={32} sx={{ mb: 1 }} />
      <StatsGrid>
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} variant="rounded" height={88} />
        ))}
      </StatsGrid>
    </Section>
    <Skeleton variant="rounded" height={300} />
  </div>
);

export default HomeSkeleton;
