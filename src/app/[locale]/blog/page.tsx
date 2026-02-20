import { Container, Typography } from "@mui/material";
import { useTranslations } from "next-intl";

export default function BlogPage() {
  const t = useTranslations("blog");

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        {t("title")}
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        {t("subtitle")}
      </Typography>

      <Typography color="text.secondary">
        {t("noPostsYet")}
      </Typography>
    </Container>
  );
}
