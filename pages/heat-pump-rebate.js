import {
  AcUnit,
  Bolt,
  CheckCircleOutline,
  Description,
  EventAvailable,
  ReceiptLong,
  Shield,
  Thermostat,
  VerifiedUser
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
import { BlueFilledBtn, CommonBanner, SectionalHeading } from '../components/components'
import JsonLd from '../components/JsonLd'
import Banner from '../public/heat-pump-rebate/heat-pump-rebate-hero.webp'
import HeatPumpImg from '../public/heat-pump-rebate/heat-pump-home-install.webp'
import HeatPumpTechImg from '../public/heat-pump-rebate/heat-pump-inspection.webp'
import { BrandSlider, FaqAndForm } from '../sections/sections'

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

const HeatPumpRebatePage = () => {
  const programHighlights = [
    { label: 'Rebate Amount', value: '$2,000 to $10,000' },
    { label: 'Federal Funding', value: '$2 Billion' },
    { label: 'Households Supported', value: 'Up to 820,000' },
    { label: 'Energy Audit', value: 'Not Required' }
  ]

  const rebateAmounts = [
    {
      income: 'Above the median income for your province and household size',
      amount: '$2,000'
    },
    {
      income: 'At or below the median income for your province and household size',
      amount: 'Up to $10,000'
    }
  ]

  const bcIncomeThresholds = [
    { size: '1 person', income: '$46,981' },
    { size: '2 people', income: '$92,884' },
    { size: '3 people', income: '$119,850' },
    { size: '4 people', income: '$145,019' },
    { size: '5 or more', income: '$170,187' }
  ]

  const eligibilityCriteria = [
    'You live in Canada and own the home you are applying for. It does not have to be your main residence, so a rental property can qualify.',
    "Your heat pump is on the government's eligible product list, identified by its AHRI number.",
    'The heat pump was purchased from and installed by an HVAC contractor.',
    'No federal funding was previously provided for a heat pump at that address.',
    'You apply for only one rebate per household, even if you own several properties.'
  ]

  const invoiceRequirements = [
    'The name and address of the person applying for the rebate',
    'The name of the company that installed the heat pump',
    'The make, model, and AHRI number of the installed equipment',
    'The number of heat pumps installed',
    'The total installation cost, including directly related work such as ductwork and electrical upgrades'
  ]

  const heatPumpBenefits = [
    {
      title: 'Lower energy use',
      desc: 'Electricity is used efficiently to heat and cool your home.',
      Icon: Bolt
    },
    {
      title: 'Year-round comfort',
      desc: 'Heating and cooling in a single system.',
      Icon: Thermostat
    },
    {
      title: 'Lower emissions',
      desc: 'A smaller carbon footprint than many conventional home heating systems.',
      Icon: VerifiedUser
    },
    {
      title: 'Cold climate performance',
      desc: "Modern cold climate models keep heating well below freezing. Burnaby's mild, wet winters are well suited to heat pumps.",
      Icon: AcUnit
    }
  ]

  const airlinxSupportSteps = [
    {
      step: '01',
      title: 'Free home assessment',
      desc: "We look at your home's size, insulation, windows, and ducts, then size the system properly."
    },
    {
      step: '02',
      title: 'Rebate-ready equipment',
      desc: 'We recommend models that are on the eligible product list so your installation qualifies.'
    },
    {
      step: '03',
      title: 'Clean, code-compliant installation',
      desc: 'Ducted, ductless, cold climate, and hybrid systems, installed by certified technicians. We also handle the permits.'
    },
    {
      step: '04',
      title: 'Itemized paperwork',
      desc: 'Clear quotes and invoices with the details the program requires.'
    },
    {
      step: '05',
      title: 'Ongoing service',
      desc: 'Annual maintenance, repairs, and 24/7 emergency service across Burnaby and Metro Vancouver.'
    }
  ]

  const arrayFaq = [
    {
      id: 'faq-1',
      que: 'How much is the National Heat Pump Rebate?',
      ans: 'Eligible households may receive $2,000, or up to $10,000 for households at or below the median after-tax income for their province and household size.',
      list: null
    },
    {
      id: 'faq-2',
      que: 'When can I apply for the heat pump rebate?',
      ans: 'The online portal is expected to open in early 2027. If you install an eligible heat pump on or after November 1, 2026, you may apply retroactively once it opens.',
      list: null
    },
    {
      id: 'faq-3',
      que: 'Do I need an energy audit to get the rebate?',
      ans: 'No. The National Heat Pump Rebate does not require an energy audit before or after installation.',
      list: null
    },
    {
      id: 'faq-4',
      que: 'Can I get the rebate if my old furnace has not failed yet?',
      ans: 'Yes. Both emergency replacements and planned installations are accepted, and you do not have to prove your existing system broke down.',
      list: null
    },
    {
      id: 'faq-5',
      que: 'Are rental properties eligible?',
      ans: 'Yes. You must own the home and live in Canada, but the property does not need to be your primary residence.',
      list: null
    },
    {
      id: 'faq-6',
      que: 'Which heat pumps qualify for the rebate?',
      ans: "Only models on the government's eligible product list, identified by AHRI number. We confirm this before installation.",
      list: null
    },
    {
      id: 'faq-7',
      que: 'Can I combine this with other Canada heat pump rebates?',
      ans: 'Available programs and their rules can differ, and the federal rebate is limited to one per household and to homes that have not received federal heat pump funding before. Ask us about current provincial, utility, and manufacturer offers when you request your quote.',
      list: null
    },
    {
      id: 'faq-8',
      que: 'Is the rebate guaranteed?',
      ans: 'No. Funding is not guaranteed until an application is approved, and program details may still change.',
      list: null
    }
  ]

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'National Heat Pump Rebate Consultation & Heat Pump Installation',
    serviceType: 'Heat Pump Installation & Rebate Eligible HVAC Service',
    url: 'https://airlinxheating.ca/heat-pump-rebate/',
    areaServed: [
      'Vancouver',
      'Burnaby',
      'North Vancouver',
      'West Vancouver',
      'Coquitlam',
      'Richmond',
      'New Westminster',
      'Port Moody',
      'Pitt Meadows',
      'Maple Ridge',
      'White Rock',
      'Tsawwassen'
    ],
    provider: {
      '@type': 'LocalBusiness',
      name: 'Airlinx Heating, Cooling & Plumbing Ltd.',
      image: 'https://airlinxheating.ca/heat-pump-rebate/heat-pump-rebate-hero.webp',
      '@id': 'https://airlinxheating.ca/heat-pump-rebate/',
      url: 'https://airlinxheating.ca/heat-pump-rebate/',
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
        <title>Heat Pump Rebate Canada | National Rebate Guide | Airlinx</title>
        <meta
          name="description"
          content="Learn how the National Heat Pump Rebate works, who may qualify for $2,000 to $10,000, & how Airlinx Heating can help in Vancouver and nearby areas."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://airlinxheating.ca/heat-pump-rebate/" />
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
          mobileOverlay="linear-gradient(rgba(0, 0, 0, 0.52), rgba(0, 0, 0, 0.52))"
          desktopOverlay="linear-gradient(to right, rgba(0, 0, 0, 0.76) 0%, rgba(0, 0, 0, 0.56) 45%, rgba(0, 0, 0, 0.15) 85%)"
          title={
            <Box
              component="span"
              sx={{
                display: 'block',
                maxWidth: { xs: '100%', md: '800px', lg: '1050px' },
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.85)'
              }}
            >
              Heat Pump Rebate in Canada: What to Know
            </Box>
          }
          color="#fff"
          variant="h1"
        />

        {/* SECTION 1: National Heat Pump Rebate Overview + Hero Image */}
        <section className="py-md-5 py-4" style={{ backgroundColor: '#ffffff' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Grid container spacing={{ xs: 4, md: 5 }} alignItems="center">
                  <Grid item xs={12} lg={6}>
                    <Box>
                      <SectionalHeading
                        simpletext="National Heat Pump Rebate: $2,000 to $10,000 for Eligible Homeowners"
                        variant="h2"
                      />
                      <Typography className="para" sx={{ mt: 2.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                        The new National Heat Pump Rebate could put $2,000 to $10,000 back in your pocket when you install an eligible heat pump. The online application portal is expected to open in early 2027, and installations completed from November 1, 2026, may already qualify.
                      </Typography>
                      <Typography className="para" sx={{ mt: 1.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                        If you are thinking about replacing an aging furnace, adding cooling, or switching away from oil, propane, or electric baseboards, this is a good time to plan. Airlinx Heating, Cooling &amp; Plumbing Ltd. is a licensed Burnaby heating contractor with more than 10 years of experience. Below, we explain how this heat pump rebate works, what it takes to qualify, and what to do before your installation day.
                      </Typography>
                      <Box mt={3.5} sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                        <BlueFilledBtn navlink={true} btnlink="/contact-us/" btnTitle="Get a Free Quote" />
                        <BlueFilledBtn anchor={true} btnlink="tel:604-363-6622" btnTitle="Call 604-363-6622" />
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} lg={6}>
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        borderRadius: '14px',
                        overflow: 'hidden',
                        boxShadow: '0 8px 30px rgba(0,0,0,0.08)'
                      }}
                    >
                      <Image
                        src={HeatPumpImg}
                        alt="Cold climate heat pump installation outside a residential home"
                        title="Cold climate heat pump installation"
                        priority
                        style={{
                          width: '100%',
                          height: 'auto',
                          display: 'block',
                          borderRadius: '14px'
                        }}
                      />
                    </Box>
                  </Grid>
                </Grid>

                {/* Key Program Facts Strip */}
                <Grid container spacing={2.5} sx={{ mt: { xs: 3, md: 4 } }}>
                  {programHighlights.map((item, idx) => (
                    <Grid item xs={6} md={3} key={idx}>
                      <Box
                        sx={{
                          p: { xs: 2, sm: 2.5 },
                          height: '100%',
                          backgroundColor: '#f8fafc',
                          borderRadius: '12px',
                          border: '1px solid #e2e8f0',
                          borderTop: '4px solid var(--blue)'
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: { xs: '0.78rem', sm: '0.85rem' },
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em',
                            color: '#64748b',
                            mb: 0.75
                          }}
                        >
                          {item.label}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: { xs: '1.1rem', sm: '1.25rem' },
                            fontWeight: 700,
                            color: 'var(--navy)',
                            lineHeight: 1.3,
                            m: 0
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 2: What Is the National Heat Pump Rebate? */}
        <section className="my-md-5 my-4 py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box
                  sx={{
                    p: { xs: 3, sm: 4, md: 5 },
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
                  }}
                >
                  <SectionalHeading
                    simpletext="What Is the National Heat Pump Rebate?"
                    variant="h2"
                  />
                  <Typography className="para" sx={{ mt: 2.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    The National Heat Pump Rebate is a federal program that helps Canadian homeowners cover the cost of installing a cold climate heat pump. The Government of Canada is investing $2 billion, enough to support up to 820,000 households. Applications are expected to run from early 2027 until March 2034.
                  </Typography>
                  <Typography className="para" sx={{ mt: 1.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    One of the most useful features is that no energy audit is required before or after your installation. That removes a step that slowed down many earlier home energy programs. Among the Canada heat pump rebates currently available, this one is designed to be simple to apply for, because the work is handled through a qualified HVAC contractor and you apply online with your receipts.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 3: How Much Is the Heat Pump Rebate? */}
        <section className="my-md-5 my-4">
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 2.5, md: 3 }}>
                  <SectionalHeading
                    simpletext="How Much Is the Heat Pump Rebate?"
                    variant="h2"
                  />
                  <Typography className="para" sx={{ mt: 1.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    Your rebate amount depends on your household&apos;s after-tax income and the cost of your installation.
                  </Typography>
                </Box>

                {/* Table 1: Rebate Amounts */}
                <TableContainer component={Paper} elevation={0} sx={scrollTableContainerSx}>
                  <Table
                    sx={{
                      width: '100%',
                      minWidth: { xs: '520px', sm: '100%' },
                      tableLayout: 'auto'
                    }}
                    aria-label="national heat pump rebate amounts"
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
                            width: '65%'
                          }}
                        >
                          Household income
                        </TableCell>
                        <TableCell
                          sx={{
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: { xs: '0.92rem', sm: '1.05rem' },
                            py: { xs: 1.5, sm: 2 },
                            px: { xs: 1.5, sm: 2.5 },
                            width: '35%'
                          }}
                        >
                          Rebate you may be eligible for
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {rebateAmounts.map((row, idx) => (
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
                              color: '#333',
                              fontSize: { xs: '0.9rem', sm: '1rem' },
                              py: { xs: 1.5, sm: 2 },
                              px: { xs: 1.5, sm: 2.5 },
                              lineHeight: 1.55
                            }}
                          >
                            {row.income}
                          </TableCell>
                          <TableCell
                            sx={{
                              color: 'var(--blue)',
                              fontWeight: 700,
                              fontSize: { xs: '1rem', sm: '1.1rem' },
                              py: { xs: 1.5, sm: 2 },
                              px: { xs: 1.5, sm: 2.5 },
                              whiteSpace: 'nowrap'
                            }}
                          >
                            {row.amount}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                <Typography className="para" sx={{ mt: 3.5, mb: 2.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                  The higher amount is based on the median after-tax household income for your province or territory and household size, using Statistics Canada figures adjusted to 2025 dollars. In British Columbia, the median thresholds are:
                </Typography>

                {/* Table 2: BC Median Income Thresholds */}
                <TableContainer component={Paper} elevation={0} sx={scrollTableContainerSx}>
                  <Table
                    sx={{
                      width: '100%',
                      minWidth: { xs: '480px', sm: '100%' },
                      tableLayout: 'auto'
                    }}
                    aria-label="BC median after-tax income thresholds in 2025 dollars"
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
                            width: '45%'
                          }}
                        >
                          Household size
                        </TableCell>
                        <TableCell
                          sx={{
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: { xs: '0.92rem', sm: '1.05rem' },
                            py: { xs: 1.5, sm: 2 },
                            px: { xs: 1.5, sm: 2.5 },
                            width: '55%'
                          }}
                        >
                          BC median after-tax income (2025 dollars)
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {bcIncomeThresholds.map((row, idx) => (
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
                              fontWeight: 600,
                              fontSize: { xs: '0.9rem', sm: '1rem' },
                              py: { xs: 1.5, sm: 2 },
                              px: { xs: 1.5, sm: 2.5 }
                            }}
                          >
                            {row.size}
                          </TableCell>
                          <TableCell
                            sx={{
                              color: '#333',
                              fontWeight: 700,
                              fontSize: { xs: '0.95rem', sm: '1.05rem' },
                              py: { xs: 1.5, sm: 2 },
                              px: { xs: 1.5, sm: 2.5 }
                            }}
                          >
                            {row.income}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                <Box
                  mt={3.5}
                  p={{ xs: 2.5, sm: 3 }}
                  sx={{
                    backgroundColor: '#f8fafc',
                    borderRadius: '12px',
                    borderLeft: '5px solid var(--blue)',
                    borderTop: '1px solid #e2e8f0',
                    borderRight: '1px solid #e2e8f0',
                    borderBottom: '1px solid #e2e8f0'
                  }}
                >
                  <Typography className="para" sx={{ fontSize: '1rem !important', lineHeight: 1.8, m: 0 }}>
                    To estimate your household after-tax income, take line 23600 (net income) minus line 43500 (total taxes payable) from your 2025 tax return. If you have a spouse or common-law partner, add their figures too. When the portal opens, you will be able to apply for the higher amount by providing your Social Insurance Number, which is securely sent to the Canada Revenue Agency to confirm your income level.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 4: Who May Qualify for a Heat Pump Rebate? */}
        <section className="my-md-5 my-4 py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 2.5, md: 3 }}>
                  <SectionalHeading
                    simpletext="Who May Qualify for a Heat Pump Rebate?"
                    variant="h2"
                  />
                  <Typography className="para" sx={{ mt: 1.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    Based on the program details published so far, you may be eligible if:
                  </Typography>
                </Box>

                <Grid container spacing={2.5}>
                  {eligibilityCriteria.map((item, idx) => (
                    <Grid item xs={12} md={idx === eligibilityCriteria.length - 1 ? 12 : 6} key={idx}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 1.5,
                          height: '100%',
                          p: { xs: 2.25, sm: 2.75 },
                          backgroundColor: '#ffffff',
                          borderRadius: '12px',
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.02)'
                        }}
                      >
                        <CheckCircleOutline sx={{ color: 'var(--blue)', fontSize: '1.4rem', mt: '2px', flexShrink: 0 }} />
                        <Typography className="para" sx={{ fontSize: '0.98rem !important', lineHeight: 1.65, color: '#333', m: 0 }}>
                          {item}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Typography className="para" sx={{ mt: 3, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                  The rebate is open to homes currently heated with electricity (including electric furnaces and baseboards), natural gas, heating oil, propane, diesel, coal, or wood. Emergency and planned installations are both accepted. You do not need to remove your existing system or prove that it has broken down.
                </Typography>

                <Box
                  mt={2.5}
                  p={{ xs: 2.25, sm: 2.75 }}
                  sx={{
                    backgroundColor: '#eff6ff',
                    borderRadius: '12px',
                    borderLeft: '5px solid #10529d'
                  }}
                >
                  <Typography sx={{ color: '#1e3a8a', fontWeight: 500, fontSize: '0.98rem', lineHeight: 1.7, m: 0 }}>
                    Program rules are still being finalized and may change. Eligibility is assessed using the criteria in effect on the date your heat pump was installed, and funding is not guaranteed until your application is approved.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 5: Retroactivity & Contractor Invoice Requirements */}
        <section className="my-md-5 my-4">
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Grid container spacing={4}>
                  {/* Can I Install a Heat Pump Now and Apply Later? */}
                  <Grid item xs={12} lg={6}>
                    <Box
                      sx={{
                        height: '100%',
                        p: { xs: 3, sm: 4 },
                        backgroundColor: '#ffffff',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0',
                        borderTop: '4px solid var(--blue)',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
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
                          mb: 2
                        }}
                      >
                        <EventAvailable sx={{ fontSize: 26 }} />
                      </Box>
                      <SectionalHeading
                        simpletext="Can I Install a Heat Pump Now and Apply Later?"
                        variant="h2"
                      />
                      <Typography className="para" sx={{ mt: 2, fontSize: '1.02rem !important', lineHeight: 1.8 }}>
                        Yes, that is what the retroactivity period is for. Households that install an eligible heat pump on or after November 1, 2026 may apply for a retroactive rebate once the portal opens in early 2027. No payments are made until the program launches and your application is received and approved.
                      </Typography>
                      <Typography className="para" sx={{ mt: 1.5, fontSize: '1.02rem !important', lineHeight: 1.8 }}>
                        If your furnace is failing this winter, you do not have to wait for the portal to open. You will need to keep your paperwork organized, and you must submit your receipts within 6 months.
                      </Typography>
                    </Box>
                  </Grid>

                  {/* What Your Contractor Invoice Must Include */}
                  <Grid item xs={12} lg={6}>
                    <Box
                      sx={{
                        height: '100%',
                        p: { xs: 3, sm: 4 },
                        backgroundColor: '#ffffff',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0',
                        borderTop: '4px solid var(--navy)',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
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
                          backgroundColor: 'rgba(16, 19, 45, 0.08)',
                          color: 'var(--navy)',
                          mb: 2
                        }}
                      >
                        <ReceiptLong sx={{ fontSize: 26 }} />
                      </Box>
                      <SectionalHeading
                        simpletext="What Your Contractor Invoice Must Include"
                        variant="h2"
                      />
                      <Typography className="para" sx={{ mt: 2, fontSize: '1.02rem !important', lineHeight: 1.8 }}>
                        Your final invoice is the key document for your application. Under the program, your receipt from the contractor should show:
                      </Typography>
                      <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                        {invoiceRequirements.map((item, idx) => (
                          <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                            <Description sx={{ color: 'var(--blue)', fontSize: '1.25rem', mt: '3px', flexShrink: 0 }} />
                            <Typography className="para" sx={{ fontSize: '0.97rem !important', lineHeight: 1.6, m: 0 }}>
                              {item}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                      <Typography className="para" sx={{ mt: 2.25, fontWeight: 600, color: 'var(--navy)', fontSize: '0.98rem !important', lineHeight: 1.7 }}>
                        At Airlinx Heating, Cooling &amp; Plumbing Ltd., our written quotes and invoices are itemized, so you have what you need when it is time to apply.
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 6: What Is a Heat Pump? + Benefits + Is It Right for Every Home? */}
        <section className="my-md-5 my-4 py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Grid container spacing={{ xs: 4, md: 5 }} alignItems="center">
                  <Grid item xs={12} lg={7}>
                    <SectionalHeading
                      simpletext="What Is a Heat Pump?"
                      variant="h2"
                    />
                    <Typography className="para" sx={{ mt: 2.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                      If you are new to the idea, here is the short answer to the question: What is a heat pump? A heat pump is an electric heating and cooling system that moves heat instead of creating it. In winter, it pulls heat from the outdoor air, even when it is cold outside, and brings it indoors. In summer, it reverses and removes heat from your home, working like an air conditioner.
                    </Typography>
                    <Typography className="para" sx={{ mt: 1.5, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                      Because it transfers heat rather than burning fuel, a heat pump can use energy very efficiently. One system handles both heating and cooling, which is why many homeowners use a heat pump to replace both a furnace and an AC unit.
                    </Typography>
                  </Grid>
                  <Grid item xs={12} lg={5}>
                    <Box
                      sx={{
                        borderRadius: '14px',
                        overflow: 'hidden',
                        boxShadow: '0 8px 28px rgba(0,0,0,0.08)'
                      }}
                    >
                      <Image
                        src={HeatPumpTechImg}
                        alt="Certified HVAC technician servicing a residential heat pump"
                        title="Heat Pump Technician Inspection"
                        style={{
                          width: '100%',
                          height: 'auto',
                          display: 'block'
                        }}
                      />
                    </Box>
                  </Grid>
                </Grid>

                {/* H3: Benefits of a Heat Pump */}
                <Box mt={{ xs: 4, md: 5 }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: { xs: '1.3rem', md: '1.5rem' },
                      fontWeight: 700,
                      color: 'var(--navy)',
                      mb: 3
                    }}
                  >
                    Benefits of a Heat Pump
                  </Typography>

                  <Grid container spacing={2.5}>
                    {heatPumpBenefits.map((benefit, idx) => (
                      <Grid item xs={12} sm={6} lg={3} key={idx}>
                        <Box
                          sx={{
                            height: '100%',
                            p: { xs: 2.5, sm: 3 },
                            backgroundColor: '#ffffff',
                            borderRadius: '14px',
                            border: '1px solid #e2e8f0',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                            transition: 'all 0.25s ease',
                            '&:hover': {
                              transform: 'translateY(-4px)',
                              borderColor: 'var(--blue)',
                              boxShadow: '0 10px 24px rgba(19, 148, 205, 0.1)'
                            }
                          }}
                        >
                          <Box
                            sx={{
                              width: 44,
                              height: 44,
                              borderRadius: '10px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: 'rgba(19, 148, 205, 0.08)',
                              color: 'var(--blue)',
                              mb: 1.75
                            }}
                          >
                            <benefit.Icon sx={{ fontSize: 24 }} />
                          </Box>
                          <Typography
                            variant="h4"
                            sx={{
                              fontSize: '1.08rem',
                              fontWeight: 700,
                              color: 'var(--navy)',
                              mb: 1
                            }}
                          >
                            {benefit.title}
                          </Typography>
                          <Typography className="para" sx={{ fontSize: '0.94rem !important', lineHeight: 1.65, m: 0 }}>
                            {benefit.desc}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                {/* H3: Is a Heat Pump Right for Every Home? */}
                <Box
                  mt={4}
                  p={{ xs: 3, sm: 4 }}
                  sx={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: { xs: '1.25rem', md: '1.45rem' },
                      fontWeight: 700,
                      color: 'var(--navy)',
                      mb: 1.5
                    }}
                  >
                    Is a Heat Pump Right for Every Home?
                  </Typography>
                  <Typography className="para" sx={{ fontSize: '1.02rem !important', lineHeight: 1.8, m: 0 }}>
                    A heat pump isn&apos;t the best fit for every home. If you currently heat with natural gas, switching may not lower your heating bills in every case. We check your home&apos;s size, insulation, ducts, and electrical capacity first, and can suggest a hybrid setup with your furnace if it makes more sense.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 7: How Airlinx Heating Helps You Get the Most From the Rebate */}
        <section className="my-md-5 my-4">
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 3, md: 4 }}>
                  <SectionalHeading
                    simpletext="How Airlinx Heating, Cooling & Plumbing Ltd. Helps You Get the Most From the Rebate"
                    variant="h2"
                  />
                </Box>

                <Grid container spacing={{ xs: 2.5, sm: 3, md: 3.5 }}>
                  {airlinxSupportSteps.map((item, idx) => (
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
                          {item.step}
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
                          {item.title}
                        </Typography>
                        <Typography className="para" sx={{ fontSize: '0.95rem !important', lineHeight: 1.65, color: '#555', m: 0 }}>
                          {item.desc}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Box
                  mt={4}
                  p={{ xs: 2.5, sm: 3 }}
                  sx={{
                    backgroundColor: '#f8fafc',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0'
                  }}
                >
                  <Typography className="para" sx={{ fontSize: '1.02rem !important', lineHeight: 1.8, m: 0 }}>
                    You can also explore our{' '}
                    <Link href="/heat-pump/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                      heat pump installation and repair services
                    </Link>
                    , our{' '}
                    <Link href="/rebates-and-promotions/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                      other rebates and promotions
                    </Link>
                    , and{' '}
                    <Link href="/financing-option/" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}>
                      financing options
                    </Link>
                    .
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 8: Protect Yourself From Rebate Scams */}
        <section className="my-md-5 my-4">
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box
                  p={{ xs: 3, sm: 4 }}
                  sx={{
                    backgroundColor: '#f8fafc',
                    borderRadius: '16px',
                    borderLeft: '6px solid var(--blue)',
                    borderTop: '1px solid #e2e8f0',
                    borderRight: '1px solid #e2e8f0',
                    borderBottom: '1px solid #e2e8f0',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                    <Shield sx={{ color: 'var(--blue)', fontSize: 30 }} />
                    <Typography
                      variant="h2"
                      sx={{
                        color: 'var(--navy) !important',
                        fontSize: { xs: '1.4rem', md: '1.8rem' },
                        fontWeight: 700,
                        m: 0
                      }}
                    >
                      Protect Yourself From Rebate Scams
                    </Typography>
                  </Box>
                  <Typography className="para" sx={{ fontSize: '1.02rem !important', lineHeight: 1.8, mb: 1.5 }}>
                    The Government of Canada has warned that some salespeople are going door to door or calling homeowners and using the rebate name to push heat pumps. Environment and Climate Change Canada does not visit homes to sell, inspect, or rent heating equipment, and it does not make marketing calls.
                  </Typography>
                  <Typography className="para" sx={{ fontSize: '1.02rem !important', lineHeight: 1.8, m: 0 }}>
                    To stay safe, contact a licensed HVAC company yourself, ask for written quotes, and be cautious about anyone who pressures you to sign right away. If you believe you have been targeted, report it to your local police and to a consumer protection agency.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* SECTION 9: Heat Pump Rebate FAQs and Free Quote Form */}
        <FaqAndForm
          faq={true}
          faqSimpleTitle="Heat Pump Rebate FAQs"
          faqVariant="h2"
          faqtitleAlign="center"
          faqArr={arrayFaq}
          form={true}
          formBlackTitle="Get a Free"
          formBlueTitle="Quote"
          formVariant="h2"
          formtitleAlign="center"
        />

        {/* SECTION 10: Ready to Plan Your Heat Pump Installation? */}
        <section className="my-md-5 my-4 py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box
                  p={{ xs: 3, sm: 4, md: 5 }}
                  sx={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 6px 24px rgba(0,0,0,0.04)'
                  }}
                >
                  <SectionalHeading
                    simpletext="Ready to Plan Your Heat Pump Installation?"
                    variant="h2"
                  />
                  <Typography className="para" sx={{ mt: 2, fontSize: '1.05rem !important', lineHeight: 1.8 }}>
                    Whether your furnace is failing or you want to upgrade your home heating systems before next winter, we can help you choose an eligible system and prepare for the rebate. Request a free quote or call us today.
                  </Typography>

                  <Box mt={3} sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <BlueFilledBtn navlink={true} btnlink="/contact-us/" btnTitle="Get a Free Quote" />
                    <BlueFilledBtn anchor={true} btnlink="tel:604-363-6622" btnTitle="Call 604-363-6622" />
                  </Box>

                  <Box
                    mt={4}
                    pt={3}
                    sx={{
                      borderTop: '1px solid #e2e8f0'
                    }}
                  >
                    <Typography className="para" sx={{ fontWeight: 600, color: 'var(--navy)', fontSize: '0.98rem !important', mb: 1 }}>
                      Airlinx Heating, Cooling &amp; Plumbing Ltd., 201-3701 Hastings St, Burnaby, BC V5C 2H6.
                    </Typography>
                    <Typography className="para" sx={{ fontSize: '0.95rem !important', lineHeight: 1.75, mb: 1.5 }}>
                      Serving Vancouver, Burnaby, North Vancouver, West Vancouver, Coquitlam, Richmond, New Westminster, Port Moody, Pitt Meadows, Maple Ridge, White Rock and Tsawwassen.
                    </Typography>
                    <Typography className="para" sx={{ fontSize: '0.92rem !important', fontWeight: 700, color: 'var(--navy)', lineHeight: 1.7, mb: 1 }}>
                      <strong>
                        Rebate information is based on publicly available Government of Canada program details and may change. Please confirm current requirements on Canada.ca before applying.
                      </strong>
                    </Typography>
                    <Typography className="para" sx={{ fontSize: '0.92rem !important', color: '#475569', lineHeight: 1.7, m: 0 }}>
                      Source :{' '}
                      <a
                        href="https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'underline' }}
                      >
                        National Heat Pump Rebate
                      </a>
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        {/* Brand Slider */}
        <BrandSlider />
      </main>
    </>
  )
}

export default HeatPumpRebatePage
