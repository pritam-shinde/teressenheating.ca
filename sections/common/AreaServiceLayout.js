import {
  AcUnit,
  Apartment,
  ArrowForward,
  Build,
  Business,
  CheckCircleOutline,
  FlashOn,
  Handyman,
  LocalFireDepartment,
  LocationOn,
  Opacity,
  Plumbing,
  Thermostat,
  Tune,
  VerifiedUser,
  Whatshot
} from '@mui/icons-material'
import { Box, Container, Grid, Typography } from '@mui/material'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { BlueFilledBtn, CommonBanner, SectionalHeading } from '../../components/components'
import JsonLd from '../../components/JsonLd'
import DefaultAreaBanner from '../../public/areas/area2.webp'
import BrandSlider from './BrandSlider'
import CertificationSlider from './CertificationSlider'
import FaqAndForm from './FaqAndForm'
import Locations from './Locations'

const ICON_MAP = {
  plumbing: Plumbing,
  water: Opacity,
  tune: Tune,
  build: Build,
  handyman: Handyman,
  emergency: FlashOn,
  thermostat: Thermostat,
  heating: Whatshot,
  fireplace: LocalFireDepartment,
  cooling: AcUnit,
  verified: VerifiedUser,
  apartment: Apartment,
  business: Business,
  location: LocationOn
}

const DEFAULT_SAME_AS = [
  'https://www.facebook.com/profile.php?id=100088431184715',
  'https://www.instagram.com/airlinx.heating/',
  'https://maps.app.goo.gl/E7QUzbgThkiaxwTr5'
]

const AUTO_VARIANTS = ['cards', 'split-list', 'bento-cooling', 'editorial-columns']

const CardHeading = ({ card, fontSize }) => (
  <Typography
    component="h3"
    variant="h3"
    sx={{
      fontSize: fontSize || {
        xs: '1.15rem !important',
        md: '1.12rem !important',
        lg: '1.2rem !important'
      },
      fontWeight: '700 !important',
      color: 'var(--navy)',
      mb: 1,
      lineHeight: '1.35 !important',
      textTransform: 'none !important'
    }}
  >
    {card.href ? (
      <Link
        href={card.href}
        style={{
          color: 'var(--navy)',
          textDecoration: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px'
        }}
      >
        <span>{card.title}</span>
        <ArrowForward sx={{ fontSize: '1rem', color: 'var(--blue)' }} />
      </Link>
    ) : (
      card.title
    )}
  </Typography>
)

const AreaServiceLayout = ({
  cityName,
  meta,
  serviceType,
  banner,
  intro,
  serviceSections = [],
  commercialHighlight,
  neighbourhoods,
  whyChoose,
  faqs = [],
  faqHeading = 'Frequently Asked Questions',
  bottomCta,
  showBrandSlider = true,
  showCertifications = true,
  showLocations = true,
  locationsTitle,
  locationsDescription
}) => {
  const pageTitle = meta?.title || ''
  const pageDesc = meta?.description || ''
  const canonicalUrl = meta?.canonical || ''
  const ogImage = meta?.ogImage || 'https://airlinxheating.ca/home/home-banner.jpg'

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: serviceType || `Plumbing, Heating & Cooling Services ${cityName}`,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Airlinx Heating, Cooling & Plumbing Ltd.',
      image: ogImage,
      '@id': `${canonicalUrl || 'https://airlinxheating.ca/'}#localbusiness`,
      url: canonicalUrl || 'https://airlinxheating.ca/',
      telephone: '+1-604-363-6622',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '201-3701 Hastings St',
        addressLocality: 'Burnaby',
        addressRegion: 'BC',
        postalCode: 'V5C 2H6',
        addressCountry: 'CA'
      },
      ...(cityName
        ? {
            areaServed: {
              '@type': 'City',
              name: cityName
            }
          }
        : {}),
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
      sameAs: DEFAULT_SAME_AS
    }
  }

  const getCardGridSizes = (count, idx) => {
    if (count === 4) {
      return { xs: 12, sm: 6, md: 6 }
    }
    if (count === 5) {
      return idx < 3 ? { xs: 12, sm: 6, md: 4 } : { xs: 12, sm: 6, md: 6 }
    }
    return { xs: 12, sm: 6, md: 4 }
  }

  const renderServiceSection = (sec, secIdx) => {
    const variant = sec.variant || AUTO_VARIANTS[secIdx % AUTO_VARIANTS.length]
    const cards = sec.cards || []
    const accent = sec.accentColor || 'var(--blue)'

    // VARIANT 1: Full-width open editorial hairline matrix (2+3 balanced for 5 items, zero empty void, zero card boxes)
    if (variant === 'split-list') {
      const topRow = cards.length === 5 ? cards.slice(0, 2) : cards
      const bottomRow = cards.length === 5 ? cards.slice(2) : []
      const topMd = cards.length === 5 || cards.length === 4 || cards.length === 2 ? 6 : 4

      const renderEditorialItem = (card, idx, total, isSecondRow = false) => {
        const IconComp = ICON_MAP[card.icon] || Build
        return (
          <Grid item xs={12} md={isSecondRow ? 4 : topMd} key={`${isSecondRow ? 'b' : 't'}-${idx}`}>
            <Box
              sx={{
                height: '100%',
                py: { xs: 2.25, md: 3 },
                pl: { md: idx > 0 ? 3.5 : 0 },
                pr: { md: idx < total - 1 ? 3 : 0 },
                borderLeft: { md: idx > 0 ? '1px solid #e2e8f0' : 'none' },
                borderTop: { xs: idx > 0 || isSecondRow ? '1px solid #e2e8f0' : 'none', md: 'none' }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.25 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor:
                      accent === 'var(--navy)'
                        ? 'rgba(16, 19, 45, 0.08)'
                        : 'rgba(19, 148, 205, 0.1)',
                    color: accent,
                    flexShrink: 0
                  }}
                >
                  <IconComp sx={{ fontSize: 21 }} />
                </Box>
                <Typography
                  component="h3"
                  variant="h3"
                  sx={{
                    fontSize: {
                      xs: '1.12rem !important',
                      md: '1.15rem !important'
                    },
                    fontWeight: '700 !important',
                    color: 'var(--navy)',
                    lineHeight: '1.35 !important',
                    textTransform: 'none !important',
                    m: 0
                  }}
                >
                  {card.href ? (
                    <Link
                      href={card.href}
                      style={{
                        color: 'var(--navy)',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <span>{card.title}</span>
                      <ArrowForward sx={{ fontSize: '1rem', color: 'var(--blue)' }} />
                    </Link>
                  ) : (
                    card.title
                  )}
                </Typography>
              </Box>
              <Typography
                className="para"
                sx={{ fontSize: '0.97rem !important', lineHeight: 1.75, color: '#555', m: 0 }}
              >
                {card.description}
              </Typography>
            </Box>
          </Grid>
        )
      }

      return (
        <section
          key={sec.id || secIdx}
          style={{
            backgroundColor: sec.background || '#ffffff',
            paddingTop: 'clamp(44px, 5vw, 68px)',
            paddingBottom: 'clamp(44px, 5vw, 68px)'
          }}
        >
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box
                  pb={{ xs: 2.5, md: 3 }}
                  sx={{
                    borderBottom: '1px solid #e2e8f0',
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: { xs: 'flex-start', md: 'flex-end' },
                    justifyContent: 'space-between',
                    gap: 2
                  }}
                >
                  <Box sx={{ maxWidth: '780px' }}>
                    <SectionalHeading simpletext={sec.heading} variant="h2" />
                    {sec.intro ? (
                      <Typography
                        className="para"
                        sx={{ mt: 1.25, fontSize: '1.04rem !important', lineHeight: 1.8, mb: 0 }}
                      >
                        {sec.intro}
                      </Typography>
                    ) : null}
                  </Box>
                  {sec.cta ? (
                    <Box sx={{ flexShrink: 0 }}>
                      <BlueFilledBtn
                        anchor={Boolean(sec.cta.isTel)}
                        navlink={!sec.cta.isTel}
                        btnlink={sec.cta.href}
                        btnTitle={sec.cta.label}
                      />
                    </Box>
                  ) : null}
                </Box>

                <Grid container>
                  {topRow.map((card, idx) => renderEditorialItem(card, idx, topRow.length, false))}
                </Grid>

                {bottomRow.length > 0 ? (
                  <Grid container sx={{ borderTop: { md: '1px solid #e2e8f0' } }}>
                    {bottomRow.map((card, idx) => renderEditorialItem(card, idx, bottomRow.length, true))}
                  </Grid>
                ) : null}
              </Grid>
            </Grid>
          </Container>
        </section>
      )
    }

    // VARIANT 2: Soft cool bento tiles (centered heading + horizontal 2-column icon tiles + full-width spotlight row for 5th card)
    if (variant === 'bento-cooling') {
      const hasOddTrailing = cards.length % 2 === 1 && cards.length >= 3
      const mainTiles = hasOddTrailing ? cards.slice(0, cards.length - 1) : cards
      const trailingCard = hasOddTrailing ? cards[cards.length - 1] : null

      return (
        <section
          key={sec.id || secIdx}
          className="py-md-5 py-4"
          style={{
            background:
              sec.background ||
              'linear-gradient(180deg, #f0f9ff 0%, #f8fafc 100%)'
          }}
        >
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Box mb={{ xs: 3.5, md: 4.5 }} sx={{ textAlign: 'center' }}>
                  <SectionalHeading
                    simpletext={sec.heading}
                    variant="h2"
                    align="center"
                  />
                  {sec.intro ? (
                    <Typography
                      className="para"
                      sx={{
                        mt: 1.5,
                        fontSize: '1.04rem !important',
                        lineHeight: 1.8,
                        maxWidth: '780px',
                        mx: { md: 'auto' }
                      }}
                    >
                      {sec.intro}
                    </Typography>
                  ) : null}
                </Box>

                <Grid container spacing={2.5} alignItems="stretch">
                  {mainTiles.map((card, cardIdx) => {
                    const IconComp = ICON_MAP[card.icon] || AcUnit
                    return (
                      <Grid item xs={12} md={6} key={cardIdx}>
                        <Box
                          sx={{
                            height: '100%',
                            p: { xs: 2.5, sm: 3 },
                            backgroundColor: '#ffffff',
                            borderRadius: '8px',
                            border: '1px solid #e2e8f0',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 2,
                            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)',
                            transition: 'transform 0.25s ease, border-color 0.25s ease',
                            '&:hover': {
                              transform: 'translateY(-3px)',
                              borderColor: 'var(--blue)'
                            }
                          }}
                        >
                          <Box
                            sx={{
                              width: 46,
                              height: 46,
                              borderRadius: '12px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: 'rgba(19, 148, 205, 0.1)',
                              color: 'var(--blue)',
                              flexShrink: 0,
                              mt: '2px'
                            }}
                          >
                            <IconComp sx={{ fontSize: 24 }} />
                          </Box>
                          <Box>
                            <CardHeading card={card} />
                            <Typography
                              className="para"
                              sx={{ fontSize: '0.96rem !important', lineHeight: 1.7, color: '#555', m: 0 }}
                            >
                              {card.description}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                    )
                  })}

                  {trailingCard ? (
                    <Grid item xs={12}>
                      <Box
                        sx={{
                          p: { xs: 2.75, sm: 3.5 },
                          backgroundColor: '#ffffff',
                          borderRadius: '8px',
                          border: '1px solid #e2e8f0',
                          display: 'flex',
                          flexDirection: { xs: 'column', sm: 'row' },
                          alignItems: { xs: 'flex-start', sm: 'center' },
                          gap: { xs: 2, sm: 3 },
                          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)'
                        }}
                      >
                        <Box
                          sx={{
                            width: 52,
                            height: 52,
                            borderRadius: '14px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: 'rgba(19, 148, 205, 0.12)',
                            color: 'var(--blue)',
                            flexShrink: 0
                          }}
                        >
                          {(() => {
                            const IconComp = ICON_MAP[trailingCard.icon] || VerifiedUser
                            return <IconComp sx={{ fontSize: 28 }} />
                          })()}
                        </Box>
                        <Box>
                          <CardHeading card={trailingCard} />
                          <Typography
                            className="para"
                            sx={{ fontSize: '0.98rem !important', lineHeight: 1.75, color: '#444', m: 0 }}
                          >
                            {trailingCard.description}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                  ) : null}
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </section>
      )
    }

    // VARIANT 3: Airy 5/7 horizontal feature list (ideal for 2-3 linked sub-services like Boiler Services)
    if (variant === 'editorial-columns') {
      return (
        <section
          key={sec.id || secIdx}
          style={{
            backgroundColor: sec.background || '#ffffff',
            paddingTop: 'clamp(48px, 5.5vw, 76px)',
            paddingBottom: 'clamp(48px, 5.5vw, 76px)'
          }}
        >
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
                  <Grid item xs={12} md={5}>
                    <Box sx={{ pr: { md: 2 } }}>
                      <SectionalHeading simpletext={sec.heading} variant="h2" />
                      {sec.intro ? (
                        <Typography
                          className="para"
                          sx={{ mt: 2, fontSize: '1.05rem !important', lineHeight: 1.85, mb: 0 }}
                        >
                          {sec.intro}
                        </Typography>
                      ) : null}
                    </Box>
                  </Grid>

                  <Grid item xs={12} md={7}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.25 }}>
                      {cards.map((card, cardIdx) => {
                        const IconComp = ICON_MAP[card.icon] || Build
                        return (
                          <Box
                            key={cardIdx}
                            sx={{
                              p: { xs: 2.5, sm: 3 },
                              backgroundColor: '#f8fafc',
                              borderRadius: '16px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: { xs: 2, sm: 2.5 },
                              transition: 'transform 0.2s ease, background-color 0.2s ease',
                              '&:hover': {
                                backgroundColor: '#f1f5f9',
                                transform: 'translateX(4px)'
                              }
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: { xs: 2, sm: 2.5 } }}>
                              <Box
                                sx={{
                                  width: 46,
                                  height: 46,
                                  borderRadius: '50%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  backgroundColor: '#ffffff',
                                  color: accent,
                                  boxShadow: '0 4px 12px rgba(16, 19, 45, 0.06)',
                                  flexShrink: 0,
                                  mt: '2px'
                                }}
                              >
                                <IconComp sx={{ fontSize: 22 }} />
                              </Box>
                              <Box>
                                <Typography
                                  component="h3"
                                  variant="h3"
                                  sx={{
                                    fontSize: {
                                      xs: '1.14rem !important',
                                      md: '1.2rem !important'
                                    },
                                    fontWeight: '700 !important',
                                    color: 'var(--navy)',
                                    mb: 0.75,
                                    lineHeight: '1.35 !important',
                                    textTransform: 'none !important'
                                  }}
                                >
                                  {card.href ? (
                                    <Link
                                      href={card.href}
                                      style={{
                                        color: 'var(--navy)',
                                        textDecoration: 'none'
                                      }}
                                    >
                                      {card.title}
                                    </Link>
                                  ) : (
                                    card.title
                                  )}
                                </Typography>
                                <Typography
                                  className="para"
                                  sx={{ fontSize: '0.97rem !important', lineHeight: 1.72, color: '#555', m: 0 }}
                                >
                                  {card.description}
                                </Typography>
                              </Box>
                            </Box>

                            {card.href ? (
                              <Link
                                href={card.href}
                                aria-label={card.title}
                                style={{
                                  width: 38,
                                  height: 38,
                                  borderRadius: '50%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  backgroundColor: '#ffffff',
                                  color: 'var(--blue)',
                                  boxShadow: '0 2px 8px rgba(16, 19, 45, 0.06)',
                                  flexShrink: 0,
                                  textDecoration: 'none'
                                }}
                              >
                                <ArrowForward sx={{ fontSize: 18 }} />
                              </Link>
                            ) : null}
                          </Box>
                        )
                      })}
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </section>
      )
    }

    // PLAIN NO-CARD NO-ICON STACKED LIST WITH OPTIONAL SIDE IMAGE ('plain-columns')
    if (variant === 'plain-columns') {
      const bgColor = sec.background || '#f8fafc'

      return (
        <section
          key={sec.id || secIdx}
          className="py-md-5 py-4"
          style={{ backgroundColor: bgColor }}
        >
          <Container maxWidth="xxl">
            <Grid container>
              <Grid item xs={12} md={10} className="mx-auto">
                <Grid
                  container
                  spacing={{ xs: 3.5, md: 5 }}
                  alignItems="center"
                >
                  <Grid item xs={12} md={sec.sideImage ? 7 : 12}>
                    <Box mb={{ xs: 2.5, md: 3.5 }}>
                      <SectionalHeading simpletext={sec.heading} variant="h2" />
                      {sec.intro ? (
                        <Typography
                          className="para"
                          sx={{
                            mt: 1.5,
                            fontSize: '1.04rem !important',
                            lineHeight: 1.8,
                            maxWidth: sec.sideImage ? '100%' : '900px'
                          }}
                        >
                          {sec.intro}
                        </Typography>
                      ) : null}
                    </Box>

                    {cards.length > 0 ? (
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 3,
                          maxWidth: sec.sideImage ? '100%' : '920px'
                        }}
                      >
                        {cards.map((card, cardIdx) => (
                          <Box key={cardIdx}>
                            <CardHeading card={card} />
                            <Typography
                              className="para"
                              sx={{
                                fontSize: '0.98rem !important',
                                lineHeight: 1.78,
                                color: '#555',
                                m: 0
                              }}
                            >
                              {card.description}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    ) : null}
                  </Grid>

                  {sec.sideImage ? (
                    <Grid item xs={12} md={5}>
                      <Box
                        sx={{
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 4px 16px rgba(16, 19, 45, 0.06)',
                          backgroundColor: '#ffffff'
                        }}
                      >
                        <Image
                          src={sec.sideImage}
                          alt={sec.sideImageAlt || sec.heading}
                          title={sec.sideImageTitle || sec.heading}
                          sizes="(max-width: 900px) 100vw, 40vw"
                          style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                      </Box>
                    </Grid>
                  ) : null}
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </section>
      )
    }

    // DEFAULT VARIANT ('cards') & SINGLE CARD LIST ('open-grid')
    const isOpenGrid = variant === 'open-grid'
    const bgColor = sec.background || '#f8fafc'
    const cardBg = bgColor === '#f8fafc' ? '#ffffff' : '#f8fafc'

    return (
      <section
        key={sec.id || secIdx}
        className="py-md-5 py-4"
        style={{ backgroundColor: bgColor }}
      >
        <Container maxWidth="xxl">
          <Grid container>
            <Grid item xs={12} md={10} className="mx-auto">
              <Box mb={{ xs: 3, md: 4.5 }}>
                <SectionalHeading simpletext={sec.heading} variant="h2" />
                {sec.intro ? (
                  <Typography
                    className="para"
                    sx={{
                      mt: 1.5,
                      fontSize: '1.04rem !important',
                      lineHeight: 1.8,
                      maxWidth: '900px'
                    }}
                  >
                    {sec.intro}
                  </Typography>
                ) : null}
              </Box>

              {cards.length > 0 ? (
                isOpenGrid ? (
                  <Box
                    sx={{
                      p: { xs: 2.5, sm: 3.5, md: 4 },
                      backgroundColor: cardBg,
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2.75
                    }}
                  >
                    {cards.map((card, cardIdx) => {
                      const IconComp = ICON_MAP[card.icon] || Build
                      return (
                        <Box
                          key={cardIdx}
                          sx={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: { xs: 2, sm: 2.5 }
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
                              backgroundColor: 'rgba(19, 148, 205, 0.1)',
                              color: accent,
                              flexShrink: 0,
                              mt: '2px'
                            }}
                          >
                            <IconComp sx={{ fontSize: 23 }} />
                          </Box>
                          <Box>
                            <CardHeading card={card} />
                            <Typography
                              className="para"
                              sx={{
                                fontSize: '0.98rem !important',
                                lineHeight: 1.75,
                                color: '#555',
                                m: 0
                              }}
                            >
                              {card.description}
                            </Typography>
                          </Box>
                        </Box>
                      )
                    })}
                  </Box>
                ) : (
                  <Grid container spacing={3} alignItems="stretch">
                    {cards.map((card, cardIdx) => {
                      const IconComp = ICON_MAP[card.icon] || Build
                      const gridSizes = getCardGridSizes(cards.length, cardIdx)

                      return (
                        <Grid
                          item
                          xs={gridSizes.xs}
                          sm={gridSizes.sm}
                          md={gridSizes.md}
                          key={cardIdx}
                        >
                          <Box
                            sx={{
                              height: '100%',
                              p: { xs: 2.5, md: 3, lg: 3.25 },
                              backgroundColor: cardBg,
                              borderRadius: '8px',
                              border: '1px solid #e2e8f0',
                              boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                              display: 'flex',
                              flexDirection: 'column',
                              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                              '&:hover': {
                                transform: 'translateY(-3px)',
                                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.06)'
                              }
                            }}
                          >
                            <Box
                              sx={{
                                width: 46,
                                height: 46,
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: 'rgba(19, 148, 205, 0.1)',
                                color: accent,
                                mb: 2,
                                flexShrink: 0
                              }}
                            >
                              <IconComp sx={{ fontSize: 25 }} />
                            </Box>

                            <CardHeading card={card} />

                            <Typography
                              className="para"
                              sx={{
                                fontSize: '0.96rem !important',
                                lineHeight: 1.72,
                                color: '#555',
                                m: 0
                              }}
                            >
                              {card.description}
                            </Typography>
                          </Box>
                        </Grid>
                      )
                    })}
                  </Grid>
                )
              ) : null}
            </Grid>
          </Grid>
        </Container>
      </section>
    )
  }

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content="index, follow" />
        {canonicalUrl ? <link rel="canonical" href={canonicalUrl} /> : null}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Airlinx Heating, Cooling & Plumbing Ltd." />
        <meta property="og:locale" content="en_CA" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        {canonicalUrl ? <meta property="og:url" content={canonicalUrl} /> : null}
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={ogImage} />
      </Head>

      <JsonLd faqArr={faqs} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <main>
        {/* H1 HERO BANNER */}
        <CommonBanner
          bg={banner?.bg || DefaultAreaBanner}
          bgPosition={banner?.bgPosition || { xs: '78% center', md: 'right center' }}
          desktopBgPosition={banner?.desktopBgPosition || 'right center'}
          mobileOverlay={
            banner?.mobileOverlay ||
            'linear-gradient(rgba(9, 26, 51, 0.56), rgba(9, 26, 51, 0.56))'
          }
          desktopOverlay={
            banner?.desktopOverlay ||
            'linear-gradient(to right, rgba(9, 26, 51, 0.45) 0%, rgba(9, 26, 51, 0.22) 55%, rgba(9, 26, 51, 0.05) 100%)'
          }
          title={
            <Box
              component="span"
              sx={{
                display: 'block',
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.65)'
              }}
            >
              {banner?.title}
            </Box>
          }
          sx={{
            '& .BannerTitle': {
              fontSize: {
                xs: '1.75rem !important',
                sm: '2.2rem !important',
                md: '2.75rem !important',
                lg: '3.35rem !important',
                xl: '3.85rem !important'
              },
              lineHeight: '1.18 !important',
              letterSpacing: '0.4px !important',
              maxWidth: { xs: '100%', md: '720px', lg: '880px', xl: '1040px' }
            }
          }}
          color="#fff"
          variant="h1"
        />

        {/* SECTION 1: City Photo + Local Intro */}
        {intro ? (
          <section className="py-md-5 py-4" style={{ backgroundColor: '#ffffff' }}>
            <Container maxWidth="xxl">
              <Grid container>
                <Grid item xs={12} md={10} className="mx-auto">
                  <Grid container spacing={{ xs: 3.5, md: 5 }} alignItems="center">
                    {intro.image ? (
                      <Grid item xs={12} md={5}>
                        <Box
                          sx={{
                            borderRadius: '16px',
                            overflow: 'hidden',
                            border: '1px solid #e2e8f0',
                            boxShadow: '0 10px 30px rgba(16, 19, 45, 0.1)'
                          }}
                        >
                          <Image
                            src={intro.image}
                            alt={intro.imageAlt || `${cityName} HVAC & Plumbing Service`}
                            title={intro.imageTitle || intro.imageAlt || cityName}
                            priority
                            sizes="(max-width: 900px) 100vw, 38vw"
                            style={{
                              width: '100%',
                              height: 'auto',
                              display: 'block'
                            }}
                          />
                        </Box>
                      </Grid>
                    ) : null}

                    <Grid item xs={12} md={intro.image ? 7 : 12}>
                      <Box>
                        <SectionalHeading simpletext={intro.heading} variant="h2" />

                        {(intro.paragraphs || []).map((para, idx) => (
                          <Typography
                            key={idx}
                            className="para"
                            sx={{
                              mt: idx === 0 ? 2 : 1.5,
                              fontSize: '1.04rem !important',
                              lineHeight: 1.8
                            }}
                          >
                            {para}
                          </Typography>
                        ))}

                        <Box mt={3} sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                          {intro.primaryCta ? (
                            <BlueFilledBtn
                              anchor={Boolean(intro.primaryCta.isTel)}
                              navlink={!intro.primaryCta.isTel}
                              btnlink={intro.primaryCta.href}
                              btnTitle={intro.primaryCta.label}
                            />
                          ) : null}
                          {intro.secondaryCta ? (
                            <BlueFilledBtn
                              anchor={Boolean(intro.secondaryCta.isTel)}
                              navlink={!intro.secondaryCta.isTel}
                              btnlink={intro.secondaryCta.href}
                              btnTitle={intro.secondaryCta.label}
                            />
                          ) : null}
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Container>
          </section>
        ) : null}

        {/* SECTION 2..N: Configurable Service Sections With Varied Layouts */}
        {serviceSections.map((sec, secIdx) => renderServiceSection(sec, secIdx))}

        {/* SECTION: Commercial HVAC Highlight Card (Matches Page Card Styling) */}
        {commercialHighlight ? (
          <section className="py-md-5 py-4" style={{ backgroundColor: '#f8fafc' }}>
            <Container maxWidth="xxl">
              <Grid container>
                <Grid item xs={12} md={10} className="mx-auto">
                  <Box
                    p={{ xs: 3, sm: 4, md: 4.5 }}
                    sx={{
                      backgroundColor: '#ffffff',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
                    }}
                  >
                    <Grid container spacing={3} alignItems="center">
                      <Grid item xs={12} md={8}>
                        <Box
                          sx={{
                            width: 46,
                            height: 46,
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: 'rgba(19, 148, 205, 0.1)',
                            color: 'var(--blue)',
                            mb: 2
                          }}
                        >
                          <Apartment sx={{ fontSize: 25 }} />
                        </Box>
                        <SectionalHeading simpletext={commercialHighlight.heading} variant="h2" />
                        <Typography
                          className="para"
                          sx={{ mt: 1.25, fontSize: '1.03rem !important', lineHeight: 1.8, color: '#555', mb: 0 }}
                        >
                          {commercialHighlight.description}
                        </Typography>
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        md={4}
                        sx={{
                          display: 'flex',
                          justifyContent: { xs: 'flex-start', md: 'flex-end' }
                        }}
                      >
                        <BlueFilledBtn
                          navlink={true}
                          btnlink={commercialHighlight.ctaHref || '/commercial-hvac/'}
                          btnTitle={commercialHighlight.ctaLabel || 'See commercial HVAC'}
                        />
                      </Grid>
                    </Grid>
                  </Box>
                </Grid>
              </Grid>
            </Container>
          </section>
        ) : null}

        {/* SECTION: Neighbourhoods (Deep Navy Contrast Feature Band) */}
        {neighbourhoods ? (
          <section
            className="py-md-5 py-5"
            style={{
              background: 'linear-gradient(135deg, #0b2239 0%, #10132d 100%)'
            }}
          >
            <Container maxWidth="xxl">
              <Grid container>
                <Grid item xs={12} md={10} className="mx-auto">
                  <Grid container spacing={{ xs: 3.5, md: 5 }} alignItems="flex-start">
                    <Grid item xs={12} lg={4}>
                      <Typography
                        component="h2"
                        variant="h2"
                        sx={{
                          color: '#ffffff !important',
                          fontSize: { xs: '1.45rem !important', md: '1.75rem !important' },
                          fontWeight: '700 !important',
                          lineHeight: '1.3 !important',
                          mb: 2
                        }}
                      >
                        {neighbourhoods.heading}
                      </Typography>

                      {neighbourhoods.intro ? (
                        <Typography
                          sx={{
                            fontSize: '1.02rem !important',
                            lineHeight: 1.75,
                            color: '#cbd5e1 !important',
                            mb: 2
                          }}
                        >
                          {neighbourhoods.intro}
                        </Typography>
                      ) : null}

                      {neighbourhoods.footer ? (
                        <Typography
                          sx={{
                            fontSize: '0.98rem !important',
                            lineHeight: 1.75,
                            color: '#7dd3fc !important',
                            fontWeight: 500,
                            pt: 1.5,
                            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
                            m: 0
                          }}
                        >
                          {neighbourhoods.footer}
                        </Typography>
                      ) : null}
                    </Grid>

                    <Grid item xs={12} lg={8}>
                      <Grid container spacing={2.5}>
                        {(neighbourhoods.items || []).map((item, idx) => (
                          <Grid item xs={12} sm={6} key={idx}>
                            <Box
                              sx={{
                                height: '100%',
                                p: { xs: 2.5, sm: 3 },
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                borderRadius: '14px',
                                border: '1px solid rgba(255, 255, 255, 0.12)',
                                transition: 'background-color 0.25s ease, border-color 0.25s ease',
                                '&:hover': {
                                  backgroundColor: 'rgba(255, 255, 255, 0.09)',
                                  borderColor: 'rgba(56, 189, 248, 0.5)'
                                }
                              }}
                            >
                              <Typography
                                component="h3"
                                variant="h3"
                                sx={{
                                  fontSize: '1.05rem !important',
                                  fontWeight: '700 !important',
                                  color: '#ffffff !important',
                                  lineHeight: '1.35 !important',
                                  textTransform: 'none !important',
                                  mb: 1.25
                                }}
                              >
                                {(item.area || '').replace(/:\s*$/, '')}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: '0.95rem !important',
                                  lineHeight: 1.7,
                                  color: '#cbd5e1 !important',
                                  m: 0
                                }}
                              >
                                {item.details}
                              </Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Container>
          </section>
        ) : null}

        {/* SECTION: Why Choose Airlinx (Clean White Editorial + Hairline Proof Rows) */}
        {whyChoose ? (
          <section className="py-md-5 py-4" style={{ backgroundColor: '#ffffff' }}>
            <Container maxWidth="xxl">
              <Grid container>
                <Grid item xs={12} md={10} className="mx-auto">
                  <Grid container spacing={{ xs: 3.5, md: 5 }} alignItems="center">
                    <Grid item xs={12} md={5}>
                      <SectionalHeading simpletext={whyChoose.heading} variant="h2" />
                      {whyChoose.intro ? (
                        <Typography
                          className="para"
                          sx={{ mt: 1.5, fontSize: '1.04rem !important', lineHeight: 1.8 }}
                        >
                          {whyChoose.intro}
                        </Typography>
                      ) : null}
                      {whyChoose.footer ? (
                        <Typography
                          className="para"
                          sx={{ mt: 1.5, fontSize: '1rem !important', lineHeight: 1.78 }}
                        >
                          {whyChoose.footer}
                        </Typography>
                      ) : null}
                    </Grid>

                    <Grid item xs={12} md={7}>
                      <Box sx={{ borderTop: '1px solid #e2e8f0' }}>
                        {(whyChoose.bullets || []).map((bullet, idx) => (
                          <Box
                            key={idx}
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 2,
                              py: 2.25,
                              px: { xs: 0.5, sm: 1.5 },
                              borderBottom: '1px solid #e2e8f0'
                            }}
                          >
                            <Box
                              sx={{
                                width: 34,
                                height: 34,
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: 'rgba(19, 148, 205, 0.1)',
                                color: 'var(--blue)',
                                flexShrink: 0
                              }}
                            >
                              <CheckCircleOutline sx={{ fontSize: 20 }} />
                            </Box>
                            <Typography
                              sx={{
                                fontSize: '1.03rem !important',
                                fontWeight: 600,
                                color: 'var(--navy) !important',
                                lineHeight: 1.5,
                                m: 0
                              }}
                            >
                              {bullet}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Container>
          </section>
        ) : null}

        {/* Existing Shared Brand Slider */}
        {showBrandSlider ? <BrandSlider /> : null}

        {/* Existing Shared Certification Slider */}
        {showCertifications ? <CertificationSlider /> : null}

        {/* Existing Shared "Areas we serve in" Section */}
        {showLocations ? (
          <Locations title={locationsTitle} description={locationsDescription} />
        ) : null}

        {/* FAQs Accordion + Free Quote Form */}
        <FaqAndForm
          faq={Boolean(faqs && faqs.length > 0)}
          faqSimpleTitle={faqHeading}
          faqtitleAlign="left"
          faqVariant="h2"
          faqArr={faqs}
          form={true}
          formBlackTitle="Get a Free"
          formBlueTitle="Quote"
          formVariant="h2"
          formtitleAlign="left"
        />

        {/* Final Bottom Service Callout Band */}
        {bottomCta ? (
          <section className="py-md-5 py-4" style={{ backgroundColor: '#ffffff' }}>
            <Container maxWidth="xxl">
              <Grid container>
                <Grid item xs={12} md={10} className="mx-auto">
                  <Box
                    p={{ xs: 3.5, sm: 4.5, md: 5.5 }}
                    sx={{
                      background: 'linear-gradient(135deg, #f3f9fd 0%, #e8f4fb 100%)',
                      borderRadius: '12px',
                      border: '1px solid #d4e8f5',
                      boxShadow: '0 8px 24px rgba(16, 19, 45, 0.05)',
                      textAlign: 'center',
                      '& .cta-primary .blueFilledBtn': {
                        backgroundColor: 'var(--blue) !important',
                        color: '#ffffff !important',
                        borderColor: 'var(--blue) !important',
                        fontWeight: '700 !important'
                      },
                      '& .cta-primary .blueFilledBtn:hover': {
                        backgroundColor: '#0f7fb3 !important',
                        borderColor: '#0f7fb3 !important'
                      },
                      '& .cta-secondary .blueFilledBtn': {
                        backgroundColor: '#ffffff !important',
                        color: 'var(--navy) !important',
                        border: '1.5px solid var(--navy) !important',
                        fontWeight: '700 !important'
                      },
                      '& .cta-secondary .blueFilledBtn:hover': {
                        backgroundColor: 'var(--navy) !important',
                        color: '#ffffff !important',
                        borderColor: 'var(--navy) !important'
                      }
                    }}
                  >
                    <Typography
                      component="h2"
                      variant="h2"
                      sx={{
                        color: 'var(--navy) !important',
                        fontSize: { xs: '1.5rem !important', md: '2rem !important' },
                        fontWeight: '700 !important',
                        mb: 1.5
                      }}
                    >
                      {bottomCta.heading}
                    </Typography>
                    <Typography
                      sx={{
                        color: '#475569 !important',
                        fontSize: '1.05rem !important',
                        lineHeight: 1.7,
                        maxWidth: '920px',
                        mx: 'auto',
                        mb: 3
                      }}
                    >
                      {bottomCta.description}
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: 2
                      }}
                    >
                      {bottomCta.primaryCta ? (
                        <Box className="cta-primary">
                          <BlueFilledBtn
                            anchor={Boolean(bottomCta.primaryCta.isTel)}
                            navlink={!bottomCta.primaryCta.isTel}
                            btnlink={bottomCta.primaryCta.href}
                            btnTitle={bottomCta.primaryCta.label}
                          />
                        </Box>
                      ) : null}
                      {bottomCta.secondaryCta ? (
                        <Box className="cta-secondary">
                          <BlueFilledBtn
                            anchor={Boolean(bottomCta.secondaryCta.isTel)}
                            navlink={!bottomCta.secondaryCta.isTel}
                            btnlink={bottomCta.secondaryCta.href}
                            btnTitle={bottomCta.secondaryCta.label}
                          />
                        </Box>
                      ) : null}
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Container>
          </section>
        ) : null}
      </main>
    </>
  )
}

export default AreaServiceLayout
