import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Al Nouras Waste Collection & Transporting LLC';

/**
 * Per-page SEO metadata manager powered by react-helmet-async.
 */
export default function SEO({
  title,
  description = 'Al Nouras Waste Collection and Transporting LLC is a Dubai Municipality approved and ISO certified waste transporting company serving Dubai, UAE.',
  keywords = 'Al Nouras, waste collection Dubai, waste transporting Dubai, Dubai Municipality approved waste management, hazardous waste Dubai, medical waste Dubai, skip rental Dubai',
  isHome = false,
}) {
  const pageTitle = isHome
    ? `${SITE_NAME} | Dubai, UAE`
    : `${title} | ${SITE_NAME}`;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
