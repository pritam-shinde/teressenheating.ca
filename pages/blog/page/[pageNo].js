import Head from 'next/head'
import React from 'react'
import BlogArchiveView from '../../../components/blog/BlogArchiveView'
import {
  BLOGS_PER_PAGE,
  blog_slugs,
  blog_slugs_string,
  filterAllowedBlogs,
  getPaginatedBlogs,
  sanitizePostSummary,
  sanitizeSidebarBlogs
} from '../../../constants/blog-constant'
import fallbackBlogs from '../../../constants/fallback-blogs.json'

export const getStaticPaths = async () => {
  const totalPages = Math.max(1, Math.ceil(Object.keys(blog_slugs).length / BLOGS_PER_PAGE))
  const paths = []
  for (let page = 2; page <= totalPages; page += 1) {
    paths.push({ params: { pageNo: String(page) } })
  }
  return {
    paths,
    fallback: 'blocking'
  }
}

export const getStaticProps = async (context) => {
  const { pageNo } = context.params
  const pageNum = Number(pageNo)

  if (!Number.isInteger(pageNum) || pageNum < 1) {
    return { notFound: true }
  }

  if (pageNum === 1) {
    return {
      redirect: {
        destination: '/blog/',
        permanent: true
      }
    }
  }

  try {
    const res = await fetch(
      `https://api.teressenheating.ca/index.php/wp-json/wp/v2/posts?_embed=true&per_page=100&slug=${blog_slugs_string}`,
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          Accept: 'application/json'
        },
        signal: AbortSignal.timeout(8000)
      }
    )
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const rawData = await res.json()
    const allowed = filterAllowedBlogs(rawData).map(sanitizePostSummary).filter(Boolean)
    if (!allowed || allowed.length === 0) throw new Error('Empty posts returned')

    const { allSortedPosts, posts, totalPosts, totalPages, currentPage } = getPaginatedBlogs(
      allowed,
      pageNum,
      BLOGS_PER_PAGE
    )

    if (currentPage > totalPages || posts.length === 0) {
      return { notFound: true }
    }

    return {
      props: {
        data: posts,
        sidebarBlogs: sanitizeSidebarBlogs(allSortedPosts),
        category: [],
        currentPage,
        totalPages,
        totalPosts
      },
      revalidate: 60
    }
  } catch (error) {
    console.warn(`Using fallback blog data for /blog/page/${pageNo}:`, error.message)
    const { allSortedPosts, posts, totalPosts, totalPages, currentPage } = getPaginatedBlogs(
      fallbackBlogs.summary || [],
      pageNum,
      BLOGS_PER_PAGE
    )

    if (currentPage > totalPages || posts.length === 0) {
      return { notFound: true }
    }

    return {
      props: {
        data: posts,
        sidebarBlogs: sanitizeSidebarBlogs(allSortedPosts),
        category: [],
        currentPage,
        totalPages,
        totalPosts
      },
      revalidate: 60
    }
  }
}

const BlogPagination = ({ data, sidebarBlogs, category, currentPage, totalPages, totalPosts }) => {
  return (
    <>
      <Head>
        <title>HVAC, Heating &amp; Cooling Advice Blogs - Airlinx Heating</title>
        <meta
          name='description'
          content='Stay comfortable all year! Explore the Airlinx Heating blog for expert advice on furnace maintenance, AC energy savings, and troubleshooting tips.'
        />
        <meta name='robots' content='index, follow' />
        <link rel='canonical' href='https://airlinxheating.ca/blog/' />
      </Head>
      <main>
        <BlogArchiveView
          data={data}
          sidebarBlogs={sidebarBlogs}
          category={category}
          currentPage={currentPage}
          totalPages={totalPages}
          totalPosts={totalPosts}
        />
      </main>
    </>
  )
}

export default BlogPagination
