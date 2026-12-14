import { Box, Button, Stack, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import COLORS from "../../constants/colors";

export default function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: `1px solid ${COLORS.border}`, py: 3 }}>
      <Stack
        sx={{
          maxWidth: 1280,
          mx: "auto",
          px: { xs: 2.5, md: 5 },
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Typography sx={{ color: COLORS.muted, fontSize: 11 }}>
          © 2026 Achmad Herlambang Prasetyo
        </Typography>

        <Stack sx={{ flexDirection: "row", gap: 1 }}>
          <Button component="a" href="https://github.com/HearTh13" target="_blank" rel="noopener noreferrer" aria-label="GitHub" sx={{ minWidth: 36, color: COLORS.secondary }}>
            <GitHubIcon fontSize="small" />
          </Button>
          <Button component="a" href="https://www.linkedin.com/in/achmad-herlambang-prasetyo-965654233/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" sx={{ minWidth: 36, color: COLORS.secondary }}>
            <LinkedInIcon fontSize="small" />
          </Button>
          <Button component="a" href="mailto:achmadherlambangprasetyo@gmail.com" aria-label="Email" sx={{ minWidth: 36, color: COLORS.secondary }}>
            <EmailOutlinedIcon fontSize="small" />
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
