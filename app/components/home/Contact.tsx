import { Box, Button, Typography } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { sectionLabelSx } from "../data/projects";
import COLORS from "../../constants/colors";

export default function Contact() {
  return (
    <Box
      component="section"
      id="contact"
      sx={{ py: { xs: 10, md: 15 }, textAlign: "center", scrollMarginTop: 90 }}
    >
      <Typography sx={sectionLabelSx}>Get In Touch</Typography>
      <Typography
        component="h2"
        sx={{
          mt: 2,
          fontSize: { xs: 38, md: 64 },
          fontWeight: 850,
          letterSpacing: "-0.055em",
          lineHeight: 1.1,
        }}
      >
        Have a project
        <br />
        <Box component="span" sx={{ color: COLORS.primary }}>
          in mind?
        </Box>
      </Typography>

      <Typography
        sx={{
          maxWidth: 450,
          mx: "auto",
          mt: 2,
          color: COLORS.secondary,
          fontSize: 14,
          lineHeight: 1.8,
        }}
      >
        I'm open to opportunities, collaborations, and interesting conversations
        about software development.
      </Typography>

      <Button
        href="mailto:achmadherlambangprasetyo@gmail.com"
        variant="contained"
        endIcon={<ArrowOutwardIcon />}
        sx={{
          mt: 4,
          px: 4,
          py: 1.5,
          bgcolor: COLORS.primary,
          color: COLORS.onPrimary,
          fontWeight: 700,
          textTransform: "none",
          "&:hover": { bgcolor: COLORS.primaryHover },
        }}
      >
        Let's Talk
      </Button>
    </Box>
  );
}
