import { Container, Typography, Box } from "@mui/material";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("home");

  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom>
          {t("title")}
        </Typography>
        <Typography variant="h5" color="text.secondary">
          {t("subtitle")}
        </Typography>
      </Box>
    </Container>
  );
}
