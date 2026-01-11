import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, Card, CardContent, Chip } from '@mui/material';

import WebIcon from '@mui/icons-material/Language';
import MobileIcon from '@mui/icons-material/Smartphone';
import CloudIcon from '@mui/icons-material/Cloud';
import PsychologyIcon from '@mui/icons-material/Psychology';
import SecurityIcon from '@mui/icons-material/Security';
import SchoolIcon from '@mui/icons-material/School';

import styles from '../styles/Services.module.css';

/* Tech chips */
const Tech = ({ items }) => (
  <Box className={styles.tech}>
    {items.map((item, i) => (
      <Chip
        key={i}
        label={item}
        size="small"
        style={{ color: 'rgb(66, 201, 255)' }}
      />
    ))}
  </Box>
);

function Services() {

  /* What I can help with (honest version) */
  const services = [
    {
      title: "Web Development",
      description:
        "I build simple, responsive websites while learning modern frontend development. I focus on clean layouts, basic SEO, and user-friendly design.",
      tech: ['HTML', 'CSS', 'JavaScript', 'React'],
      icon: <WebIcon className={styles.icon} />,
      color: styles.blue
    },
    {
      title: "Basic Mobile App UI",
      description:
        "I create basic mobile app interfaces to understand how Android and cross-platform apps are structured.",
      tech: ['React Native (Basics)', 'Expo'],
      icon: <MobileIcon className={styles.icon} />,
      color: styles.green
    },
    {
      title: "Backend Basics",
      description:
        "I’m learning how backend systems work, including APIs, authentication, and databases for small projects.",
      tech: ['Node.js (Basics)', 'Firebase'],
      icon: <CloudIcon className={styles.icon} />,
      color: styles.purple
    },
    {
      title: "Introduction to AI Concepts",
      description:
        "I explore basic concepts of artificial intelligence and machine learning as part of my academic learning.",
      tech: ['Python', 'Basic ML Concepts'],
      icon: <PsychologyIcon className={styles.icon} />,
      color: styles.orange
    },
    {
      title: "Security Awareness",
      description:
        "I have a basic understanding of security concepts like authentication and safe data handling in web applications.",
      tech: ['Authentication', 'Best Practices'],
      icon: <SecurityIcon className={styles.icon} />,
      color: styles.red
    },
    {
      title: "Learning & Collaboration",
      description:
        "I enjoy learning with others, collaborating on small projects, and helping fellow students understand web development basics.",
      tech: ['Git', 'Teamwork', 'Practice Projects'],
      icon: <SchoolIcon className={styles.icon} />,
      color: styles.dark
    }
  ];

  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>What I Do | Gayatri Choudhury</title>

        <meta
          name="description"
          content="What I’m learning and working on as a web development intern and B.Sc IST student."
        />

        <meta
          name="keywords"
          content="Gayatri Choudhury skills, web development student, frontend intern, learning projects"
        />

        <meta name="author" content="Gayatri Choudhury" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Box className={styles.container}>

        <Typography variant="h3" className={styles.title}>
          What I Do
        </Typography>

        <Typography className={styles.subtitle}>
          Things I’m learning and working on step by step
        </Typography>

        <Box className={styles.cards}>
          {services.map((service, index) => (
            <Card
              key={index}
              className={`${styles.card} ${service.color}`}
            >
              <CardContent>
                {service.icon}

                <Typography className={styles.cardTitle}>
                  {service.title}
                </Typography>

                <Typography className={styles.text}>
                  {service.description}
                </Typography>

                <Tech items={service.tech} />
              </CardContent>
            </Card>
          ))}
        </Box>

      </Box>
    </>
  );
}

export default Services;
