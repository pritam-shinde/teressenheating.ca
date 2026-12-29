import { Box, Container, Grid, Typography } from '@mui/material'
import React from 'react'
import Clock from '../../public/icons/24-hours.svg'
import Hand from '../../public/icons/hand.svg'
import Certificate from '../../public/icons/certificate-new.svg'
import Styles from '../../styles/Home.module.css'
import Image from "next/image"

const Facilities = () => {
    return (
        <>
            <section>
                <Container maxWidth="xxl">
                    <Grid container>
                        <Grid item xs={12} md={10} className="mx-auto">
                            <Box py={5}>
                                <Grid container spacing={3}>
                                    <Grid item xs={12} sm={6} lg={4}>
                                        <Box p={3} className='d-flex flex-column align-items-center'>
                                            <Box mb={2} className={`${Styles.circle} p-4 shadow-lg`}>
                                                <Image
                                                    src={Certificate}
                                                    alt="Certificate Logo"
                                                    title='Certificate Logo'
                                                    sizes="100vw"
                                                    style={{
                                                        width: "100%",
                                                        height: "auto",
                                                        maxWidth: "100%",
                                                        height: "auto"
                                                    }} />
                                            </Box>
                                            <Typography variant='h3' component='p' className='text--grey fs-5 fw-semibold' sx={{ fontSize: '1.25rem !important', fontWeight: '600 !important', lineHeight: '1.2 !important', marginBottom: '0.35em !important' }} gutterBottom>Certified Dealer</Typography>
                                            <Typography className='para' align='center'>Trust, affordability, and quality are the pillars on which we work. Our certified dealers work 24*7 especially to serve you better.</Typography>
                                        </Box>
                                    </Grid>
                                    <Grid item xs={12} sm={6} lg={4}>
                                        <Box p={3} className='d-flex flex-column align-items-center'>
                                            <Box mb={2} className={`${Styles.circle} p-4 shadow-lg`}>
                                                <Image
                                                    src={Clock}
                                                    alt="24 hours Logo"
                                                    title='24 hours Logo'
                                                    sizes="100vw"
                                                    style={{
                                                        width: "100%",
                                                        height: "auto",
                                                        maxWidth: "100%",
                                                        height: "auto"
                                                    }} />
                                            </Box>
                                            <Typography variant='h3' component='p' className='text--grey fs-5 fw-semibold' sx={{ fontSize: '1.25rem !important', fontWeight: '600 !important', lineHeight: '1.2 !important', marginBottom: '0.35em !important' }} gutterBottom>Request A Service Call</Typography>
                                            <Typography className='para' align='center'>If you are facing any heating-related issues, then request a service call. We are here for your assistance and will give you the best of everything.</Typography>
                                        </Box>
                                    </Grid>
                                    <Grid item xs={12} sm={6} lg={4}>
                                        <Box p={3} className='d-flex flex-column align-items-center'>
                                            <Box mb={2} className={`${Styles.circle} p-4 shadow-lg`}>
                                                <Image
                                                    src={Hand}
                                                    alt="Financing Logo"
                                                    title='Financing Logo'
                                                    sizes="100vw"
                                                    style={{
                                                        width: "100%",
                                                        height: "auto",
                                                        maxWidth: "100%",
                                                        height: "auto"
                                                    }} />
                                            </Box>
                                            <Typography variant='h3' component='p' className='text--grey fs-5 fw-semibold' sx={{ fontSize: '1.25rem !important', fontWeight: '600 !important', lineHeight: '1.2 !important', marginBottom: '0.35em !important' }} gutterBottom>Need Financing?</Typography>
                                            <Typography className='para' align='center'>If you need financing aid, we are there for your service. So, don&apos;t worry and leave all your worries to us. We will make your day better!</Typography>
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

export default Facilities