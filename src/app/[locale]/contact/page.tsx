import { Container, Typography, Box, TextField, Button, Paper } from "@mui/material";
import { useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        {t("title")}
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        {t("subtitle")}
      </Typography>

      <Paper sx={{ p: 4 }}>
        <Box
          component="form"
          sx={{ display: "flex", flexDirection: "column", gap: 3 }}
        >
          <TextField label={t("name")} fullWidth />
          <TextField label={t("email")} type="email" fullWidth />
          <TextField label={t("subject")} fullWidth />
          <TextField
            label={t("message")}
            multiline
            rows={4}
            fullWidth
          />
          <Button variant="contained" size="large">
            {t("send")}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
