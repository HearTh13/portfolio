import { Box, Stack, Typography } from "@mui/material";
import { experiences, sectionLabelSx } from "../data/projects";
import COLORS from "../../constants/colors";

export default function Experience() {
  return (
    <Box
      component="section"
      id="experience"
      sx={{ py: { xs: 9, md: 13 }, scrollMarginTop: 90 }}
    >
      <Typography sx={sectionLabelSx}>Career Journey</Typography>
      <Typography
        component="h2"
        sx={{
          mt: 1,
          mb: 5,
          fontSize: { xs: 34, md: 48 },
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        Where I've been.
      </Typography>

      <Stack sx={{ gap: 0 }}>
        {experiences.map((experience) => (
          <Box
            key={`${experience.company}-${experience.position}`}
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "220px 1fr" },
              gap: 2,
              py: 3,
              borderTop: `1px solid ${COLORS.border}`,
            }}
          >
            <Typography
              sx={{ color: COLORS.muted, fontSize: 12, fontWeight: 600 }}
            >
              {experience.period}
            </Typography>

            <Box>
              <Typography sx={{ fontSize: 18, fontWeight: 700 }}>
                {experience.position}
              </Typography>
              <Typography
                sx={{
                  color: COLORS.primary,
                  fontSize: 13,
                  fontWeight: 600,
                  mt: 0.5,
                }}
              >
                {experience.company}
              </Typography>
              <Typography
                sx={{
                  color: COLORS.secondary,
                  fontSize: 13,
                  lineHeight: 1.8,
                  mt: 1.25,
                  maxWidth: 650,
                }}
              >
                {experience.description}
              </Typography>
            </Box>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
