import { Container, Typography, Box, Paper } from "@mui/material";
import { useTranslations } from "next-intl";

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        {t("title")}
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom>
            {t("mission")}
          </Typography>
          <Typography>{t("missionText")}</Typography>
        </Paper>

        <Paper sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom>
            {t("vision")}
          </Typography>
          <Typography>{t("visionText")}</Typography>
        </Paper>

        <Box>
          <Typography variant="h5" gutterBottom>
            {t("team")}
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}
