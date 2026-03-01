import { Helmet } from 'react-helmet-async'

const DEFAULT_TITLE = 'Tamer Jamal — Fullstack Developer | Web & Mobile Apps'
const DEFAULT_DESCRIPTION =
  'Portfolio of Tamer Jamal, a fullstack developer building modern web platforms, mobile apps, and digital products including Immpression, Flushing Tech, Cry808, and more.'
const DEFAULT_OG_IMAGE = 'https://tamerjamal.dev/og-image.jpg'

function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_OG_IMAGE,
  url = 'https://tamerjamal.dev',
}) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#000000" />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}

export default SEO
