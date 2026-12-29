import { CheckCircleOutline } from '@mui/icons-material'
import { Box, Container, Grid, List, ListItem, ListItemIcon, ListItemText, Typography } from '@mui/material'
import Link from 'next/link'
import { AppointmentForm, BlueFilledBtn, CommonBanner, SectionalHeading, SeoHead } from '../components/components'
import Banner from '../public/covid/covid-safety-hero.webp'

const Covid19 = () => {
  const safetyProtocols = [
    'Technicians sanitize tools, touchpoints, and work surfaces before and after every service visit.',
    'Protective masks, gloves, and boot covers are worn on request inside homes and strata buildings.',
    'Contactless digital estimates, invoices, and payment options are available for every appointment.',
    'Daily wellness screening ensures only healthy, fit-for-duty technicians are dispatched to your property.',
    'Zero-contact emergency furnace, boiler, and AC diagnostics are prioritized 24/7 across Metro Vancouver.'
  ]

  return (
    <>
      <SeoHead
        title="COVID-19 Health & Safety Update | Airlinx Heating"
        description="Learn how Airlinx Heating, Cooling & Plumbing Ltd. keeps homes safe with sanitization, PPE, and contactless HVAC service protocols across Metro Vancouver."
        canonical="https://airlinxheating.ca/covid-19/"
      />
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
                      <Box>
                        <SectionalHeading
                          blacktext="Safe & Clean"
                          blueText="HVAC Service Protocols"
                          variant="h2"
                          align="left"
                        />
                        <Typography className="para mt-3">
                          At Airlinx Heating, Cooling &amp; Plumbing Ltd., the health and safety of your household and our team always come first. Whether you need routine maintenance or an urgent repair in Burnaby, Vancouver, or nearby areas, our licensed technicians follow strict hygiene and low-contact job-site procedures on every visit.
                        </Typography>
                        <List className="mt-2">
                          {safetyProtocols.map((item) => (
                            <ListItem key={item} className="px-0">
                              <ListItemIcon>
                                <CheckCircleOutline className="text--blue" />
                              </ListItemIcon>
                              <ListItemText primary={item} />
                            </ListItem>
                          ))}
                        </List>
                        <Typography className="para mt-2">
                          If your household has specific health requests or prefers contactless access to a mechanical room, let us know when you book or explore our <Link href="/services/" className="text--blue fw-semibold">HVAC services</Link>.
                        </Typography>
                        <Box mt={3}>
                          <BlueFilledBtn anchor={true} btnlink="tel:604-363-6622" btnTitle="Call 604-363-6622" />
                        </Box>
                      </Box>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Box>
                        <SectionalHeading
                          blacktext="Request"
                          blueText="Contactless Service"
                          variant="h2"
                          align="left"
                        />
                        <Box mt={2}>
                          <AppointmentForm />
                        </Box>
                      </Box>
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
