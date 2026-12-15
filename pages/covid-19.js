import { Box, Container, Grid, Typography } from '@mui/material'
import Head from 'next/head'
import { AppointmentForm, CommonBanner } from '../components/components'
import Banner from '../public/covid/covid-safety-hero.webp'

const Covid19 = () => {
  return (
    <>
      <Head>
        <title>Covid - Airlinxheating.ca</title>
        <meta name="description" content="" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://airlinxheating.ca/covid19/" />
      </Head>
      <main>
        <CommonBanner
          bg={Banner}
          bgPosition={{ xs: '75% center', md: 'right top' }}
          desktopBgPosition="right top"
          mobileOverlay="linear-gradient(rgba(0, 0, 0, 0.56), rgba(0, 0, 0, 0.56))"
          desktopOverlay="linear-gradient(to right, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.45) 48%, rgba(0, 0, 0, 0.12) 85%)"
          title={
            <Box
              component="span"
              sx={{
                display: 'block',
                maxWidth: { xs: '100%', md: '800px', lg: '1080px' },
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.85)'
              }}
            >
              COVID-19 Health &amp; Safety Update
            </Box>
          }
          color="#fff"
          variant="h1"
        />
        <section>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box py={5}>
                  <Grid container spacing={5}>
                    <Grid item xs={12} md={6}>
                      <Typography></Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <AppointmentForm />
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>
      </main>
    </>
  )
}

export default Covid19