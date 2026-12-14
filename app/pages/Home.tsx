import { Box, Divider } from "@mui/material";

import Navbar from "../components/home/Navbar";
import Hero from "../components/home/Hero";
import Projects from "../components/home/Projects";
import About from "../components/home/About";
import Experience from "../components/home/Experience";
import Skills from "../components/home/Skills";
import Contact from "../components/home/Contact";
import Footer from "../components/home/Footer";

import COLORS from "../constants/colors";

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: COLORS.background,
        color: COLORS.text,
        overflow: "hidden",
      }}
    >
      <Navbar />

      <Box
        component="main"
        sx={{
          maxWidth: 1280,
          mx: "auto",
          px: { xs: 2.5, sm: 4, md: 5 },
        }}
      >
        <Hero />
        <Divider sx={{ borderColor: COLORS.border }} />
        <Projects />
        <Divider sx={{ borderColor: COLORS.border }} />
        <About />
        <Divider sx={{ borderColor: COLORS.border }} />
        <Experience />
        <Divider sx={{ borderColor: COLORS.border }} />
        <Skills />
        <Divider sx={{ borderColor: COLORS.border }} />
        <Contact />
      </Box>

      <Footer />
    </Box>
  );
}
