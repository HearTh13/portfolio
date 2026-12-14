import { Avatar, Box, Button, Chip, Stack, Typography } from "@mui/material";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import COLORS from "../../constants/colors";

export default function Hero() {
  return (
    <Box
      sx={{
        minHeight: { md: "680px" },
        py: { xs: 10, md: 16 },
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1.2fr 0.8fr" },
        alignItems: "center",
        gap: { xs: 5, md: 8 },
      }}
    >
      <Stack sx={{ gap: 3 }}>
        <Chip
          label="BACKEND DEVELOPER · YOGYAKARTA, INDONESIA"
          size="small"
          sx={{
            alignSelf: "flex-start",
            color: COLORS.primary,
            bgcolor: COLORS.primarySoft,
            border: `1px solid ${COLORS.primaryBorder}`,
            fontWeight: 700,
            fontSize: 10,
          }}
        />

        <Typography
          component="h1"
          sx={{
            fontSize: { xs: 43, sm: 58, md: 76 },
            fontWeight: 850,
            lineHeight: 1.05,
            letterSpacing: "-0.055em",
          }}
        >
          Engineering
          <br />
          <Box component="span" sx={{ color: COLORS.primary }}>
            ideas
          </Box>{" "}
          into
          <br />
          reality.
        </Typography>

        <Typography
          sx={{
            maxWidth: 520,
            color: COLORS.secondary,
            fontSize: { xs: 14, md: 16 },
            lineHeight: 1.8,
          }}
        >
          I'm Achmad Herlambang, a software developer focused on building
          reliable backend systems, web applications, and meaningful digital
          experiences.
        </Typography>

        <Stack sx={{ flexDirection: "row", flexWrap: "wrap", gap: 1.5, mt: 1 }}>
          <Button
            href="#work"
            variant="contained"
            endIcon={<KeyboardArrowDownRoundedIcon />}
            sx={{
              bgcolor: COLORS.primary,
              color: COLORS.onPrimary,
              px: 2.5,
              py: 1.25,
              textTransform: "none",
              fontWeight: 700,
              "&:hover": { bgcolor: COLORS.primaryHover },
            }}
          >
            Explore My Work
          </Button>

          <Button
            href="mailto:achmadherlambangprasetyo@gmail.com"
            variant="outlined"
            sx={{
              color: COLORS.text,
              borderColor: COLORS.borderHover,
              px: 2.5,
              py: 1.25,
              textTransform: "none",
              "&:hover": {
                borderColor: COLORS.primary,
                bgcolor: COLORS.primarySoft,
              },
            }}
          >
            Contact Me
          </Button>
        </Stack>
      </Stack>

      <Box
        sx={{
          position: "relative",
          width: "100%",
          maxWidth: 390,
          justifySelf: { md: "end" },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 18,
            transform: "rotate(6deg)",
            border: `1px solid ${COLORS.primary}`,
            borderRadius: 4,
            opacity: 0.4,
          }}
        />
        <Avatar
          src="/images/profile.jpg"
          alt="Achmad Herlambang Prasetyo"
          variant="rounded"
          sx={{
            position: "relative",
            width: "100%",
            height: { xs: 340, sm: 420 },
            borderRadius: 4,
            border: `1px solid ${COLORS.border}`,
            bgcolor: COLORS.surface,
          }}
        />
      </Box>
    </Box>
  );
}
