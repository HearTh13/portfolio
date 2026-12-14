import { Box, Chip, Stack, Typography } from "@mui/material";
import { sectionLabelSx, skillGroups } from "../data/projects";
import COLORS from "../../constants/colors";

export default function Skills() {
  return (
    <Box component="section" sx={{ py: { xs: 9, md: 13 } }}>
      <Typography sx={sectionLabelSx}>Technical Toolkit</Typography>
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
        Tools of my trade.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
          gap: 2,
        }}
      >
        {skillGroups.map((group) => (
          <Box
            key={group.category}
            sx={{
              p: 3,
              bgcolor: COLORS.surface,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 2.5,
            }}
          >
            <Typography sx={{ fontSize: 15, fontWeight: 700, mb: 2 }}>
              {group.category}
            </Typography>
            <Stack sx={{ flexDirection: "row", flexWrap: "wrap", gap: 1 }}>
              {group.skills.map((skill) => (
                <Chip
                  key={skill}
                  label={skill}
                  sx={{
                    bgcolor: COLORS.surfaceSecondary,
                    color: COLORS.secondary,
                    border: `1px solid ${COLORS.border}`,
                    fontSize: 11,
                  }}
                />
              ))}
            </Stack>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
