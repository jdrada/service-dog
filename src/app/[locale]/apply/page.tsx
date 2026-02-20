import { Container, Typography, Box, TextField, Button, Paper } from "@mui/material";
import { useTranslations } from "next-intl";

export default function ApplyPage() {
  const t = useTranslations("apply");

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        {t("title")}
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        {t("subtitle")}
      </Typography>

      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom>
          {t("form")}
        </Typography>
        <Box
          component="form"
          sx={{ display: "flex", flexDirection: "column", gap: 3 }}
        >
          <TextField label={t("name")} fullWidth />
          <TextField label={t("email")} type="email" fullWidth />
          <TextField label={t("phone")} type="tel" fullWidth />
          <TextField
            label={t("message")}
            multiline
            rows={4}
            fullWidth
          />
          <Button variant="contained" size="large">
            {t("submit")}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
