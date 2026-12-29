import { Box, Container, Typography } from '@mui/material';
import { BlueFilledBtn, CommonBanner, SeoHead } from '../components/components';
import Banner from '../public/blog/blog.webp';

export default function Custom404() {
  return (
    <>
      <SeoHead
        title="Page Not Found - Airlinx Heating"
        description="The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Return to Airlinx Heating homepage."
        robots="noindex, nofollow"
      />
      <main>
        <CommonBanner bg={Banner} title={<span className='text--black'>404 Not Found</span>} />
        <Container maxWidth="md">
          <Box py={10} textAlign="center">
            <Typography variant="h2" mb={3}>
              Oops! This page could not be found.
            </Typography>
            <Typography variant="body1" mb={4}>
              The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </Typography>
            <BlueFilledBtn navlink={true} btnlink="/" btnTitle="Go to Homepage" />
          </Box>
        </Container>
      </main>
    </>
  );
}
