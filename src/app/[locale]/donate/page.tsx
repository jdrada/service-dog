import { Container, Typography, Box, Card, CardContent, Button } from "@mui/material";
import { useTranslations } from "next-intl";

export default function DonatePage() {
  const t = useTranslations("donate");

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        {t("title")}
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        {t("subtitle")}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
          gap: 3,
        }}
      >
        <Card>
          <CardContent sx={{ textAlign: "center", py: 4 }}>
            <Typography variant="h5" gutterBottom>
              {t("oneTime")}
            </Typography>
            <Button variant="contained" size="large">
              {t("cta")}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent sx={{ textAlign: "center", py: 4 }}>
            <Typography variant="h5" gutterBottom>
              {t("monthly")}
            </Typography>
            <Button variant="contained" size="large">
              {t("cta")}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent sx={{ textAlign: "center", py: 4 }}>
            <Typography variant="h5" gutterBottom>
              {t("sponsor")}
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              {t("sponsorDesc")}
            </Typography>
            <Button variant="contained" size="large">
              {t("cta")}
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
