import { Container, Typography, Box, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useTranslations } from "next-intl";

const faqKeys = ["1", "2", "3", "4", "5"] as const;

export default function FaqPage() {
  const t = useTranslations("faq");

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        {t("title")}
      </Typography>

      <Box sx={{ mt: 4 }}>
        {faqKeys.map((key) => (
          <Accordion key={key}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">{t(`q${key}`)}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>{t(`a${key}`)}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Container>
  );
}
