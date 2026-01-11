import React from 'react';
import { Box, Typography, Link, Tooltip } from '@mui/material';

// Icons
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import InstagramIcon from '@mui/icons-material/Instagram';
import GitHubIcon from '@mui/icons-material/GitHub';
import XIcon from '@mui/icons-material/X';
import LocationOnIcon from '@mui/icons-material/LocationOn';

import styles from '../styles/Footer.module.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <Box
      component="footer"
      className={styles.footer}
      sx={{ backgroundColor: 'rgb(3, 11, 30)' }}
    >

      {/* Top Section */}
      <Box className={styles.topFooter}>

        {/* Navigation */}
        <Box className={styles.navLinks}>
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className={styles.navLink}
            >
              {item.name}
            </Link>
          ))}
        </Box>

        {/* Social Links */}
        <Box className={styles.socialLinks}>

          <Tooltip title="LinkedIn">
            <Link href="#" className={styles.socialLink}>
              <LinkedInIcon />
            </Link>
          </Tooltip>

          <Tooltip title="Email">
            <Link href="mailto:gayatrichoudhury24@gmail.com" className={styles.socialLink}>
              <EmailIcon />
            </Link>
          </Tooltip>

          <Tooltip title="Phone">
            <Link href="tel:+918249570939" className={styles.socialLink}>
              <PhoneIcon />
            </Link>
          </Tooltip>

          <Tooltip title="Instagram">
            <Link href="#" className={styles.socialLink}>
              <InstagramIcon />
            </Link>
          </Tooltip>

          <Tooltip title="GitHub">
            <Link href="#" className={styles.socialLink}>
              <GitHubIcon />
            </Link>
          </Tooltip>

          <Tooltip title="X (Twitter)">
            <Link href="#" className={styles.socialLink}>
              <XIcon />
            </Link>
          </Tooltip>

          <Tooltip title="India">
            <Link href="#" className={styles.socialLink}>
              <LocationOnIcon />
            </Link>
          </Tooltip>

        </Box>
      </Box>

      {/* Divider */}
      <Box className={styles.divider} />

      {/* Bottom Text */}
      <Typography variant="body2" className={styles.text}>
        © {currentYear} <strong>Gayatri Choudhury</strong> · Aspiring Web Developer
      </Typography>

    </Box>
  );
}

export default Footer;
