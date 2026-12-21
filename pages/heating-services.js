import {
  AcUnit,
  Build,
  CheckCircleOutline,
  FlashOn,
  LocalFireDepartment,
  Tune,
  Whatshot
} from '@mui/icons-material'
import {
  Box,
  Container,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { BlueFilledBtn, CommonBanner, SectionalHeading, ServiceCommonSidebar } from '../components/components'
import JsonLd from '../components/JsonLd'
import Banner from '../public/heating-service/heating-services-hero.webp'
import HeatingHomeImg from '../public/heating-service/heating-service-home.webp'
import {
  BrandSlider,
  FaqAndForm,
  FeaturedHeatingServices,
  Testimonial
} from '../sections/sections'
import HighlySkilledStyles from '../styles/HighlySkilled.module.css'

const scrollTableContainerSx = {
  borderRadius: '14px',
  border: '1px solid #e2e8f0',
  overflowX: 'auto',
  maxWidth: '100%',
  WebkitOverflowScrolling: 'touch',
  boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
  '&::-webkit-scrollbar': {
    height: '8px'
  },
  '&::-webkit-scrollbar-track': {
    backgroundColor: '#f1f5f9',
    borderRadius: '4px'
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: '#94a3b8',
    borderRadius: '4px'
  }
}

const HeatingService = () => {
  const arrayFaq = [
    {
      id: 'faq-1',
      que: 'What heating services do you offer in Burnaby, Vancouver and the North Shore?',
      ans: 'Furnace, boiler, heat pump and gas fireplace service, repair and installation, water heater service, repairs to the radiators and controls around them, and emergency heating service. We work across Vancouver, Burnaby, the North Shore and the Lower Mainland.',
      list: null
    },
    {
      id: 'faq-2',
      que: 'How do I know which heating system is right for my home?',
      ans: "It depends on your house's size, insulation, existing ducts or pipes, and whether you want cooling too. Heat pumps suit most homes here, furnaces suit homes with ducts, and boilers suit homes with radiators. We'll look at your place and recommend one.",
      list: null
    },
    {
      id: 'faq-3',
      que: 'How often should my heating system be serviced?',
      ans: "Yearly, with the fall as the sweet spot, for each system: furnace, boiler, heat pump and gas fireplace. It's the cheapest way to avoid a breakdown on the coldest night.",
      list: null
    },
    {
      id: 'faq-4',
      que: 'Do you offer emergency heating service?',
      ans: 'Yes. Our emergency heating service answers every day of the year, nights and holidays included. Call 604-363-6622. Gas smell? Leave the house and ring 911 and your gas utility before anything else.',
      list: null
    },
    {
      id: 'faq-5',
      que: 'How much does a heating service call cost?',
      ans: "It depends on the system and what it needs. We can't price a repair without seeing it, so a technician looks first and you get the price on paper before work starts. Installations are priced after a visit.",
      list: null
    },
    {
      id: 'faq-6',
      que: 'Do you offer heat pump repair as well as installation?',
      ans: 'Yes. We install heat pumps and offer heat pump service and heat pump repair service for the usual faults: no heat, icing, noises and tripped breakers.',
      list: null
    },
    {
      id: 'faq-7',
      que: 'Do you service tankless and tank water heaters?',
      ans: 'Yes. We offer service for tankless water heater units, including flushing and repair, and we can replace other water heaters too.',
      list: null
    },
    {
      id: 'faq-8',
      que: 'Can you service a gas fireplace in Vancouver?',
      ans: 'Yes. We service, repair and install gas fireplaces, including freestanding units, inserts, log sets and outdoor fireplaces, in Vancouver and across the region.',
      list: null
    },
    {
      id: 'faq-9',
      que: 'Which brands do you work on?',
      ans: "Most major brands. Lennox, Carrier, Trane, Goodman, Bryant, Keeprite, Viessmann, Navien and Rinnai are all on our list, and if yours isn't, call with the model number.",
      list: null
    },
    {
      id: 'faq-10',
      que: 'Do I need a licensed contractor for heating work in BC?',
      ans: 'For gas work, yes. It needs a licensed gas fitter and, for installations, a permit. Ask any contractor for their licence number before you hire them.',
      list: null
    }
  ]

  const testimonial = [
    {
      id: 'testimonial-1',
      text: 'The entire Airlinx Heating & Air Conditioning team has been great to work with. They protected our floors and working area throughout the day, provided a clear understanding of the work, and left the job site in the same way as they started (very clean!). We have been happy to be a customer of Airlinx.',
      customerName: 'Catherine M., Customer'
    },
    {
      id: 'testimonial-2',
      text: "I've always found their technicians are very attentive, they let me know if they see any issues or concerns about the unit. It was perfect! They were on time, very genuine & professional!",
      customerName: 'Ben Hartman, Customer'
    },
    {
      id: 'testimonial-3',
      text: 'I want to thank you for your excellent service. They answered all my questions and were very professional. He gave me peace of mind and complete comfort. I know I am in good hands with your company.',
      customerName: 'Sara, Customer'
    }
  ]

  const heatingCards = [
    {
      title: 'Furnace Services',
      desc: 'Furnace service, repair and installation for gas furnaces, from yearly checkups to replacements.',
      btnTitle: 'See Furnace Services',
      href: '/furnace/',
      Icon: Whatshot
    },
    {
      title: 'Boiler Services',
      desc: 'Repair, installation and yearly maintenance for hot water boilers, radiators and in-floor heating.',
      btnTitle: 'See Boiler Services',
      href: '/boiler-services/',
      Icon: Build
    },
    {
      title: 'Heat Pump Service',
      desc: 'Heat pump service, heat pump repair service and installation for year-round heating and cooling.',
      btnTitle: 'See Heat Pump Service',
      href: '/heat-pump/',
      Icon: AcUnit
    },
    {
      title: 'Fireplace Services',
      desc: 'Fireplace service Vancouver and Burnaby homeowners rely on: gas fireplace repair, installation, inserts, log sets and outdoor units.',
      btnTitle: 'See Fireplace Services',
      href: '/fireplace/',
      Icon: LocalFireDepartment
    },
    {
      title: 'Water Heater Service',
      desc: 'Service for tankless water heater units, plus repair and replacement of other water heaters.',
      btnTitle: 'See Tankless Water Heater Service',
      href: '/tankless-water-heaters/',
      Icon: Tune
    },
    {
      title: 'Emergency Heating Service',
      desc: "No heat? Call any hour, every day of the year, and we'll get a technician moving.",
      btnTitle: 'Call 604-363-6622',
      href: 'tel:604-363-6622',
      isTel: true,
      Icon: FlashOn
    }
  ]

  const systemGuideRows = [
    {
      system: 'Furnace',
      spot: 'Warm air from vents or registers, with a unit in a closet, basement or crawlspace',
      reason: "No heat, a blower that runs but blows cold air, a furnace that won't light, noise at start-up"
    },
    {
      system: 'Boiler',
      spot: 'Hot water to radiators, baseboards or in-floor loops, and no air from vents',
      reason: 'Cold radiators, pressure that keeps dropping, banging pipes, leaks'
    },
    {
      system: 'Heat pump',
      spot: 'A box outside your house, with indoor vents or a wall unit, that also cools',
      reason: 'Ice on the outdoor unit, no heat, tripped breakers, odd noises'
    },
    {
      system: 'Gas fireplace',
      spot: 'A glass-fronted unit, an insert or a log set that lights with a switch or remote',
      reason: "A pilot that won't stay lit, cloudy glass, a remote that doesn't respond"
    },
    {
      system: 'Water heater',
      spot: 'A tank, or a small wall-mounted tankless unit',
      reason: 'No hot water, lukewarm water, error codes, leaks'
    }
  ]

  const heatingSystemRepairItems = [
    'Radiators and baseboards that stay cold at the top, leak or make noise',
    'In-floor heating loops with cold zones',
    "Thermostats and controls that don't respond",
    'Circulator pumps and zone valves that have quit',
    'Air trapped in the system, which leaves radiators half-warm',
    'Ducts and vents that leave rooms hot or cold'
  ]

  const federalRebatePoints = [
    <>
      <strong style={{ color: 'var(--navy)' }}>Up to $10,000</strong> for eligible households with below-median incomes
    </>,
    <>
      <strong style={{ color: 'var(--navy)' }}>$2,000</strong> for other eligible households
    </>,
    <>
      Expected to <strong style={{ color: 'var(--navy)' }}>open in early 2027</strong>, and installs done from November 1, 2026, may qualify once it does
    </>,
    "The heat pump has to be on the government's list of eligible models",
    'You can sign up for updates on the Canada.ca website.'
  ]

  const bcRebatePoints = [
    <>
      <strong style={{ color: 'var(--navy)' }}>CleanBC Better Homes rebates</strong>, funded by the province with BC Hydro and FortisBC
    </>,
    <>
      <strong style={{ color: 'var(--navy)' }}>FortisBC dual fuel rebates</strong> if you pair a heat pump with a gas furnace
    </>,
    <>
      <strong style={{ color: 'var(--navy)' }}>Income-qualified programs</strong> that can cover heat pump upgrades at little or no cost for eligible households
    </>
  ]

  const rebateQualifierPoints = [
    'What you heat with now (gas, oil, electricity or wood)',
    'The type of home, since a house, a townhome and a condo can each have different rules',
    "The heat pump model, which has to meet the program's standards",
    'Your household income, for some programs',
    'The timing and the paperwork, because programs differ on what has to happen before and after the install'
  ]

  const emergencyCallSigns = [
    'You have no heat in cold weather',
    'Your boiler or furnace is leaking, banging or locking out',
    "Your heat pump has iced over and won't clear",
    "You can smell burning, or your gas fireplace won't shut off",
    'A carbon monoxide alarm goes off'
  ]

  const choosingSystemRows = [
    {
      system: 'Heat pump',
      suits: 'You want heating and cooling in one system and lower running costs',
      worthKnowing: 'Works well in our mild climate. A hybrid with a furnace adds backup'
    },
    {
      system: 'Gas furnace',
      suits: 'You have ducts already and want strong, fast heat',
      worthKnowing: 'Needs a vent and a gas line. Pair it with an AC if you want cooling'
    },
    {
      system: 'Boiler',
      suits: 'You like radiators, baseboards or in-floor heat',
      worthKnowing: "Quiet, even warmth. Doesn't use ducts, so there's no cooling unless you add it"
    },
    {
      system: 'Gas fireplace',
      suits: 'You want a warm focal point and extra heat in one room',
      worthKnowing: 'A top-up, not your main heating in most homes'
    }
  ]

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Heating Services',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Airlinx Heating, Cooling & Plumbing Ltd.',
      image: 'https://airlinxheating.ca/heating-service/heating-service-home.webp',
      '@id': 'https://airlinxheating.ca/heating-services/',
      url: 'https://airlinxheating.ca/heating-services/',
      telephone: '+1-604-363-6622',
      priceRange: '$$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '201-3701 Hastings St',
        addressLocality: 'Burnaby',
        addressRegion: 'British Columbia',
        postalCode: 'V5C 2H6',
        addressCountry: 'CA'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 49.2803767,
        longitude: -123.0098237
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        opens: '00:00',
        closes: '23:59'
      },
      sameAs: [
        'https://www.facebook.com/profile.php?id=100088431184715',
        'https://twitter.com/BaymanShawqi',
        'https://www.pinterest.com.au/airlinxheating/'
      ]
    }
  }

  return (
    <>
      <Head>
        <title>Heating Services Burnaby, Vancouver &amp; North Shore | Airlinx</title>
        <meta
          name="description"
          content="Need heating services? Airlinx Heating repairs, installs and services furnaces, boilers, heat pumps and gas fireplaces in Metro Vancouver. 604-363-6622"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://airlinxheating.ca/heating-services/" />
      </Head>

      <JsonLd faqArr={arrayFaq} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema)
        }}
      />

      <main>
        {/* H1 BANNER */}
        <CommonBanner
          bg={Banner}
          bgPosition={{ xs: '75% center', md: 'right top' }}
          desktopBgPosition="right top"
          mobileOverlay="linear-gradient(rgba(0, 0, 0, 0.56), rgba(0, 0, 0, 0.56))"
          desktopOverlay="linear-gradient(to right, rgba(0, 0, 0, 0.76) 0%, rgba(0, 0, 0, 0.54) 48%, rgba(0, 0, 0, 0.16) 85%)"
          title={
            <Box
              component="span"
              sx={{
                display: 'block',
                maxWidth: { xs: '100%', md: '800px', lg: '1080px' },
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.85)'
              }}
            >
              Heating Services in Vancouver, Burnaby &amp; the North Shore
            </Box>
          }
          color="#fff"
          variant="h1"
        />

        {/* SECTION 1: Intro + Home Heating Service Image + Services Sidebar */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#ffffff' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Grid container spacing={5}>
                  <Grid item xs={12} lg={8}>
                    <Grid container spacing={3.5} alignItems="center">
                      <Grid item xs={12} md={5}>
                        <Box
                          sx={{
                            borderRadius: '14px',
                            overflow: 'hidden',
                            boxShadow: '0 8px 28px rgba(0,0,0,0.08)'
                          }}
                        >
                          <Image
                            src={HeatingHomeImg}
                            alt="Airlinx Heating, Cooling & Plumbing Ltd. technician providing heating service in a Metro Vancouver home"
                            title="Residential Heating Service Inspection"
                            priority
                            style={{
                              width: '100%',
                              height: 'auto',
                              display: 'block'
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={7}>
                        <SectionalHeading
                          simpletext="Heating Solutions in Burnaby and Across Metro Vancouver"
                          variant="h2"
                        />
                        <Typography className="para" sx={{ mt: 2, fontSize: '1.03rem !important', lineHeight: 1.8 }}>
                          When the heat is off, you want one number to call. Airlinx Heating, Cooling &amp; Plumbing Ltd. provides heating service for homes and businesses across{' '}
                          <Link href="/vancouver/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                            Vancouver
                          </Link>
                          , Burnaby, the North Shore and the rest of the Lower Mainland: furnaces, boilers, heat pumps, fireplaces and the water heaters that sit alongside them. We repair, install and maintain all of them.
                        </Typography>
                      </Grid>
                    </Grid>

                    <Typography className="para" sx={{ mt: 2.5, fontSize: '1.03rem !important', lineHeight: 1.8 }}>
                      Our head office is in Burnaby, close to the centre of the region, so the heating service Burnaby customers get from us is the same one we deliver in Vancouver or on the North Shore. If you&apos;re looking for{' '}
                      <Link href="/burnaby/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                        heating solutions in Burnaby
                      </Link>
                      , or anywhere nearby, we start with a visit, a straight answer and a written price.
                    </Typography>
                    <Typography className="para" sx={{ mt: 1.5, fontSize: '1.03rem !important', lineHeight: 1.8 }}>
                      Not sure which service you need? Call and tell us what&apos;s going on.
                    </Typography>
                    <Box mt={3} sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                      <BlueFilledBtn navlink={true} btnlink="/contact-us/" btnTitle="Book Heating Service" />
                      <BlueFilledBtn anchor={true} btnlink="tel:604-363-6622" btnTitle="Call 604-363-6622" />
                    </Box>
                  </Grid>

                  <Grid item xs={12} lg={4} sx={{ display: { xs: 'none', lg: 'block' } }}>
                    <ServiceCommonSidebar />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 2: Our Heating Services */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 3, md: 4 }}>
                  <SectionalHeading simpletext="Our Heating Services" variant="h2" />
                </Box>

                <Grid
                  container
                  spacing={3}
                  alignItems="stretch"
                  sx={{
                    '& .blueFilledBtn': {
                      fontSize: { xs: '0.78rem !important', md: '0.72rem !important', lg: '0.82rem !important' },
                      lineHeight: '1.35 !important',
                      padding: { xs: '0.45rem 0.9rem !important', md: '0.4rem 0.8rem !important', lg: '0.5rem 1rem !important' },
                      letterSpacing: { md: '0.01em !important', lg: '0.02857em' },
                    },
                  }}
                >
                  {heatingCards.map((card, idx) => (
                    <Grid item xs={12} sm={6} md={4} key={idx}>
                      <Box
                        sx={{
                          height: '100%',
                          p: { xs: 3, md: 2.75, lg: 3.5 },
                          backgroundColor: '#ffffff',
                          borderRadius: '16px',
                          border: '1px solid #e2e8f0',
                          borderTop: '4px solid var(--blue)',
                          boxShadow: '0 4px 18px rgba(0,0,0,0.03)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 26px rgba(19, 148, 205, 0.1)'
                          }
                        }}
                      >
                        <Box>
                          <Box
                            sx={{
                              width: 48,
                              height: 48,
                              borderRadius: '12px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: 'rgba(19, 148, 205, 0.08)',
                              color: 'var(--blue)',
                              mb: 2
                            }}
                          >
                            <card.Icon sx={{ fontSize: 26 }} />
                          </Box>
                          <Typography
                            component="h3"
                            variant="h3"
                            sx={{
                              fontSize: '1.2rem',
                              fontWeight: 700,
                              color: 'var(--navy)',
                              mb: 1.25,
                              lineHeight: 1.35
                            }}
                          >
                            {card.title}
                          </Typography>
                          <Typography className="para" sx={{ fontSize: '0.96rem !important', lineHeight: 1.7, color: '#555', mb: 2.5 }}>
                            {card.desc}
                          </Typography>
                        </Box>
                        <Box>
                          <BlueFilledBtn
                            navlink={!card.isTel}
                            anchor={Boolean(card.isTel)}
                            btnlink={card.href}
                            btnTitle={card.btnTitle}
                          />
                        </Box>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Typography className="para" sx={{ mt: 3.5, fontSize: '1.03rem !important', lineHeight: 1.8 }}>
                  Need heating for a shop, office or building? See our{' '}
                  <Link href="/commercial-hvac/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                    commercial HVAC services
                  </Link>
                  .
                </Typography>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 3: Which Heating System Do You Have? + Equipment Details */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#ffffff' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 2.5, md: 3.5 }}>
                  <SectionalHeading simpletext="Which Heating System Do You Have?" variant="h2" />
                  <Typography className="para" sx={{ mt: 1.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    It helps us to know what you&apos;re heating with, because it tells us which technician and which parts to send. Here&apos;s a quick guide:
                  </Typography>
                </Box>

                <TableContainer component={Paper} elevation={0} sx={scrollTableContainerSx}>
                  <Table
                    sx={{
                      width: '100%',
                      minWidth: { xs: '620px', md: '100%' },
                      tableLayout: 'auto'
                    }}
                    aria-label="heating system identification guide"
                  >
                    <TableHead sx={{ backgroundColor: 'var(--navy)' }}>
                      <TableRow>
                        <TableCell
                          sx={{
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: { xs: '0.92rem', sm: '1.05rem' },
                            py: { xs: 1.5, sm: 2 },
                            px: { xs: 1.5, sm: 2.5 },
                            width: { xs: '20%', md: '18%' }
                          }}
                        >
                          What you have
                        </TableCell>
                        <TableCell
                          sx={{
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: { xs: '0.92rem', sm: '1.05rem' },
                            py: { xs: 1.5, sm: 2 },
                            px: { xs: 1.5, sm: 2.5 },
                            width: { xs: '40%', md: '41%' }
                          }}
                        >
                          How to spot it
                        </TableCell>
                        <TableCell
                          sx={{
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: { xs: '0.92rem', sm: '1.05rem' },
                            py: { xs: 1.5, sm: 2 },
                            px: { xs: 1.5, sm: 2.5 },
                            width: { xs: '40%', md: '41%' }
                          }}
                        >
                          Why people usually call
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {systemGuideRows.map((row, idx) => (
                        <TableRow
                          key={idx}
                          sx={{
                            backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f8fafc',
                            '&:last-child td, &:last-child th': { border: 0 },
                            '&:hover': { backgroundColor: 'rgba(19, 148, 205, 0.04)' }
                          }}
                        >
                          <TableCell
                            sx={{
                              color: 'var(--navy)',
                              fontWeight: 700,
                              fontSize: { xs: '0.9rem', sm: '0.98rem' },
                              py: { xs: 1.5, sm: 2 },
                              px: { xs: 1.5, sm: 2.5 }
                            }}
                          >
                            {row.system}
                          </TableCell>
                          <TableCell
                            sx={{
                              color: '#333',
                              fontSize: { xs: '0.88rem', sm: '0.96rem' },
                              py: { xs: 1.5, sm: 2 },
                              px: { xs: 1.5, sm: 2.5 },
                              lineHeight: 1.55
                            }}
                          >
                            {row.spot}
                          </TableCell>
                          <TableCell
                            sx={{
                              color: '#555',
                              fontSize: { xs: '0.88rem', sm: '0.96rem' },
                              py: { xs: 1.5, sm: 2 },
                              px: { xs: 1.5, sm: 2.5 },
                              lineHeight: 1.55
                            }}
                          >
                            {row.reason}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                <Typography className="para" sx={{ mt: 2.5, mb: 4, fontSize: '1.02rem !important', lineHeight: 1.8 }}>
                  Still not sure? Send us a photo of the unit or its label, and we&apos;ll identify it.
                </Typography>

                {/* Furnace, Boilers, Heat Pumps */}
                <Grid container spacing={3.5}>
                  <Grid item xs={12} lg={4}>
                    <Box
                      sx={{
                        height: '100%',
                        p: { xs: 3, sm: 3.5 },
                        backgroundColor: '#f8fafc',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0'
                      }}
                    >
                      <Typography variant="h3" sx={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--navy)', mb: 2 }}>
                        Furnace Services and Furnace Service
                      </Typography>
                      <Typography className="para" sx={{ fontSize: '1rem !important', lineHeight: 1.8, m: 0 }}>
                        Furnaces are the most common heating system in the area, and they work hardest from October to March. Our furnace services cover repair, installation and replacement. A yearly furnace service in the fall is what stops most no-heat calls in January: we clean the burners, test the safety controls, inspect the heat exchanger, check the blower and look over the venting.
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12} lg={4}>
                    <Box
                      sx={{
                        height: '100%',
                        p: { xs: 3, sm: 3.5 },
                        backgroundColor: '#f8fafc',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0'
                      }}
                    >
                      <Typography variant="h3" sx={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--navy)', mb: 2 }}>
                        Boiler Services
                      </Typography>
                      <Typography className="para" sx={{ fontSize: '1rem !important', lineHeight: 1.8, mb: 2 }}>
                        If your home has radiators, baseboards or in-floor heating, there&apos;s a boiler behind them. Our boiler services cover repairs when it stops, installation when it&apos;s time for a new one, and yearly maintenance to avoid the first two.
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                        <Typography className="para" sx={{ fontSize: '0.98rem !important', m: 0 }}>
                          <strong>Repair:</strong>{' '}
                          <Link href="/boiler-repair/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                            Boiler repair
                          </Link>
                        </Typography>
                        <Typography className="para" sx={{ fontSize: '0.98rem !important', m: 0 }}>
                          <strong>Installation:</strong>{' '}
                          <Link href="/boilers-installation/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                            Boiler installation
                          </Link>
                        </Typography>
                        <Typography className="para" sx={{ fontSize: '0.98rem !important', m: 0 }}>
                          <strong>Yearly service:</strong>{' '}
                          <Link href="/boilers-maintenance/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                            Boiler maintenance
                          </Link>
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} lg={4}>
                    <Box
                      sx={{
                        height: '100%',
                        p: { xs: 3, sm: 3.5 },
                        backgroundColor: '#f8fafc',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0'
                      }}
                    >
                      <Typography variant="h3" sx={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--navy)', mb: 2 }}>
                        Heat Pump Service and Installation
                      </Typography>
                      <Typography className="para" sx={{ fontSize: '1rem !important', lineHeight: 1.8, mb: 1.5 }}>
                        A heat pump heats your home in winter and cools it in summer, and it can use less energy than older systems. Our team does heat pump installation, heat pump service and maintenance, and heat pump repair service for ducted, ductless and hybrid systems.
                      </Typography>
                      <Typography className="para" sx={{ fontSize: '1rem !important', lineHeight: 1.8, m: 0 }}>
                        Already have one? A yearly heat pump service keeps it efficient. If yours has stopped, our heat pump repair service covers the usual faults: icing, no heat, noises and tripped breakers.
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 4: Heat Pump Rebates in Canada: Federal and BC Programs */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 3, md: 4 }}>
                  <SectionalHeading
                    simpletext="Heat Pump Rebates in Canada: Federal and BC Programs"
                    variant="h2"
                  />
                  <Typography className="para" sx={{ mt: 2, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    Thinking about a heat pump? Money may be available, and the rules are changing fast. Here&apos;s where things stand.
                  </Typography>
                </Box>

                <Grid container spacing={3.5}>
                  <Grid item xs={12} lg={4}>
                    <Box
                      sx={{
                        height: '100%',
                        p: { xs: 3, sm: 3.5 },
                        backgroundColor: '#ffffff',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0',
                        borderTop: '4px solid var(--blue)',
                        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
                      }}
                    >
                      <Typography variant="h3" sx={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--navy)', mb: 2 }}>
                        Federal: the National Heat Pump Rebate
                      </Typography>
                      <Typography className="para" sx={{ fontSize: '0.96rem !important', lineHeight: 1.7, mb: 2 }}>
                        The Government of Canada announced a new National Heat Pump Rebate in October 2026. It&apos;s meant to help eligible homeowners across the country switch to an electric cold-climate heat pump:
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                        {federalRebatePoints.map((pt, idx) => (
                          <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                            <CheckCircleOutline sx={{ color: 'var(--blue)', fontSize: '1.2rem', mt: '3px', flexShrink: 0 }} />
                            <Typography className="para" sx={{ fontSize: '0.94rem !important', lineHeight: 1.6, m: 0 }}>
                              {pt}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} lg={4}>
                    <Box
                      sx={{
                        height: '100%',
                        p: { xs: 3, sm: 3.5 },
                        backgroundColor: '#ffffff',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0',
                        borderTop: '4px solid var(--navy)',
                        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
                      }}
                    >
                      <Typography variant="h3" sx={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--navy)', mb: 2 }}>
                        In BC: provincial and utility programs
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        {bcRebatePoints.map((pt, idx) => (
                          <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                            <CheckCircleOutline sx={{ color: 'var(--blue)', fontSize: '1.2rem', mt: '3px', flexShrink: 0 }} />
                            <Typography className="para" sx={{ fontSize: '0.95rem !important', lineHeight: 1.65, m: 0 }}>
                              {pt}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} lg={4}>
                    <Box
                      sx={{
                        height: '100%',
                        p: { xs: 3, sm: 3.5 },
                        backgroundColor: '#ffffff',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0',
                        borderTop: '4px solid var(--blue)',
                        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
                      }}
                    >
                      <Typography variant="h3" sx={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--navy)', mb: 2 }}>
                        What usually decides if you qualify
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                        {rebateQualifierPoints.map((pt, idx) => (
                          <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                            <CheckCircleOutline sx={{ color: 'var(--blue)', fontSize: '1.2rem', mt: '3px', flexShrink: 0 }} />
                            <Typography className="para" sx={{ fontSize: '0.94rem !important', lineHeight: 1.6, m: 0 }}>
                              {pt}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Grid>
                </Grid>

                <Box
                  mt={4}
                  p={{ xs: 2.5, sm: 3.5 }}
                  sx={{
                    backgroundColor: '#ffffff',
                    borderRadius: '14px',
                    border: '1px solid #e2e8f0',
                    borderLeft: '5px solid var(--blue)'
                  }}
                >
                  <Typography className="para" sx={{ fontSize: '1rem !important', lineHeight: 1.8, mb: 1.5 }}>
                    Programs change often, and the rules on combining them differ, so check the official pages before you apply. For how it works in practice, see our{' '}
                    <Link href="/heat-pump-rebate/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                      heat pump rebate page
                    </Link>
                    .
                  </Typography>
                  <Typography className="para" sx={{ fontSize: '1rem !important', lineHeight: 1.8, m: 0 }}>
                    <strong style={{ color: 'var(--navy)' }}>How we help:</strong> We will talk through which programs may fit your home before you decide. Keep your quote, your invoice and the heat pump&apos;s model and serial numbers, since most programs ask for them.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 5: Heating System Repair Service */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#ffffff' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box
                  p={{ xs: 3, sm: 4, md: 5 }}
                  sx={{
                    backgroundColor: '#f8fafc',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    borderTop: '5px solid var(--blue)'
                  }}
                >
                  <Typography variant="h3" sx={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--navy)', mb: 2 }}>
                    Heating System Repair Service
                  </Typography>
                  <Typography className="para" sx={{ fontSize: '1.05rem !important', lineHeight: 1.8, mb: 2.5 }}>
                    Not every problem is the furnace, boiler or heat pump. Our heating system repair service also covers the parts around them:
                  </Typography>
                  <Grid container spacing={2} sx={{ mb: 2.5 }}>
                    {heatingSystemRepairItems.map((item, idx) => (
                      <Grid item xs={12} sm={6} key={idx}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                          <CheckCircleOutline sx={{ color: 'var(--blue)', fontSize: '1.25rem', mt: '3px', flexShrink: 0 }} />
                          <Typography className="para" sx={{ fontSize: '0.98rem !important', lineHeight: 1.65, m: 0 }}>
                            {item}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                  <Typography className="para" sx={{ fontSize: '1.02rem !important', fontWeight: 600, color: 'var(--navy)', m: 0 }}>
                    Call us with what you&apos;re seeing, and we&apos;ll tell you which service fits.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 6: Emergency Heating Service Across Vancouver, the Lower Mainland and the North Shore */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#ffffff' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box
                  p={{ xs: 3, sm: 4, md: 5 }}
                  sx={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    borderTop: '5px solid var(--navy)',
                    boxShadow: '0 6px 24px rgba(0,0,0,0.04)'
                  }}
                >
                  <SectionalHeading
                    simpletext="Emergency Heating Service Across Vancouver, the Lower Mainland and the North Shore"
                    variant="h2"
                  />
                  <Typography className="para" sx={{ mt: 2, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    A cold house at 2 a.m. is not a problem for tomorrow. Our emergency heating service takes calls around the clock, every day of the year, and our 24h emergency heating service covers furnaces, boilers, heat pumps and gas fireplaces. Whether you&apos;re in Vancouver, on the North Shore, in Burnaby or further out in the Lower Mainland, one call reaches us.
                  </Typography>
                  <Typography className="para" sx={{ mt: 1.5, fontWeight: 600, color: 'var(--navy)', fontSize: '1.02rem !important' }}>
                    Call us right away if:
                  </Typography>

                  <Grid container spacing={2} sx={{ mt: 0.5 }}>
                    {emergencyCallSigns.map((sign, idx) => (
                      <Grid item xs={12} sm={6} key={idx}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                          <CheckCircleOutline sx={{ color: 'var(--blue)', fontSize: '1.25rem', mt: '3px', flexShrink: 0 }} />
                          <Typography className="para" sx={{ fontSize: '0.97rem !important', lineHeight: 1.6, m: 0 }}>
                            {sign}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>

                  <Box
                    mt={3}
                    p={{ xs: 2.25, sm: 2.75 }}
                    sx={{
                      backgroundColor: '#eff6ff',
                      borderRadius: '12px',
                      borderLeft: '5px solid var(--navy)'
                    }}
                  >
                    <Typography sx={{ color: 'var(--navy)', fontWeight: 700, fontSize: '1rem', lineHeight: 1.65, m: 0 }}>
                      Gas smell or a carbon monoxide alarm? Don&apos;t investigate. Walk everyone out, call 911 and your gas utility, and phone us once you&apos;re safe.
                    </Typography>
                  </Box>

                  <Typography className="para" sx={{ mt: 2.5, fontSize: '1.02rem !important', lineHeight: 1.8 }}>
                    <strong style={{ color: 'var(--navy)' }}>What helps when you call:</strong> the address, what the system is (furnace, boiler, heat pump) and what it&apos;s doing. That lets us send the right technician with the right parts.
                  </Typography>

                  <Box mt={3} sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <BlueFilledBtn anchor={true} btnlink="tel:604-363-6622" btnTitle="Call 604-363-6622 Now" />
                    <BlueFilledBtn navlink={true} btnlink="/emergency/" btnTitle="Book Online" />
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 6: Choosing a Heating System for a Metro Vancouver Home */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 2.5, md: 3 }}>
                  <SectionalHeading
                    simpletext="Choosing a Heating System for a Metro Vancouver Home"
                    variant="h2"
                  />
                  <Typography className="para" sx={{ mt: 1.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    Our winters are wet and mild more than they are brutal, and that changes which system makes sense. A short guide:
                  </Typography>
                </Box>

                <TableContainer component={Paper} elevation={0} sx={scrollTableContainerSx}>
                  <Table
                    sx={{
                      width: '100%',
                      minWidth: { xs: '600px', md: '100%' },
                      tableLayout: 'auto'
                    }}
                    aria-label="choosing a heating system for metro vancouver"
                  >
                    <TableHead sx={{ backgroundColor: 'var(--navy)' }}>
                      <TableRow>
                        <TableCell
                          sx={{
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: { xs: '0.92rem', sm: '1.05rem' },
                            py: { xs: 1.5, sm: 2 },
                            px: { xs: 1.5, sm: 2.5 },
                            width: { xs: '22%', md: '20%' }
                          }}
                        >
                          System
                        </TableCell>
                        <TableCell
                          sx={{
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: { xs: '0.92rem', sm: '1.05rem' },
                            py: { xs: 1.5, sm: 2 },
                            px: { xs: 1.5, sm: 2.5 },
                            width: { xs: '39%', md: '40%' }
                          }}
                        >
                          It suits you if…
                        </TableCell>
                        <TableCell
                          sx={{
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: { xs: '0.92rem', sm: '1.05rem' },
                            py: { xs: 1.5, sm: 2 },
                            px: { xs: 1.5, sm: 2.5 },
                            width: { xs: '39%', md: '40%' }
                          }}
                        >
                          Worth knowing
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {choosingSystemRows.map((row, idx) => (
                        <TableRow
                          key={idx}
                          sx={{
                            backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f8fafc',
                            '&:last-child td, &:last-child th': { border: 0 },
                            '&:hover': { backgroundColor: 'rgba(19, 148, 205, 0.04)' }
                          }}
                        >
                          <TableCell
                            sx={{
                              color: 'var(--navy)',
                              fontWeight: 700,
                              fontSize: { xs: '0.9rem', sm: '0.98rem' },
                              py: { xs: 1.5, sm: 2 },
                              px: { xs: 1.5, sm: 2.5 }
                            }}
                          >
                            {row.system}
                          </TableCell>
                          <TableCell
                            sx={{
                              color: '#333',
                              fontSize: { xs: '0.88rem', sm: '0.96rem' },
                              py: { xs: 1.5, sm: 2 },
                              px: { xs: 1.5, sm: 2.5 },
                              lineHeight: 1.55
                            }}
                          >
                            {row.suits}
                          </TableCell>
                          <TableCell
                            sx={{
                              color: '#555',
                              fontSize: { xs: '0.88rem', sm: '0.96rem' },
                              py: { xs: 1.5, sm: 2 },
                              px: { xs: 1.5, sm: 2.5 },
                              lineHeight: 1.55
                            }}
                          >
                            {row.worthKnowing}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                <Box mt={3.5}>
                  <Typography className="para" sx={{ fontSize: '1.02rem !important', lineHeight: 1.8 }}>
                    Not sure which fits your house? We&apos;ll look at its size, insulation and existing equipment, and tell you honestly whether that&apos;s a service, a repair or an upgrade.
                  </Typography>
                  <Typography className="para" sx={{ mt: 1.5, fontSize: '1.02rem !important', lineHeight: 1.8 }}>
                    For rebates, see our{' '}
                    <Link href="/rebates-and-promotions/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                      rebates and promotions page
                    </Link>
                    , and for payment options, our{' '}
                    <Link href="/financing-option/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                      financing page
                    </Link>
                    .
                  </Typography>
                  <Box mt={3}>
                    <BlueFilledBtn navlink={true} btnlink="/contact-us/" btnTitle="Get a Free Heating Quote" />
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION: FEATURED HEATING SERVICES */}
        <FeaturedHeatingServices
          title="Explore Our Heating Pages"
          subTitle="Furnace, Boiler, Heat Pump and Fireplace Service in Burnaby and Vancouver"
          bannerText="No Heat? Call for Emergency Heating Service, Any Hour."
          btnTitle="Book Heating Service"
          btnLink="/contact-us/"
          balancedLogos={true}
        />

        {/* SECTION: Heating Technicians Who Find the Real Problem */}
        <section className={`${HighlySkilledStyles.HighlySkilled} mt-3`}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} sm={10} md={9} lg={8} className="mx-auto">
                <Box py={5}>
                  <SectionalHeading
                    simpletext="Heating Technicians Who Find the Real Problem"
                    variant="h2"
                    align="center"
                  />
                  <Box mt={3}>
                    <Typography align="center" className="para">
                      A heating system that keeps cutting out usually has one root cause, and replacing parts until it stops isn&apos;t how you find it. Our technicians test the system, show you what they found and quote the fix before they start. If it isn&apos;t worth repairing, we&apos;ll say so.
                    </Typography>
                    <Typography align="center" className="para" sx={{ mt: 1.5 }}>
                      Gas and heat are not areas for guesswork. Licensed gas fitters handle the gas side of every furnace, boiler and fireplace job, and we recommend a working carbon monoxide alarm on every level of the home. We would also like you to check the licence number of any technician who works on your gas appliances.
                    </Typography>
                    <Typography align="center" className="para" sx={{ mt: 1.5 }}>
                      Two decades-plus in the trade, and the{' '}
                      <Link href="/emergency/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                        emergency line
                      </Link>{' '}
                      still rings through to a person. Call 604-363-6622.
                    </Typography>
                  </Box>
                  <Box mt={4} className="d-flex justify-content-center">
                    <BlueFilledBtn navlink={true} btnTitle="Learn More About Us" btnlink="/about-us/" />
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION: What Our Heating Customers Say */}
        <Testimonial
          title="What Our Heating Customers Say"
          testimonialArr={testimonial}
        />

        {/* Google Reviews CTA */}
        <Box sx={{ py: { xs: 3, md: 4 }, display: 'flex', justifyContent: 'center', backgroundColor: '#ffffff' }}>
          <BlueFilledBtn
            anchor={true}
            btnlink="https://g.page/r/CdlSgou1yAB-EB0/review"
            btnTitle="Read our Google reviews"
            target="_blank"
            rel="noopener noreferrer"
          />
        </Box>

        {/* SECTION: Heating Service FAQs and Quote Form */}
        <FaqAndForm
          faq={true}
          faqSimpleTitle="Heating Service FAQs"
          faqVariant="h2"
          faqtitleAlign="center"
          faqArr={arrayFaq}
          form={true}
          formBlackTitle="Get a Free"
          formBlueTitle="Quote"
          formVariant="h2"
          formtitleAlign="center"
        />

        {/* Brand Slider */}
        <BrandSlider />
      </main>
    </>
  )
}

export default HeatingService
