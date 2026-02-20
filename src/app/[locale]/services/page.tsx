import { Container, Typography, Box, Card, CardContent } from "@mui/material";
import { useTranslations } from "next-intl";

const serviceKeys = ["mobility", "psychiatric", "autism", "medical"] as const;

export default function ServicesPage() {
  const t = useTranslations("services");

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
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
        }}
      >
        {serviceKeys.map((key) => (
          <Card key={key}>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                {t(key)}
              </Typography>
              <Typography color="text.secondary">
                {t(`${key}Desc`)}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
}
