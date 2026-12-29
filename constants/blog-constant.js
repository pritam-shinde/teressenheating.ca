export const blog_slugs = {
    "why-you-should-be-doing-regular-air-conditioning-service": true,
    "the-importance-and-benefits-of-boiler-repair-service-and-maintenance": true,
    "5-common-causes-to-do-regular-heating-and-air-conditioning-services": true,
    "what-to-know-before-hiring-a-company-for-air-conditioning-maintenance-services-in-canada": true,
    "the-complete-guide-to-hvac-services-for-commercial-buildings-and-what-you-need-to-know": true,
    "why-you-need-a-heating-and-air-conditioning-repair-in-your-home": true,
    "how-to-keep-mice-out-of-heat-pump": true,
    "what-is-hvac": true,
    "heat-pump-vs-air-conditioning-unit": true,
    "boiler-maintenance-guide": true,
    "how-does-a-tankless-hot-water-heater-work": true,
    "why-fall-is-the-best-time-for-furnace-maintenance": true,
    "hot-water-tank-maintenance-guide": true,
    "how-does-a-furnace-work": true,
    "how-often-should-you-service-your-furnace": true,
    "how-to-lower-heating-bill": true,
    "furnace-maintenance-checklist": true,
    "tankless-water-heater-maintenance-tips": true,
    "how-to-organize-your-furnace-room": true,
    "why-regular-boiler-servicing-is-important": true
};

export const blog_slugs_string = Object.keys(blog_slugs).join(",");

export const BLOGS_PER_PAGE = 10;

export const isAllowedBlogSlug = (slug) => {
    return Boolean(slug && blog_slugs[slug]);
};

export const filterAllowedBlogs = (blogs) => {
    if (!Array.isArray(blogs)) return [];
    return blogs.filter((item) => item && item.slug && blog_slugs[item.slug]);
};

export const sortBlogsByDateDesc = (blogs) => {
    if (!Array.isArray(blogs)) return [];
    const seen = new Set();
    const unique = [];
    for (const item of blogs) {
        if (item && item.slug && !seen.has(item.slug)) {
            seen.add(item.slug);
            unique.push(item);
        }
    }
    return unique.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
};

export const getPaginatedBlogs = (blogs, page = 1, perPage = BLOGS_PER_PAGE) => {
    const sorted = sortBlogsByDateDesc(filterAllowedBlogs(blogs));
    const totalPosts = sorted.length;
    const totalPages = Math.max(1, Math.ceil(totalPosts / perPage));
    const currentPage = Number.isInteger(page) && page >= 1 ? page : 1;
    const start = (currentPage - 1) * perPage;
    return {
        allSortedPosts: sorted,
        posts: sorted.slice(start, start + perPage),
        totalPosts,
        totalPages,
        currentPage
    };
};

const BRAND_FULL_HTML = 'Airlinx Heating, Cooling &amp; Plumbing Ltd.';

export const normalizeBlogBrandText = (html = '') => {
    if (!html || typeof html !== 'string') return html;
    const masks = [];
    let masked = html.replace(/https?:\/\/[^\s"'<>]+/gi, (m) => {
        masks.push(m);
        return `__BLOG_MASK_${masks.length - 1}__`;
    });
    masked = masked.replace(/Airlinx Heating, Cooling &(?:amp;)? Plumbing Ltd\./gi, (m) => {
        masks.push(m);
        return `__BLOG_MASK_${masks.length - 1}__`;
    });
    masked = masked.replace(/\bAirlinx(?:\s+(?:Heating(?:\s+Ltd\.?)?|heating))?/g, BRAND_FULL_HTML);
    let restored = masked.replace(/__BLOG_MASK_(\d+)__/g, (_, i) => masks[Number(i)]);
    return restored
        .replace(/href=(["'])http:\/\/604-363-6622\1/gi, 'href=$1tel:604-363-6622$1')
        .replace(/(https:\/\/airlinxheating\.ca)?\/boilers-service\//gi, (_, host) => `${host || ''}/boiler-services/`)
        .replace(/(https:\/\/airlinxheating\.ca)?\/boilers-repair\//gi, (_, host) => `${host || ''}/boiler-repair/`)
        .replace(/(https:\/\/airlinxheating\.ca)?\/ac-maintainance\//gi, (_, host) => `${host || ''}/air-conditioning-maintenance/`)
        .replace(/(https:\/\/airlinxheating\.ca)?\/furnace-inspection\//gi, (_, host) => `${host || ''}/furnace/`)
        .replace(/(https:\/\/airlinxheating\.ca)?\/boilers\//gi, (_, host) => `${host || ''}/boiler-services/`);
};

export const sanitizePostSummary = (post) => {
    if (!post) return null;
    return {
        id: post.id || null,
        date: post.date || '',
        slug: post.slug || '',
        title: {
            rendered: post.title?.rendered || ''
        },
        excerpt: {
            rendered: normalizeBlogBrandText(post.excerpt?.rendered || '')
        },
        _embedded: {
            'wp:featuredmedia': post._embedded?.['wp:featuredmedia']?.[0]
                ? [{
                    source_url: post._embedded['wp:featuredmedia'][0].source_url || '',
                    alt_text: post._embedded['wp:featuredmedia'][0].alt_text || ''
                }]
                : []
        }
    };
};

export const sanitizeSidebarBlogs = (blogs) => {
    if (!Array.isArray(blogs)) return [];
    return sortBlogsByDateDesc(filterAllowedBlogs(blogs)).slice(0, 5).map(item => ({
        id: item.id || null,
        date: item.date || '',
        slug: item.slug || '',
        title: {
            rendered: item.title?.rendered || ''
        }
    }));
};

export const sanitizeSingleBlog = (post) => {
    if (!post) return null;
    return {
        id: post.id || null,
        slug: post.slug || '',
        date: post.date || '',
        title: {
            rendered: post.title?.rendered || ''
        },
        content: {
            rendered: normalizeBlogBrandText(post.content?.rendered || '')
        },
        yoast_head_json: {
            title: post.yoast_head_json?.title || '',
            description: post.yoast_head_json?.description || ''
        },
        _embedded: {
            'wp:featuredmedia': post._embedded?.['wp:featuredmedia']?.[0]
                ? [{
                    source_url: post._embedded['wp:featuredmedia'][0].source_url || '',
                    alt_text: post._embedded['wp:featuredmedia'][0].alt_text || ''
                }]
                : []
        }
    };
};

export default blog_slugs;
