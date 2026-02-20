import { Container, Typography, Box } from "@mui/material";
import { useTranslations } from "next-intl";

export default function DogsPage() {
  const t = useTranslations("dogs");

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        {t("title")}
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <Box>
          <Typography variant="h5" gutterBottom>
            {t("inTraining")}
          </Typography>
        </Box>

        <Box>
          <Typography variant="h5" gutterBottom>
            {t("graduated")}
          </Typography>
        </Box>

        <Box>
          <Typography variant="h5" gutterBottom>
            {t("available")}
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}
