import { Box, Stack, Typography } from "@mui/material";
import { navigation } from "../data/projects";
import COLORS from "../../constants/colors";

export default function Navbar() {
  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        bgcolor: COLORS.background,
        backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${COLORS.border}`,
      }}
    >
      <Box
        sx={{
          maxWidth: 1280,
          mx: "auto",
          px: { xs: 2.5, md: 5 },
          py: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Typography
          sx={{
            color: COLORS.text,
            fontWeight: 800,
            fontSize: 17,
          }}
        >
          ACHMAD
          <Box component="span" sx={{ color: COLORS.primary }}>
            {" "}
            HERLAMBANG
          </Box>
        </Typography>

        <Stack
          sx={{
            flexDirection: "row",
            alignItems: "center",
            gap: { xs: 1.5, md: 3 },
          }}
        >
          {navigation.map(([label, href]) => (
            <Typography
              key={label}
              component="a"
              href={href}
              sx={{
                color: COLORS.secondary,
                textDecoration: "none",
                fontSize: { xs: 10, sm: 12 },
                fontWeight: 600,
                transition: "color 0.2s",
                "&:hover": {
                  color: COLORS.primary,
                },
              }}
            >
              {label}
            </Typography>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}
