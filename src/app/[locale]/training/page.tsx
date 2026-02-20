import { Container, Typography, Box, Paper } from "@mui/material";
import { useTranslations } from "next-intl";

const phases = ["phase1", "phase2", "phase3", "phase4"] as const;

export default function TrainingPage() {
  const t = useTranslations("training");

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        {t("title")}
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        {t("subtitle")}
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {phases.map((phase, index) => (
          <Paper key={phase} sx={{ p: 4, display: "flex", gap: 3, alignItems: "flex-start" }}>
            <Typography
              variant="h3"
              color="primary"
              sx={{ fontWeight: 700, minWidth: 48 }}
            >
              {index + 1}
            </Typography>
            <Box>
              <Typography variant="h5" gutterBottom>
                {t(phase)}
              </Typography>
              <Typography color="text.secondary">
                {t(`${phase}Desc`)}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>
    </Container>
  );
}
