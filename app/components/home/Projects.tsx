import { Box, Chip, Stack, Typography } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { projects, sectionLabelSx } from "../data/projects";
import COLORS from "../../constants/colors";

export default function Projects() {
  return (
    <Box
      component="section"
      id="work"
      sx={{ py: { xs: 9, md: 13 }, scrollMarginTop: 90 }}
    >
      <Stack
        sx={{
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: { md: "end" },
          gap: 2,
          mb: 5,
        }}
      >
        <Box>
          <Typography sx={sectionLabelSx}>Selected Work</Typography>
          <Typography
            component="h2"
            sx={{
              mt: 1,
              fontSize: { xs: 34, md: 48 },
              fontWeight: 800,
              letterSpacing: "-0.04em",
            }}
          >
            Things I've built.
          </Typography>
        </Box>

        <Typography
          sx={{
            color: COLORS.secondary,
            maxWidth: 350,
            fontSize: 13,
            lineHeight: 1.7,
          }}
        >
          A collection of software, platforms, and technical projects I've
          contributed to.
        </Typography>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
          gap: { xs: 5, md: 6 },
        }}
      >
        {projects.map((project) => (
          <Stack
            key={project.number}
            component={project.url ? "a" : "div"}
            href={project.url || undefined}
            target={project.url ? "_blank" : undefined}
            rel={project.url ? "noopener noreferrer" : undefined}
            sx={{
              gap: 2,
              textDecoration: "none",
              color: "inherit",
              cursor: project.url ? "pointer" : "default",
              "&:hover .project-image img": {
                transform: "scale(1.04)",
              },
              "&:hover .project-arrow": {
                transform: "translate(4px, -4px)",
              },
            }}
          >
            <Box
              className="project-image"
              sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: 3,
                bgcolor: COLORS.surfaceSecondary,
                border: `1px solid ${COLORS.border}`,
                aspectRatio: "16 / 10",
              }}
            >
              <Box
                component="img"
                src={project.image}
                alt={project.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.4s ease",
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  top: 14,
                  left: 14,
                  px: 1.5,
                  py: 0.75,
                  borderRadius: 1,
                  bgcolor: COLORS.overlay,
                  color: COLORS.onPrimary,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: 1,
                }}
              >
                PROJECT {project.number}
              </Box>
            </Box>

            <Stack
              sx={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 2,
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{
                    color: COLORS.primary,
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                  }}
                >
                  {project.category}
                </Typography>
                <Typography
                  component="h3"
                  sx={{
                    mt: 0.75,
                    fontSize: { xs: 19, md: 23 },
                    fontWeight: 750,
                    letterSpacing: "-0.5px",
                  }}
                >
                  {project.title}
                </Typography>
              </Box>
              <ArrowOutwardIcon
                className="project-arrow"
                sx={{
                  color: COLORS.primary,
                  fontSize: 22,
                  transition: "transform 0.25s ease",
                }}
              />
            </Stack>

            <Typography
              sx={{ color: COLORS.secondary, fontSize: 13, lineHeight: 1.7 }}
            >
              {project.description}
            </Typography>

            <Stack sx={{ flexDirection: "row", flexWrap: "wrap", gap: 0.75 }}>
              {project.technologies.map((technology) => (
                <Chip
                  key={technology}
                  label={technology}
                  size="small"
                  sx={{
                    bgcolor: COLORS.surfaceSecondary,
                    color: COLORS.secondary,
                    border: `1px solid ${COLORS.border}`,
                    fontSize: 10,
                  }}
                />
              ))}
            </Stack>
          </Stack>
        ))}
      </Box>
    </Box>
  );
}
