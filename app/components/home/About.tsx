import { Box, Chip, Stack, Typography } from "@mui/material";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import WebRoundedIcon from "@mui/icons-material/WebRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";

import { sectionLabelSx } from "../data/projects";
import COLORS from "../../constants/colors";

const highlights = [
  {
    icon: <CodeRoundedIcon />,
    title: "Backend Development",
  },
  {
    icon: <WebRoundedIcon />,
    title: "Web Development",
  },
  {
    icon: <DashboardRoundedIcon />,
    title: "CMS & Backoffice",
  },
  {
    icon: <StorageRoundedIcon />,
    title: "Database Management",
  },
];

const principles = [
  "Clean Code",
  "Problem Solving",
  "Data Integrity",
  "Continuous Learning",
];

export default function About() {
  return (
    <Box
      component="section"
      id="about"
      sx={{
        py: { xs: 9, md: 13 },
        scrollMarginTop: 90,
      }}
    >
      <Typography sx={sectionLabelSx}>A Little About Me</Typography>

      <Box
        sx={{
          mt: 1,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
          gap: { xs: 5, md: 8 },
          alignItems: "center",
        }}
      >
        <Stack sx={{ gap: 3 }}>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 36, md: 52 },
              fontWeight: 800,
              letterSpacing: "-0.045em",
              lineHeight: 1.12,
            }}
          >
            Beyond the code,
            <Box component="span" sx={{ color: COLORS.primary }}>
              {" "}
              there's a problem to solve.
            </Box>
          </Typography>

          <Typography
            sx={{
              color: COLORS.secondary,
              fontSize: 15,
              lineHeight: 1.9,
            }}
          >
            I'm an Informatics graduate and software developer focused on
            backend engineering and web application development. I enjoy turning
            ideas and requirements into practical, reliable software solutions.
          </Typography>

          <Typography
            sx={{
              color: COLORS.secondary,
              fontSize: 15,
              lineHeight: 1.9,
            }}
          >
            My experience spans healthcare, education, and e-commerce
            applications, where I've worked on backend systems, integrations,
            and content management platforms.
          </Typography>

          <Box>
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 1.5,
                mb: 1.5,
              }}
            >
              WHAT I VALUE
            </Typography>

            <Stack
              sx={{
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              {principles.map((principle) => (
                <Chip
                  key={principle}
                  label={principle}
                  size="small"
                  sx={{
                    bgcolor: COLORS.surface,
                    color: COLORS.secondary,
                    border: `1px solid ${COLORS.border}`,
                    fontSize: 11,
                  }}
                />
              ))}
            </Stack>
          </Box>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 2,
          }}
        >
          {highlights.map((item) => (
            <Box
              key={item.title}
              sx={{
                minHeight: { xs: 125, md: 155 },
                p: { xs: 2, md: 3 },
                bgcolor: COLORS.surface,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 2,
                transition: "all 0.25s ease",
                "&:hover": {
                  borderColor: COLORS.primary,
                  transform: "translateY(-4px)",
                },
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 2,
                  bgcolor: COLORS.primarySoft,
                  color: COLORS.primary,
                }}
              >
                {item.icon}
              </Box>

              <Typography
                sx={{
                  fontSize: { xs: 13, md: 15 },
                  fontWeight: 700,
                }}
              >
                {item.title}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
