import {
  Autorenew,
  Build,
  CheckCircleOutline,
  FlashOn,
  Handyman,
  Tune
} from '@mui/icons-material'
import {
  Box,
  Container,
  Grid,
  Typography
} from '@mui/material'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { BlueFilledBtn, CommonBanner, SectionalHeading, ServiceCommonSidebar } from '../components/components'
import JsonLd from '../components/JsonLd'
import Banner from '../public/commercialHVAC/commercial-hvac-hero.webp'
import CommercialRTUImg from '../public/commercialHVAC/commercial-rooftop-service.webp'
import {
  BrandSlider,
  FaqAndForm,
  FeaturedHeatingServices,
  Testimonial
} from '../sections/sections'
import HighlySkilledStyles from '../styles/HighlySkilled.module.css'

const CommercialHVAC = () => {
  const arrayFaq = [
    {
      id: 'faq-1',
      que: 'What commercial HVAC services do you offer?',
      ans: 'Maintenance, repair, emergency service, installation and replacement, and upgrades for businesses and property managers across Vancouver, Burnaby, the North Shore and the Lower Mainland.',
      list: null
    },
    {
      id: 'faq-2',
      que: 'Do you offer commercial HVAC services in Vancouver and on the North Shore?',
      ans: "Yes. Our crews serve commercial customers in Vancouver, North and West Vancouver, Burnaby, New Westminster, Coquitlam, Port Moody, Richmond, Tsawwassen, White Rock, Maple Ridge and Pitt Meadows. The office is in Burnaby, but the work isn't limited to it.",
      list: null
    },
    {
      id: 'faq-3',
      que: 'How often should commercial HVAC be serviced?',
      ans: (
        <>
          <strong>Twice a year</strong> suits most buildings, in spring before cooling season and in fall before heating season. Kitchens and heavily used spaces can need more. Regular visits catch worn parts before they cause a breakdown.
        </>
      ),
      schemaAns: 'Twice a year suits most buildings, in spring before cooling season and in fall before heating season. Kitchens and heavily used spaces can need more. Regular visits catch worn parts before they cause a breakdown.',
      list: null
    },
    {
      id: 'faq-4',
      que: 'What do commercial HVAC maintenance services include?',
      ans: 'Filters, coils and drains cleaned, belts and motors checked, refrigerant and electrical tested, heating sections and boilers inspected, controls and safety devices tested, and a written report of what we found.',
      list: null
    },
    {
      id: 'faq-5',
      que: 'Do you offer commercial emergency HVAC service?',
      ans: 'Yes. Our line takes calls around the clock, every day. Phone 604-363-6622 with the address and a short description of the fault. If you smell gas or see smoke, get out and call 911 first.',
      list: null
    },
    {
      id: 'faq-6',
      que: 'How much does commercial HVAC service cost?',
      ans: "It depends on the type and number of units, how easy they are to reach and what work is needed, so we can't give a fair price without seeing the building. We visit, then send a written quote before any work begins.",
      list: null
    },
    {
      id: 'faq-7',
      que: 'What types of commercial equipment do you work on?',
      ans: 'Rooftop units, split systems and heat pumps, boilers, furnaces and unit heaters, chillers and cooling towers, ventilation and exhaust fans, and the ductwork and controls that go with them. If you have something unusual, call and ask.',
      list: null
    },
    {
      id: 'faq-8',
      que: 'Can you work outside business hours?',
      ans: "Where possible, yes. We plan routine work for quiet times so your customers and staff aren't disrupted, and emergency calls are handled whenever they happen.",
      list: null
    },
    {
      id: 'faq-9',
      que: 'Do you offer scheduled maintenance plans?',
      ans: (
        <>
          Yes. We can set up visits <strong>twice a year</strong>, or on another schedule that suits your building, and give you a written report after each one.
        </>
      ),
      schemaAns: 'Yes. We can set up visits twice a year, or on another schedule that suits your building, and give you a written report after each one.',
      list: null
    },
    {
      id: 'faq-10',
      que: "What's the difference between commercial and residential HVAC?",
      ans: 'Commercial systems are larger, run for longer hours and often sit on roofs or in mechanical rooms. A breakdown also costs a business trading time, so response and planning matter more. We work on both, with technicians who know the difference.',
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

  const coreServices = [
    {
      title: 'Commercial HVAC Maintenance Services',
      desc: 'Scheduled checks that catch worn parts before they stop your system. One-off visits or a regular maintenance plan.',
      Icon: Tune,
      gridMd: 4
    },
    {
      title: 'Commercial HVAC Repair',
      desc: 'Rooftop units, split systems, boilers, fans and controls. We find the fault, quote it and fix it.',
      Icon: Handyman,
      gridMd: 4
    },
    {
      title: 'Commercial Emergency HVAC Service',
      desc: "No heat, no cooling, or a failure that's closing your doors. Call any hour, every day of the year.",
      Icon: FlashOn,
      gridMd: 4
    },
    {
      title: 'Installation and Replacement',
      desc: 'New systems and replacement units sized for your space, planned around your trading hours.',
      Icon: Build,
      gridMd: 6
    },
    {
      title: 'Upgrades and Controls',
      desc: 'Newer, more efficient equipment and better controls for comfort and lower running costs.',
      Icon: Autorenew,
      gridMd: 6
    }
  ]

  const equipmentList = [
    {
      title: 'Rooftop units.',
      desc: 'Heating, cooling and ventilation in one package on the roof.'
    },
    {
      title: 'Split systems and heat pumps.',
      desc: 'Indoor and outdoor units for smaller spaces and tenant suites.'
    },
    {
      title: 'Commercial boilers.',
      desc: (
        <>
          Hot water boilers for heating larger buildings. See our{' '}
          <Link href="/boiler-services/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
            boiler services
          </Link>
          .
        </>
      )
    },
    {
      title: 'Furnaces and unit heaters.',
      desc: 'For shops, warehouses and workshops.'
    },
    {
      title: 'Chillers and cooling towers.',
      desc: 'For larger buildings with central cooling.'
    },
    {
      title: 'Ventilation, make-up air and exhaust fans.',
      desc: 'Fresh air and extraction, important in kitchens and workshops.'
    },
    {
      title: 'Ductwork and controls.',
      desc: 'Thermostats, zoning and building controls.'
    }
  ]

  const sectorsWeServe = [
    {
      title: 'Offices and professional suites.',
      desc: 'Steady comfort for staff and visitors, quiet equipment, and split systems for smaller tenant suites.'
    },
    {
      title: 'Shops and restaurants.',
      desc: 'Ventilation, make-up air and cooling that cope with doors opening and kitchens running.'
    },
    {
      title: 'Medical, dental and wellness clinics.',
      desc: 'Stable temperatures and fresh air, with as little downtime as possible.'
    },
    {
      title: 'Warehouses and workshops.',
      desc: 'Unit heaters, exhaust and rooftop units for big, open spaces.'
    },
    {
      title: 'Strata and multi-unit buildings.',
      desc: 'Boilers, common-area heating and cooling, and rooftop equipment.'
    },
    {
      title: 'Property managers with several buildings.',
      desc: 'One contact, one schedule, and a written report for each property.'
    }
  ]

  const whyChoosePoints = [
    {
      title: 'Licensed and insured.',
      desc: 'Gas and refrigerant work handled by qualified technicians.'
    },
    {
      title: 'Emergency cover every day of the year.',
      desc: 'Evenings, weekends and holidays included.'
    },
    {
      title: 'Written quotes before work starts.',
      desc: 'You approve the price, and there are no hidden charges.'
    },
    {
      title: 'Work planned around your business.',
      desc: 'We schedule routine jobs outside your busy hours where possible.'
    },
    {
      title: 'Straight advice.',
      desc: "We'll say when a repair makes sense and when replacement is the better value."
    },
    {
      title: 'A written report after every visit,',
      desc: 'so you have a record for your files, your landlord or your insurer.'
    }
  ]

  const maintenanceVisitIncludes = [
    'Filters changed or cleaned',
    'Coils, drain pans and condensate lines cleaned',
    'Belts, bearings and fan motors checked',
    'Refrigerant levels and electrical connections tested',
    'Heating sections, burners and boilers inspected and tested',
    'Thermostats and controls checked',
    'Safety devices tested',
    'A written report listing what we found and what to plan for'
  ]

  const maintenanceBenefits = [
    {
      title: 'Fewer emergency calls.',
      desc: 'Most breakdowns start as something a visit would have caught.'
    },
    {
      title: 'Lower energy bills.',
      desc: 'Clean, tuned equipment uses less power.'
    },
    {
      title: 'Longer equipment life.',
      desc: "Rooftop units and boilers last longer when they're looked after."
    },
    {
      title: 'A record.',
      desc: 'Landlords, insurers and manufacturers often want service records.'
    }
  ]

  const emergencySigns = [
    'No heat in winter, or no cooling during a hot spell',
    'A rooftop unit that has stopped or is making grinding or banging noises',
    'A boiler that has locked out or is leaking',
    'Water leaking from a unit onto the ceiling or floor',
    'A burning smell or smoke from equipment',
    'A ventilation or exhaust failure in a kitchen or workshop'
  ]

  const gettingStartedSteps = [
    {
      step: '01',
      title: 'Call or send the form.',
      desc: "Give us the building address, the type of equipment and what you've noticed."
    },
    {
      step: '02',
      title: 'We visit.',
      desc: 'A technician looks at the system, your layout and your hours.'
    },
    {
      step: '03',
      title: 'You get a written quote.',
      desc: 'It covers the work, the equipment and the timing.'
    },
    {
      step: '04',
      title: 'We plan the work around your business.',
      desc: 'Repairs happen as soon as possible. Installations are scheduled for a time that disrupts you least.'
    },
    {
      step: '05',
      title: 'You get a report.',
      desc: 'What we did, what we found and what to plan for next.'
    }
  ]

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Commercial HVAC Services',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Airlinx Heating, Cooling & Plumbing Ltd.',
      image: 'https://airlinxheating.ca/commercialHVAC/commercial-rooftop-service.webp',
      '@id': 'https://airlinxheating.ca/commercial-hvac/',
      url: 'https://airlinxheating.ca/commercial-hvac/',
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
        <title>Commercial HVAC Services Vancouver &amp; Burnaby | Airlinx</title>
        <meta
          name="description"
          content="Commercial HVAC services in Vancouver, Burnaby and the North Shore by Airlinx Heating—maintenance, repairs and emergency service. Contact us now."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://airlinxheating.ca/commercial-hvac/" />
      </Head>

      <JsonLd faqArr={arrayFaq} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema)
        }}
      />

      <main>
        {/* H1 HERO BANNER */}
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
              Commercial HVAC Services in Vancouver &amp; the North Shore
            </Box>
          }
          color="#fff"
          variant="h1"
        />

        {/* SECTION 1: Intro + Rooftop Unit Image + Services Sidebar */}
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
                            src={CommercialRTUImg}
                            alt="Airlinx Heating, Cooling & Plumbing Ltd. technician servicing a rooftop HVAC unit on a commercial building"
                            title="Commercial Rooftop HVAC Service"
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
                          simpletext="Maintenance, Repair and Emergency Commercial HVAC Service for Local Businesses"
                          variant="h2"
                        />
                        <Typography className="para" sx={{ mt: 2, fontSize: '1.03rem !important', lineHeight: 1.8 }}>
                          When the heating or cooling fails in a shop, office or clinic, customers leave, and staff goes home.{' '}
                          <Link href="/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                            Airlinx Heating, Cooling &amp; Plumbing Ltd.
                          </Link>{' '}
                          provides commercial HVAC services for businesses and property managers across Vancouver, Burnaby, the North Shore and the rest of the Lower Mainland: scheduled maintenance, repairs, new installations and emergency calls at any hour.
                        </Typography>
                      </Grid>
                    </Grid>

                    <Typography className="para" sx={{ mt: 2.5, fontSize: '1.03rem !important', lineHeight: 1.8 }}>
                      Our commercial HVAC service is built around keeping your doors open. We book routine work outside your busy hours where we can, we quote before we start, and we tell you plainly if a unit has another few years left in it or not. Our head office is in Burnaby, in the middle of Metro Vancouver, so we&apos;re never far from a job.
                    </Typography>
                    <Typography className="para" sx={{ mt: 1.5, fontSize: '1.03rem !important', lineHeight: 1.8 }}>
                      Tell us about your building, and we&apos;ll tell you what it needs.
                    </Typography>
                    <Box mt={3} sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                      <BlueFilledBtn navlink={true} btnlink="/contact-us/" btnTitle="Get a Commercial HVAC Quote" />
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

        {/* SECTION 2: Our Commercial HVAC Services */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 3, md: 4 }}>
                  <SectionalHeading simpletext="Our Commercial HVAC Services" variant="h2" />
                </Box>

                <Grid container spacing={3} alignItems="stretch">
                  {coreServices.map((service, idx) => (
                    <Grid item xs={12} sm={6} md={service.gridMd} key={idx}>
                      <Box
                        sx={{
                          height: '100%',
                          p: { xs: 2.5, md: 3, lg: 3.5 },
                          backgroundColor: '#ffffff',
                          borderRadius: '16px',
                          border: '1px solid #e2e8f0',
                          borderTop: '4px solid var(--blue)',
                          boxShadow: '0 4px 18px rgba(0,0,0,0.03)',
                          display: 'flex',
                          flexDirection: 'column',
                          transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 26px rgba(19, 148, 205, 0.1)'
                          }
                        }}
                      >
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
                            mb: 2,
                            flexShrink: 0
                          }}
                        >
                          <service.Icon sx={{ fontSize: 26 }} />
                        </Box>
                        <Typography
                          component="h3"
                          variant="h3"
                          sx={{
                            fontSize: { xs: '1.15rem !important', md: '1.1rem !important', lg: '1.2rem !important' },
                            fontWeight: '700 !important',
                            color: 'var(--navy)',
                            mb: 1.5,
                            lineHeight: '1.35 !important',
                            minHeight:
                              idx < 3
                                ? { xs: 'auto', sm: '3.1rem', md: '4.6rem', lg: '3.3rem' }
                                : { xs: 'auto', sm: '3.1rem', md: '1.6rem' }
                          }}
                        >
                          {service.title}
                        </Typography>
                        <Typography className="para" sx={{ fontSize: '0.96rem !important', lineHeight: 1.7, color: '#555', m: 0 }}>
                          {service.desc}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Typography className="para" sx={{ mt: 3.5, fontSize: '1.03rem !important', lineHeight: 1.8 }}>
                  Unsure which service fits? Phone{' '}
                  <a href="tel:604-363-6622" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                    604-363-6622
                  </a>{' '}
                  and tell us about the building.
                </Typography>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 3: Commercial HVAC Equipment We Service */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#ffffff' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 2.5, md: 3.5 }}>
                  <SectionalHeading simpletext="Commercial HVAC Equipment We Service" variant="h2" />
                  <Typography className="para" sx={{ mt: 1.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    Our technicians work on the systems found in offices, shops, restaurants, clinics, warehouses and strata and multi-unit buildings. That includes:
                  </Typography>
                </Box>

                <Grid container spacing={2.5}>
                  {equipmentList.map((item, idx) => (
                    <Grid item xs={12} sm={6} key={idx}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 1.5,
                          height: '100%',
                          p: { xs: 2.25, sm: 2.75 },
                          backgroundColor: '#f8fafc',
                          borderRadius: '12px',
                          border: '1px solid #e2e8f0'
                        }}
                      >
                        <CheckCircleOutline sx={{ color: 'var(--blue)', fontSize: '1.35rem', mt: '3px', flexShrink: 0 }} />
                        <Typography className="para" sx={{ fontSize: '0.98rem !important', lineHeight: 1.65, color: '#333', m: 0 }}>
                          <strong style={{ color: 'var(--navy)' }}>{item.title}</strong> {item.desc}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Typography className="para" sx={{ mt: 3, fontSize: '1.03rem !important', lineHeight: 1.8 }}>
                  Not sure whether your equipment is on the list? Call us. We&apos;ll tell you honestly if it&apos;s something we handle.
                </Typography>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 4: Commercial HVAC Services Across Vancouver, Lower Mainland & North Shore */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 3, md: 4 }}>
                  <SectionalHeading
                    simpletext="Commercial HVAC Services for Businesses Across Vancouver, the Lower Mainland and the North Shore"
                    variant="h2"
                  />
                  <Typography className="para" sx={{ mt: 2, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    Our head office is in Burnaby, but the buildings we look after are all over Metro Vancouver: an office in downtown Vancouver, a clinic on the North Shore, a warehouse in Richmond, a restaurant in the Tri-Cities. Commercial HVAC services Vancouver businesses work with us to cover the whole region, not just Burnaby, and one call covers every property you manage.
                  </Typography>
                </Box>

                <Typography
                  variant="h3"
                  sx={{
                    fontSize: { xs: '1.25rem', md: '1.45rem' },
                    fontWeight: 700,
                    color: 'var(--navy)',
                    mb: 2.5
                  }}
                >
                  Who we work with
                </Typography>

                <Grid container spacing={2.5}>
                  {sectorsWeServe.map((sector, idx) => (
                    <Grid item xs={12} sm={6} lg={4} key={idx}>
                      <Box
                        sx={{
                          height: '100%',
                          p: { xs: 2.5, sm: 3 },
                          backgroundColor: '#ffffff',
                          borderRadius: '14px',
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
                        }}
                      >
                        <Typography
                          variant="h4"
                          sx={{
                            fontSize: '1.08rem',
                            fontWeight: 700,
                            color: 'var(--navy)',
                            mb: 1
                          }}
                        >
                          {sector.title}
                        </Typography>
                        <Typography className="para" sx={{ fontSize: '0.95rem !important', lineHeight: 1.65, color: '#555', m: 0 }}>
                          {sector.desc}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Typography className="para" sx={{ mt: 3, fontSize: '1.03rem !important', lineHeight: 1.8 }}>
                  Not sure where your building fits? Call and ask. The areas we cover are listed at the bottom of this page.
                </Typography>

                <Box mt={3} sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  <BlueFilledBtn navlink={true} btnlink="/contact-us/" btnTitle="Request a Site Visit" />
                  <BlueFilledBtn anchor={true} btnlink="tel:604-363-6622" btnTitle="Call 604-363-6622" />
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 5: Why Businesses Choose Airlinx */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#ffffff' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 3, md: 4 }}>
                  <SectionalHeading simpletext="Why Businesses Choose Airlinx Heating, Cooling & Plumbing Ltd." variant="h2" />
                </Box>

                <Grid container spacing={2.5}>
                  {whyChoosePoints.map((item, idx) => (
                    <Grid item xs={12} sm={6} key={idx}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 1.5,
                          height: '100%',
                          p: { xs: 2.25, sm: 2.75 },
                          backgroundColor: '#f8fafc',
                          borderRadius: '12px',
                          border: '1px solid #e2e8f0'
                        }}
                      >
                        <CheckCircleOutline sx={{ color: 'var(--blue)', fontSize: '1.35rem', mt: '3px', flexShrink: 0 }} />
                        <Typography className="para" sx={{ fontSize: '0.98rem !important', lineHeight: 1.65, color: '#333', m: 0 }}>
                          <strong style={{ color: 'var(--navy)' }}>{item.title}</strong> {item.desc}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 6: Commercial HVAC Maintenance Services: What's in a Plan */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 3, md: 4 }}>
                  <SectionalHeading
                    simpletext="Commercial HVAC Maintenance Services: What's in a Plan"
                    variant="h2"
                  />
                  <Typography className="para" sx={{ mt: 2, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    Commercial equipment runs harder than a home system, and when it fails, you lose trading time as well as comfort. Regular commercial HVAC maintenance services are the cheapest way to avoid that. Most buildings do best with a visit <strong style={{ color: 'var(--navy)' }}>twice a year</strong>, in spring before cooling season and in fall before heating season. Kitchens and heavily used spaces may need more.
                  </Typography>
                </Box>

                <Grid container spacing={3.5}>
                  <Grid item xs={12} lg={6}>
                    <Box
                      sx={{
                        height: '100%',
                        p: { xs: 3, sm: 4 },
                        backgroundColor: '#ffffff',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0',
                        borderTop: '4px solid var(--blue)',
                        boxShadow: '0 4px 18px rgba(0,0,0,0.03)'
                      }}
                    >
                      <Typography
                        variant="h3"
                        sx={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--navy)', mb: 2.5 }}
                      >
                        A typical maintenance visit includes:
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        {maintenanceVisitIncludes.map((item, idx) => (
                          <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                            <CheckCircleOutline sx={{ color: 'var(--blue)', fontSize: '1.25rem', mt: '3px', flexShrink: 0 }} />
                            <Typography className="para" sx={{ fontSize: '0.97rem !important', lineHeight: 1.6, m: 0 }}>
                              {item}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} lg={6}>
                    <Box
                      sx={{
                        height: '100%',
                        p: { xs: 3, sm: 4 },
                        backgroundColor: '#ffffff',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0',
                        borderTop: '4px solid var(--navy)',
                        boxShadow: '0 4px 18px rgba(0,0,0,0.03)'
                      }}
                    >
                      <Typography
                        variant="h3"
                        sx={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--navy)', mb: 2.5 }}
                      >
                        Why it pays off:
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {maintenanceBenefits.map((benefit, idx) => (
                          <Box
                            key={idx}
                            sx={{
                              p: 2,
                              backgroundColor: '#f8fafc',
                              borderRadius: '10px',
                              borderLeft: '4px solid var(--blue)'
                            }}
                          >
                            <Typography className="para" sx={{ fontSize: '0.97rem !important', lineHeight: 1.65, color: '#333', m: 0 }}>
                              <strong style={{ color: 'var(--navy)' }}>{benefit.title}</strong> {benefit.desc}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Grid>
                </Grid>

                <Box mt={4}>
                  <BlueFilledBtn navlink={true} btnlink="/contact-us/" btnTitle="Ask About a Maintenance Plan" />
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 7: Commercial Emergency HVAC Service Across Metro Vancouver (No Red Colors) */}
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
                    simpletext="Commercial Emergency HVAC Service Across Metro Vancouver"
                    variant="h2"
                  />
                  <Typography className="para" sx={{ mt: 2, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    HVAC trouble doesn&apos;t wait for a quiet Tuesday. Our commercial emergency HVAC service takes calls around the clock, holidays included. Call if you have:
                  </Typography>

                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    {emergencySigns.map((sign, idx) => (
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
                      If you smell gas or see smoke, evacuate the building and call 911 first. Then call us.
                    </Typography>
                  </Box>

                  <Typography className="para" sx={{ mt: 2.5, fontSize: '1.02rem !important', lineHeight: 1.8 }}>
                    When you call, tell us the address, what the equipment is and what it&apos;s doing. That helps us send the right technician with the right parts.
                  </Typography>

                  <Box mt={3} sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <BlueFilledBtn anchor={true} btnlink="tel:604-363-6622" btnTitle="Call 604-363-6622" />
                    <BlueFilledBtn navlink={true} btnlink="/contact-us/" btnTitle="Book Online" />
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 8: How to Get Started */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 3, md: 4 }}>
                  <SectionalHeading simpletext="How to Get Started" variant="h2" />
                </Box>

                <Grid container spacing={{ xs: 2.5, sm: 3, md: 3.5 }}>
                  {gettingStartedSteps.map((step, idx) => (
                    <Grid item xs={12} sm={6} md={4} key={idx}>
                      <Box
                        sx={{
                          height: '100%',
                          p: { xs: 2.5, md: 3 },
                          backgroundColor: '#ffffff',
                          borderRadius: '14px',
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                          transition: 'all 0.25s ease-in-out',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 10px 24px rgba(19, 148, 205, 0.1)',
                            borderColor: 'var(--blue)'
                          }
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: { xs: '2.2rem', sm: '2.5rem', md: '2.75rem' },
                            fontWeight: 800,
                            color: 'var(--blue)',
                            mb: 1.5,
                            lineHeight: 1,
                            letterSpacing: '-0.02em'
                          }}
                        >
                          {step.step}
                        </Typography>
                        <Typography
                          variant="h4"
                          sx={{
                            fontSize: { xs: '1.05rem', md: '1.15rem' },
                            fontWeight: 700,
                            color: 'var(--navy)',
                            mb: 1.25,
                            lineHeight: 1.35
                          }}
                        >
                          {step.title}
                        </Typography>
                        <Typography className="para" sx={{ fontSize: '0.95rem !important', lineHeight: 1.65, color: '#555', m: 0 }}>
                          {step.desc}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Box mt={4}>
                  <BlueFilledBtn navlink={true} btnlink="/contact-us/" btnTitle="Get a Commercial HVAC Quote" />
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION: FEATURED SERVICES */}
        <FeaturedHeatingServices
          title="Heating, Cooling and Hot Water Beyond Commercial"
          subTitle="Furnace, Boiler, Heat Pump and Fireplace Services Across Metro Vancouver"
          bannerText="Business HVAC Down? Call Our Commercial Emergency Line Now."
          btnTitle="Book Commercial HVAC Service"
          btnLink="/contact-us/"
          balancedLogos={true}
        />

        {/* SECTION: Commercial HVAC Technicians Who Know Business Buildings */}
        <section className={`${HighlySkilledStyles.HighlySkilled} mt-3`}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} sm={10} md={9} lg={8} className="mx-auto">
                <Box py={5}>
                  <SectionalHeading
                    simpletext="Commercial HVAC Technicians Who Know Business Buildings"
                    variant="h2"
                    align="center"
                  />
                  <Box mt={3}>
                    <Typography align="center" className="para">
                      A commercial building isn&apos;t a bigger house. The equipment is on the roof or in a mechanical room, it runs for long hours, and a stopped unit means lost sales or an unhappy tenant. Our technicians work on that kind of equipment and know what to check first.
                    </Typography>
                    <Typography align="center" className="para" sx={{ mt: 1.5 }}>
                      We keep disruption short. We arrive with a plan, we talk to you or your site contact before and after, and we leave the area tidy. For gas equipment and boilers, licensed gas fitters do the gas side of the work, and anything involving refrigerant is handled by qualified technicians.
                    </Typography>
                    <Typography align="center" className="para" sx={{ mt: 1.5 }}>
                      More than twenty years of working on equipment around Metro Vancouver means we&apos;ve seen most failures before, and our emergency line never closes. For boilers, see{' '}
                      <Link href="/boiler-repair/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                        boiler repair
                      </Link>{' '}
                      and{' '}
                      <Link href="/boilers-maintenance/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                        boiler maintenance
                      </Link>
                      . Call 604-363-6622.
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

        {/* SECTION: What Our Customers Say */}
        <Testimonial
          title="What Our Customers Say"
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

        {/* SECTION: Commercial HVAC FAQs and Quote Form */}
        <FaqAndForm
          faq={true}
          faqSimpleTitle="Commercial HVAC FAQs"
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

export default CommercialHVAC
