import { Skeleton } from "@mui/material";

import { Container, MemberList } from "./styles";

const MembersSkeleton = () => (
  <Container aria-busy="true" aria-label="Carregando participantes">
    <Skeleton variant="text" width={80} height={36} />
    <Skeleton variant="text" width={220} height={48} />
    <Skeleton variant="rounded" height={40} sx={{ mt: 2 }} />
    <MemberList>
      {Array.from({ length: 6 }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={64} />
      ))}
    </MemberList>
  </Container>
);

export default MembersSkeleton;
