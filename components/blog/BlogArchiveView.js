import { ChevronLeft, ChevronRight } from '@mui/icons-material'
import { Box, Button, Card, CardContent, CardMedia, Container, Grid, Typography } from '@mui/material'
import Link from 'next/link'
import React from 'react'
import Banner from '../../public/blog/blog.webp'
import Styles from '../../styles/Blog.module.css'
import { BlogCommonSidebar, CommonBanner, GreyFilledBtn } from '../components'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const getPageHref = (pageNum) => (pageNum <= 1 ? '/blog/' : `/blog/page/${pageNum}/`)

const decodeHtmlEntities = (str = '') =>
  str
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&rdquo;/g, '”')
    .replace(/&ldquo;/g, '“')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&hellip;/g, '…')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')

const getExcerptText = (rawHtml = '', maxWords = 30) => {
  const plain = decodeHtmlEntities(rawHtml.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
  if (!plain) return ''
  const words = plain.split(' ')
  return words.length > maxWords ? `${words.slice(0, maxWords).join(' ')} [...]` : `${plain} [...]`
}

const BlogArchiveView = ({
  data = [],
  sidebarBlogs = [],
  category = [],
  currentPage = 1,
  totalPages = 1
}) => {
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <>
      <CommonBanner bg={Banner} title={<span className='text--black'>Blog</span>} />
      <section>
        <Container maxWidth='xxl'>
          <Grid container>
            <Grid item xs={12} md={10} className='mx-auto'>
              <Box py={5}>
                <Grid container spacing={5}>
                  <Grid item xs={12} md={8}>
                    {data && data.length > 0 ? (
                      data.map((item) => {
                        const dateParts = (item.date || '').split('T')[0].split('-')
                        const day = dateParts[2] || ''
                        const monthLabel = MONTHS[Number(dateParts[1]) - 1] || ''
                        const featuredImg = item?._embedded?.['wp:featuredmedia']?.[0]
                        const titleText = decodeHtmlEntities(item?.title?.rendered || '')
                        const excerptText = getExcerptText(item?.excerpt?.rendered || '', 30)

                        return (
                          <Card key={item.id || item.slug} className='m-md-5 m-3 shadow-none'>
                            {featuredImg?.source_url ? (
                              <CardMedia
                                component='img'
                                image={featuredImg.source_url}
                                alt={featuredImg.alt_text || titleText || 'Blog image'}
                              />
                            ) : null}
                            <CardContent>
                              <Box className='d-flex flex-md-row flex-column'>
                                <Box className='flex-shrink-0 mb-md-0 mb-3'>
                                  <Box py={0.5} px={2.5} className='bg--blue rounded'>
                                    <Typography className={Styles.date}>{day}</Typography>
                                    <Typography className={Styles.month}>{monthLabel}</Typography>
                                  </Box>
                                </Box>
                                <Box className='flex-grow-1 ms-md-3'>
                                  {titleText && item?.slug ? (
                                    <Typography variant='h2'>
                                      <Link legacyBehavior={true} href={`/blog/${item.slug}/`}>
                                        <a className='text--black'>{titleText}</a>
                                      </Link>
                                    </Typography>
                                  ) : null}
                                  {excerptText ? (
                                    <Typography>{excerptText}</Typography>
                                  ) : null}
                                  <Box mt={3}>
                                    <GreyFilledBtn
                                      navlink={true}
                                      btnlink={item?.slug ? `/blog/${item.slug}/` : null}
                                      btnTitle='Read More'
                                    />
                                  </Box>
                                </Box>
                              </Box>
                            </CardContent>
                          </Card>
                        )
                      })
                    ) : (
                      <Box p={4}>
                        <Typography className='para'>No blog posts found.</Typography>
                      </Box>
                    )}

                    {totalPages > 1 ? (
                      <Box
                        component='nav'
                        aria-label='Blog pagination'
                        mt={5}
                        pt={4}
                        sx={{
                          borderTop: '1px solid #e2e8f0',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: 2
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 1.25
                          }}
                        >
                          {currentPage > 1 ? (
                            <Button
                              component='a'
                              href={getPageHref(currentPage - 1)}
                              variant='outlined'
                              startIcon={<ChevronLeft />}
                              sx={{
                                borderRadius: '999px',
                                borderColor: '#cbd5e1',
                                color: 'var(--navy)',
                                fontWeight: 600,
                                textTransform: 'none',
                                px: 2.25,
                                py: 0.9,
                                '&:hover': {
                                  borderColor: 'var(--blue)',
                                  backgroundColor: 'rgba(19, 148, 205, 0.08)',
                                  color: 'var(--blue)'
                                }
                              }}
                            >
                              Prev
                            </Button>
                          ) : null}

                          {pageNumbers.map((page) => {
                            const isActive = page === currentPage
                            return (
                              <Button
                                key={page}
                                component='a'
                                href={getPageHref(page)}
                                aria-label={`Page ${page}`}
                                aria-current={isActive ? 'page' : undefined}
                                sx={{
                                  minWidth: '42px',
                                  height: '42px',
                                  borderRadius: '999px',
                                  fontWeight: 700,
                                  fontSize: '0.95rem',
                                  backgroundColor: isActive ? 'var(--blue)' : '#ffffff',
                                  color: isActive ? '#ffffff !important' : 'var(--navy)',
                                  border: isActive ? '1px solid var(--blue)' : '1px solid #cbd5e1',
                                  '&:hover': {
                                    backgroundColor: isActive ? 'var(--blue)' : 'rgba(19, 148, 205, 0.08)',
                                    borderColor: 'var(--blue)',
                                    color: isActive ? '#ffffff !important' : 'var(--blue)'
                                  }
                                }}
                              >
                                {page}
                              </Button>
                            )
                          })}

                          {currentPage < totalPages ? (
                            <Button
                              component='a'
                              href={getPageHref(currentPage + 1)}
                              variant='outlined'
                              endIcon={<ChevronRight />}
                              sx={{
                                borderRadius: '999px',
                                borderColor: '#cbd5e1',
                                color: 'var(--navy)',
                                fontWeight: 600,
                                textTransform: 'none',
                                px: 2.25,
                                py: 0.9,
                                '&:hover': {
                                  borderColor: 'var(--blue)',
                                  backgroundColor: 'rgba(19, 148, 205, 0.08)',
                                  color: 'var(--blue)'
                                }
                              }}
                            >
                              Next
                            </Button>
                          ) : null}
                        </Box>
                      </Box>
                    ) : null}
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <BlogCommonSidebar data={sidebarBlogs} category={category} />
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </section>
    </>
  )
}

export default BlogArchiveView
