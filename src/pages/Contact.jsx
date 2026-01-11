import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, TextField, Button, Link } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import styles from '../styles/Contact.module.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailto = `mailto:gayatrichoudhury24@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailto;
  };

  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>Contact Me | Gayatri Choudhury</title>

        <meta
          name="description"
          content="Get in touch with Gayatri Choudhury for internships, projects, or general discussions about web development and learning opportunities."
        />

        <meta
          name="keywords"
          content="Gayatri Choudhury contact, web development intern, frontend learner, student developer contact"
        />

        <meta name="author" content="Gayatri Choudhury" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Box className={styles.contactContainer}>

        <Typography variant="h2" className={styles.title}>
          Contact Me
        </Typography>

        <Typography className={styles.subtitle}>
          Feel free to reach out — I’d love to connect and learn.
        </Typography>

        {/* Contact Info */}
        <Box className={styles.contactInfo}>
          <Typography>
            <EmailIcon fontSize="small" />{' '}
            <strong>Email:</strong> gayatrichoudhury24@gmail.com
          </Typography>

          <Typography>
            <WhatsAppIcon fontSize="small" />{' '}
            <Link
              href="https://wa.me/918249570939"
              target="_blank"
              underline="none"
            >
              WhatsApp
            </Link>
          </Typography>
        </Box>

        {/* Contact Form */}
        <Box className={styles.formWrapper}>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Your Name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Your Email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Your Message"
              name="message"
              multiline
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              className={styles.input}
            />

            <Button type="submit" className={styles.submitButton}>
              Send Message
            </Button>
          </form>
        </Box>

      </Box>
    </>
  );
}

export default Contact;
