import Head from 'next/head'

const DEFAULT_SITE_NAME = 'Airlinx Heating, Cooling & Plumbing Ltd.'
const DEFAULT_OG_IMAGE = 'https://airlinxheating.ca/home/home-banner.jpg'

const SeoHead = ({
  title,
  description,
  canonical,
  robots = 'index, follow',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt,
  twitterCard = 'summary_large_image',
  children,
}) => {
  const resolvedImage = ogImage || DEFAULT_OG_IMAGE
  const resolvedAlt = ogImageAlt || title || DEFAULT_SITE_NAME

  return (
    <Head>
      {title ? <title>{title}</title> : null}
      {description !== undefined ? (
        <meta name="description" content={description} />
      ) : null}
      {robots ? <meta name="robots" content={robots} /> : null}
      {canonical ? <link rel="canonical" href={canonical} /> : null}

      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={DEFAULT_SITE_NAME} />
      <meta property="og:locale" content="en_CA" />
      {title ? <meta property="og:title" content={title} /> : null}
      {description ? <meta property="og:description" content={description} /> : null}
      {canonical ? <meta property="og:url" content={canonical} /> : null}
      <meta property="og:image" content={resolvedImage} />
      <meta property="og:image:alt" content={resolvedAlt} />

      <meta name="twitter:card" content={twitterCard} />
      {title ? <meta name="twitter:title" content={title} /> : null}
      {description ? <meta name="twitter:description" content={description} /> : null}
      <meta name="twitter:image" content={resolvedImage} />

      {children}
    </Head>
  )
}

export default SeoHead
