import { Typography } from "@mui/material";

import { Container, Label } from "./styles";

import type { StatCardProps } from "./types";

const toneColors = {
  default: "text.primary",
  success: "success.main",
  error: "error.main",
  warning: "warning.main",
  primary: "primary.main"
};

const StatCard = ({ label, value, hint, tone = "default", icon: Icon }: StatCardProps) => (
  <Container>
    <Label>
      {Icon && <Icon sx={{ fontSize: 16 }} aria-hidden />}
      {label}
    </Label>
    <Typography variant="h5" component="p" color={toneColors[tone]} noWrap>
      {value}
    </Typography>
    {hint && (
      <Typography variant="caption" color="text.secondary" noWrap display="block">
        {hint}
      </Typography>
    )}
  </Container>
);

export default StatCard;
