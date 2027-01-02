import { Box, Container, Grid, Typography, Button, IconButton } from '@mui/material'
import React, { useEffect, useState } from 'react'
import SectionalHeading from '../../components/SectionalHeading/SectionalHeading'
import Snow from '../../public/icons/cool.svg'
import Fire from '../../public/icons/heat.svg'
// import Fire from '../../public/icons/hot.svg'
import Styles from '../../styles/Home.module.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import s1 from '../../public/home/s1.webp'
import s2 from '../../public/home/s2.webp'
import s3 from '../../public/home/s3.webp'
import Boiler from '../../public/home/boiler.webp'
import Fireplace from '../../public/home/fireplace.webp'
import Heatpump from '../../public/home/heatpump.webp'
import Furnace from '../../public/home/furnace.webp'
import CoolingService from '../../public/cooling/cooling.webp'
import Link from 'next/link'
import { ArrowForward } from '@mui/icons-material'
import Image from "next/image"

const Service = () => {
    const [width, setWidth] = useState(992)
    const [active, setActive] = useState('box2');

    useEffect(() => {
        setWidth(window.innerWidth);
        const handleResize = () => {
            setWidth(window.innerWidth)
        }
        window.addEventListener('resize', handleResize)
        return () => {
            window.removeEventListener('resize', handleResize)
        }
    }, [])

    const cleanDuplicateHeadings = (swiper) => {
        if (!swiper || !swiper.el) return;
        const duplicates = swiper.el.querySelectorAll('.swiper-slide-duplicate h3');
        duplicates.forEach(h3 => {
            const div = document.createElement('div');
            for (let i = 0; i < h3.attributes.length; i++) {
                const attr = h3.attributes[i];
                div.setAttribute(attr.name, attr.value);
            }
            div.innerHTML = h3.innerHTML;
            h3.parentNode.replaceChild(div, h3);
        });
    };

    return (
        <>
            <section>
                <Container maxWidth="xxl">
                    <Grid container>
                        <Grid item xs={12} md={10} className="mx-auto">
                            <Box py={5}>
                                <Typography className={`text--grey text-center mb-2 ${Styles.subtitle}`} variant='h2'><b>CHOOSE YOUR SERVICE</b></Typography>
                                <SectionalHeading blacktext="How Can We" blueText="Help You?" variant="h2" align="center" />
                                <Box mt={3}>
                                    <Box className={Styles.tab}>
                                        <Grid container>
                                            <Grid item xs={6}>
                                                <Button onClick={() => setActive('box1')} className={`d-flex justify-content-between align-items-center text-white ${Styles.box1}  ${active === 'box1' ? 'bg--blue' : Styles.inactive} m-0`}>
                                                    <Box p={1.5} mr={1} style={{ width: "3rem", height: "3rem", borderRadius: "50%" }} className="bg--white d-flex justify-content-center align-items-center">
                                                        <Image
                                                            src={Snow}
                                                            alt="Cooling Services"
                                                            title='Cooling Services'
                                                            sizes="100vw"
                                                            style={{
                                                                width: "100%",
                                                                height: "auto"
                                                            }} />
                                                    </Box>
                                                    <strong style={{ fontSize: "1.2rem" }}>Cooling Services</strong>
                                                </Button>
                                            </Grid>
                                            <Grid item xs={6}>
                                                <Button onClick={() => setActive('box2')} className={`d-flex justify-content-between align-items-center text-white ${Styles.box2} ${active === 'box2' ? 'bg--red' : Styles.inactive} m-0`}>
                                                    <strong style={{ fontSize: "1.2rem" }}>Heating Services</strong>
                                                    <Box p={1.5} ml={1} style={{ width: "3rem", height: "3rem", borderRadius: "50%" }} className="bg--white d-flex justify-content-center align-items-center">
                                                        <Image
                                                            src={Fire}
                                                            alt="Heating Services"
                                                            title='Heating Services'
                                                            sizes="100vw"
                                                            style={{
                                                                width: "100%",
                                                                height: "auto"
                                                            }} />
                                                    </Box>
                                                </Button>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                    <Box mt={5} alignSelf="center">
                                        {
                                            active === 'box1' ? <>
                                                <Swiper
                                                    key="cooling-services-slider"
                                                    slidesPerView={width > 992 ? 3 : width > 0 && width < 600 ? 1 : 2}
                                                    spaceBetween={60}
                                                    modules={[Navigation, Autoplay]}
                                                    className="mySwiper py-4 px-md-5"
                                                    autoplay={{
                                                        delay: 2500,
                                                        disableOnInteraction: false,
                                                        pauseOnMouseEnter: true,
                                                    }}
                                                    navigation={true}
                                                    loop={true}
                                                    onInit={cleanDuplicateHeadings}
                                                    onUpdate={cleanDuplicateHeadings}
                                                    onSlideChange={cleanDuplicateHeadings}
                                                >
                                                    <SwiperSlide key="cooling-slide-installation">
                                                        <Box className={Styles.sliderContainer}>
                                                            <Image
                                                                src={s1}
                                                                alt="AC Remote"
                                                                title='AC Remote'
                                                                sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
                                                                style={{
                                                                    width: "100%",
                                                                    height: "100%",
                                                                    aspectRatio: "1 / 1",
                                                                    objectFit: "cover",
                                                                    display: "block"
                                                                }} />
                                                            <Box p={2} className={Styles.titleContainer}>
                                                                <Typography variant='h3' className={`text-white ${Styles.sliderHeading}`}>AC Installation & Replacement</Typography>
                                                            </Box>
                                                            <Box p={4} className={Styles.overview}>
                                                                <Typography gutterBottom className="text-white fs-5" style={{ fontWeight: "700" }}>AC Installation & Replacement</Typography>
                                                                <Typography className='text-white'>One of the most crucial Investment you can make in your house is installing an air conditioning system. We provide a wide range of services, including installation, yearly maintenance, and more, to ensure that everything is completed correctly...</Typography>
                                                                <Box mt={1}>
                                                                    <Link href="/ac-installation/" passHref legacyBehavior>
                                                                        <IconButton component="a" className='bg--blue' aria-label="Learn more about AC Installation & Replacement" style={{ color: '#fff' }}>
                                                                            <ArrowForward />
                                                                        </IconButton>
                                                                    </Link>
                                                                </Box>
                                                            </Box>
                                                        </Box>
                                                    </SwiperSlide>
                                                    <SwiperSlide key="cooling-slide-repair">
                                                        <Box className={Styles.sliderContainer}>
                                                            <Image
                                                                src={s2}
                                                                alt="AC Repair"
                                                                title='AC Repair'
                                                                sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
                                                                style={{
                                                                    width: "100%",
                                                                    height: "100%",
                                                                    aspectRatio: "1 / 1",
                                                                    objectFit: "cover",
                                                                    display: "block"
                                                                }} />
                                                            <Box p={2} className={Styles.titleContainer}>
                                                                <Typography variant='h3' className={`text-white ${Styles.sliderHeading}`}>AC Repairing</Typography>
                                                            </Box>
                                                            <Box p={4} className={Styles.overview}>
                                                                <Typography gutterBottom className="text-white fs-5" style={{ fontWeight: "700" }}>AC Repairing</Typography>
                                                                <Typography className='text-white'>Residential air conditioning repair is offered by the family-run business Airlinx Heating and Air Conditioning. Regardless of the time of day, we have the knowledge to quickly fix your heating system...</Typography>
                                                                <Box mt={1}>
                                                                    <Link href="/ac-repair/" passHref legacyBehavior>
                                                                        <IconButton component="a" className='bg--blue' aria-label="Learn more about AC Repairing" style={{ color: '#fff' }}>
                                                                            <ArrowForward />
                                                                        </IconButton>
                                                                    </Link>
                                                                </Box>
                                                            </Box>
                                                        </Box>
                                                    </SwiperSlide>
                                                    <SwiperSlide key="cooling-slide-maintenance">
                                                        <Box className={Styles.sliderContainer}>
                                                            <Image
                                                                src={s3}
                                                                alt="Airlinx Expert Technician Cooling Service"
                                                                title='Airlinx Expert Technician Cooling Service'
                                                                sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
                                                                style={{
                                                                    width: "100%",
                                                                    height: "100%",
                                                                    aspectRatio: "1 / 1",
                                                                    objectFit: "cover",
                                                                    display: "block"
                                                                }} />
                                                            <Box p={2} className={Styles.titleContainer}>
                                                                <Typography variant='h3' className={`text-white ${Styles.sliderHeading}`}>AC maintenance</Typography>
                                                            </Box>
                                                            <Box p={4} className={Styles.overview}>
                                                                <Typography gutterBottom className="text-white fs-5" style={{ fontWeight: "700" }}>AC maintenance</Typography>
                                                                <Typography className='text-white'>Local residents own and run the business Airlinx Heating. To keep your family comfortable all year round, we know the proper home AC maintenance and tune-ups...</Typography>
                                                                <Box mt={1}>
                                                                    <Link href="/air-conditioning-maintenance/" passHref legacyBehavior>
                                                                        <IconButton component="a" className='bg--blue' aria-label="Learn more about AC maintenance" style={{ color: '#fff' }}>
                                                                            <ArrowForward />
                                                                        </IconButton>
                                                                    </Link>
                                                                </Box>
                                                            </Box>
                                                        </Box>
                                                    </SwiperSlide>
                                                    <SwiperSlide key="cooling-slide-service">
                                                        <Box className={Styles.sliderContainer}>
                                                            <Image
                                                                src={CoolingService}
                                                                alt="Air Conditioning Service"
                                                                title='Air Conditioning Service'
                                                                sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
                                                                style={{
                                                                    width: "100%",
                                                                    height: "100%",
                                                                    aspectRatio: "1 / 1",
                                                                    objectFit: "cover",
                                                                    display: "block"
                                                                }} />
                                                            <Box p={2} className={Styles.titleContainer}>
                                                                <Typography variant='h3' className={`text-white ${Styles.sliderHeading}`}>Air Conditioning Service</Typography>
                                                            </Box>
                                                            <Box p={4} className={Styles.overview}>
                                                                <Typography gutterBottom className="text-white fs-5" style={{ fontWeight: "700" }}>Air Conditioning Service</Typography>
                                                                <Typography className='text-white'>Keep your home comfortable all summer long. Airlinx offers comprehensive residential and commercial air conditioning services, tune-ups, and emergency repairs across the area...</Typography>
                                                                <Box mt={1}>
                                                                    <Link href="/air-conditioning-service/" passHref legacyBehavior>
                                                                        <IconButton component="a" className='bg--blue' aria-label="Learn more about Air Conditioning Service" style={{ color: '#fff' }}>
                                                                            <ArrowForward />
                                                                        </IconButton>
                                                                    </Link>
                                                                </Box>
                                                            </Box>
                                                        </Box>
                                                    </SwiperSlide>
                                                </Swiper>
                                            </> : active === "box2" ? <>


                                                <Swiper
                                                    key="heating-services-slider"
                                                    slidesPerView={width > 992 ? 3 : width > 0 && width < 600 ? 1 : 2}
                                                    spaceBetween={60}
                                                    modules={[Navigation, Autoplay]}
                                                    className="mySwiper py-4 px-md-5"
                                                    autoplay={{
                                                        delay: 2500,
                                                        disableOnInteraction: false,
                                                        pauseOnMouseEnter: true,
                                                    }}
                                                    navigation={true}
                                                    loop={true}
                                                    onInit={cleanDuplicateHeadings}
                                                    onUpdate={cleanDuplicateHeadings}
                                                    onSlideChange={cleanDuplicateHeadings}
                                                >
                                                    <SwiperSlide key="heating-slide-furnaces">
                                                        <Box className={Styles.sliderContainer}>
                                                            <Image
                                                                src={Furnace}
                                                                alt="Furnace System"
                                                                title='Furnace System'
                                                                sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
                                                                style={{
                                                                    width: "100%",
                                                                    height: "100%",
                                                                    aspectRatio: "1 / 1",
                                                                    objectFit: "cover",
                                                                    display: "block"
                                                                }} />
                                                            <Box p={2} className={Styles.titleContainerRed}>
                                                                <Typography variant='h3' className={`text-white ${Styles.sliderHeading}`}>Furnaces</Typography>
                                                            </Box>
                                                            <Box p={4} className={Styles.overviewRed}>
                                                                <Typography gutterBottom className="text-white fs-5" style={{ fontWeight: "700" }}>Furnaces</Typography>
                                                                <Typography className='text-white'>a building that uses combustion or another method to generate useful heat. Because coal was so readily available for heating, the furnace evolved historically from the fireplace and stove.</Typography>
                                                                <Box mt={1}>
                                                                    <Link href="/furnace/" passHref legacyBehavior>
                                                                        <IconButton component="a" className='bg--red' aria-label="Learn more about Furnaces" style={{ color: '#fff' }}>
                                                                            <ArrowForward />
                                                                        </IconButton>
                                                                    </Link>
                                                                </Box>
                                                            </Box>
                                                        </Box>
                                                    </SwiperSlide>
                                                    <SwiperSlide key="heating-slide-boiler">
                                                        <Box className={Styles.sliderContainer}>
                                                            <Image
                                                                src={Boiler}
                                                                alt="Trusted Service Partner for Boiler Installation"
                                                                title='Trusted Service Partner for Boiler Installation'
                                                                sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
                                                                style={{
                                                                    width: "100%",
                                                                    height: "100%",
                                                                    aspectRatio: "1 / 1",
                                                                    objectFit: "cover",
                                                                    display: "block"
                                                                }} />
                                                            <Box p={2} className={Styles.titleContainerRed}>
                                                                <Typography variant='h3' className={`text-white ${Styles.sliderHeading}`}>Boiler</Typography>
                                                            </Box>
                                                            <Box p={4} className={Styles.overviewRed}>
                                                                <Typography gutterBottom className="text-white fs-5" style={{ fontWeight: "700" }}>Boiler</Typography>
                                                                <Typography className='text-white'>Airlinx has been offering professional boiler setup, maintenance, and repair services. Airlinx, a seasoned pioneer in the home heating sector, takes care of all your heating requirements with first-rate service at competitive prices.</Typography>
                                                                <Box mt={1}>
                                                                    <Link href="/boiler-services/" passHref legacyBehavior>
                                                                        <IconButton component="a" className='bg--red' aria-label="Learn more about Boiler" style={{ color: '#fff' }}>
                                                                            <ArrowForward />
                                                                        </IconButton>
                                                                    </Link>
                                                                </Box>
                                                            </Box>
                                                        </Box>
                                                    </SwiperSlide>
                                                    <SwiperSlide key="heating-slide-heatpump">
                                                        <Box className={Styles.sliderContainer}>
                                                            <Image
                                                                src={Heatpump}
                                                                alt="Certified Heat Pump Technician"
                                                                title='Certified Heat Pump Technician'
                                                                sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
                                                                style={{
                                                                    width: "100%",
                                                                    height: "100%",
                                                                    aspectRatio: "1 / 1",
                                                                    objectFit: "cover",
                                                                    display: "block"
                                                                }} />
                                                            <Box p={2} className={Styles.titleContainerRed}>
                                                                <Typography variant='h3' className={`text-white ${Styles.sliderHeading}`}>Heat Pump</Typography>
                                                            </Box>
                                                            <Box p={4} className={Styles.overviewRed}>
                                                                <Typography gutterBottom className="text-white fs-5" style={{ fontWeight: "700" }}>Heat Pump</Typography>
                                                                <Typography className='text-white'>Along with the manufacturer&apos;s warranty, we also provide full installation of your heat pump system with a 1-year labour warranty!</Typography>
                                                                <Box mt={1}>
                                                                    <Link href="/heat-pump/" passHref legacyBehavior>
                                                                        <IconButton component="a" className='bg--red' aria-label="Learn more about Heat Pump" style={{ color: '#fff' }}>
                                                                            <ArrowForward />
                                                                        </IconButton>
                                                                    </Link>
                                                                </Box>
                                                            </Box>
                                                        </Box>
                                                    </SwiperSlide>
                                                    <SwiperSlide key="heating-slide-fireplace">
                                                        <Box className={Styles.sliderContainer}>
                                                            <Image
                                                                src={Fireplace}
                                                                alt="Professional Fireplace Central System"
                                                                title='Professional Fireplace Central System'
                                                                sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
                                                                style={{
                                                                    width: "100%",
                                                                    height: "100%",
                                                                    aspectRatio: "1 / 1",
                                                                    objectFit: "cover",
                                                                    display: "block"
                                                                }} />
                                                            <Box p={2} className={Styles.titleContainerRed}>
                                                                <Typography variant='h3' className={`text-white ${Styles.sliderHeading}`}>Fireplace</Typography>
                                                            </Box>
                                                            <Box p={4} className={Styles.overviewRed}>
                                                                <Typography gutterBottom className="text-white fs-5" style={{ fontWeight: "700" }}>Fireplace</Typography>
                                                                <Typography className='text-white'>Installation & Replacement of Professional Gas Fireplaces for Central Home Heating Systems</Typography>
                                                                <Box mt={1}>
                                                                    <Link href="/fireplace/" passHref legacyBehavior>
                                                                        <IconButton component="a" className='bg--red' aria-label="Learn more about Fireplace" style={{ color: '#fff' }}>
                                                                            <ArrowForward />
                                                                        </IconButton>
                                                                    </Link>
                                                                </Box>
                                                            </Box>
                                                        </Box>
                                                    </SwiperSlide>
                                                </Swiper>


                                            </> : null
                                        }
                                    </Box>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </section>
        </>
    );
}

export default Service
