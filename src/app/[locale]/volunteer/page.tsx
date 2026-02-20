import { Container, Typography, Box, Card, CardContent, Button } from "@mui/material";
import { useTranslations } from "next-intl";

const roles = ["foster", "raiser", "events"] as const;

export default function VolunteerPage() {
  const t = useTranslations("volunteer");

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
          mb: 4,
        }}
      >
        {roles.map((role) => (
          <Card key={role}>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                {t(role)}
              </Typography>
              <Typography color="text.secondary">
                {t(`${role}Desc`)}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box sx={{ textAlign: "center" }}>
        <Button variant="contained" size="large">
          {t("apply")}
        </Button>
      </Box>
    </Container>
  );
}
