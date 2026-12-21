import { Box, Container, Grid, Typography } from '@mui/material'
import Image from "next/image"
import React from 'react'
import { BlueFilledBtn } from '../../components/components'
import AboutImage from '../../public/home/about.jpg'
import Styles from '../../styles/Home.module.css'
import Link from 'next/link'

const About = () => {
    return (
        <>
            <section className={Styles.about}>
                <Container maxWidth="xxl">
                    <Grid container>
                        <Grid item xs={12} md={10} className="mx-auto">
                            <Box py={5}>
                                <Grid container spacing={3}>
                                    <Grid item xs={12} md={6}>
                                        <Box>
                                            <Image
                                                src={AboutImage}
                                                alt="Airlinx Heating, Cooling & Plumbing Ltd. Services"
                                                title='Airlinx Heating, Cooling & Plumbing Ltd. Services'
                                                sizes="100vw"
                                                style={{
                                                    width: "100%",
                                                    height: "auto",
                                                    maxWidth: "100%",
                                                    height: "auto"
                                                }} />
                                        </Box>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Box>
                                            <Typography variant='h2' className='text--black' gutterBottom>Airlinx Heating, Cooling &amp; Plumbing Ltd.</Typography>
                                            <Typography variant="h3" className='trusted' gutterBottom>Your trusted expert for all your <span className='text--red'>heating</span>, <span className='text--blue'>cooling</span>, and plumbing services</Typography>
                                            <Typography className='para'>When it comes to <Link href="/blog/what-is-hvac/"> HVAC </Link> services, like heating, cooling, and plumbing services, we Airlinx are a trusted name. We have expert technicians who assist you in giving the best advice on an on-site visit or help you with a free quotation for the installation system.</Typography>
                                            <Typography className='para'>When homemakers need reliable heating or air conditioning services, they do not have to think about whom to call. They directly call us to get the best possible guidance on their heating and air conditioning services. We are your premier HVAC service providers for a simple reason: our loyalty and expert guidance.</Typography>
                                            <Typography className='para'>Your trust has been our most important asset in giving you the best possible services. That is also one of the reasons why we back all our work with 100% customer satisfaction.</Typography>
                                            <Box mt={3}>
                                                <BlueFilledBtn btnlink="/about-us/" btnTitle="EXPLORE MORE" navlink={true} />
                                            </Box>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </section>
        </>
    );
}

export default About