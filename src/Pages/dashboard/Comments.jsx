import React from "react";
import { Container, Grid, Typography, Box } from "@mui/material";
import Certificate from "./Certificate";

const certificatesData = [
  {
    id: 1,
    img: '/Photo.jpeg',
    title: 'Professional Certificate',
    description: 'Completed with honors'
  },
  {
    id: 2,
    img: '/certificate1.jpg',
    title: 'Web Development Certificate',
    description: 'Frontend Development Course'
  },
  {
    id: 3,
    img: '/certificate2.jpg',
    title: 'React Mastery',
    description: 'Advanced React Certification'
  }
];

const Certificates = () => {
  return (
    <Box
      component="section"
      id="certificates"
      sx={{
        py: { xs: 6, md: 10 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          component="h2"
          sx={{
            fontSize: { xs: '2rem', md: '2.5rem' },
            fontWeight: 'bold',
            textAlign: 'center',
            mb: 2,
            background: 'linear-gradient(45deg, #2196f3, #9c27b0)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
          }}
        >
          الشهادات
        </Typography>
        
        <Typography
          variant="body1"
          sx={{
            textAlign: 'center',
            color: 'text.secondary',
            mb: { xs: 4, md: 6 },
            maxWidth: '600px',
            mx: 'auto',
          }}
        >
          شهاداتي المهنية والدورات التي حصلت عليها
        </Typography>

        <Grid container spacing={3}>
          {certificatesData.map((cert, index) => (
            <Grid item xs={12} sm={6} md={4} key={cert.id}>
              <Box
                sx={{
                  opacity: 0,
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                }}
              >
                <Certificate
                  ImgSertif={cert.img}
                  title={cert.title}
                  description={cert.description}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </Box>
  );
};

export default Certificates;