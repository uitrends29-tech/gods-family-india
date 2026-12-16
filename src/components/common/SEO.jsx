
import { Helmet } from "react-helmet-async";

export default function SEO({
  title,
  description,
  path = "",
  image = "/og-image.jpg",
}) {
  const siteName = "GOD'S FAMILY INDIA";
  const siteUrl = "https://www.onlineprayertower.org";

  const defaultDescription =
    "GOD'S FAMILY INDIA - ONLINE PRAYER TOWER INDIA. Share your prayer requests and connect with our ministry for prayer support.";

  const pageTitle = title
    ? `${title} | ${siteName}`
    : `${siteName} - ONLINE PRAYER TOWER INDIA`;

  const pageDescription = description || defaultDescription;

  const canonicalUrl = `${siteUrl}${path.startsWith("/") || !path ? path : `/${path}`}`;

  const imageUrl = image.startsWith("http")
    ? image
    : `${siteUrl}${image.startsWith("/") ? image : `/${image}`}`;

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="robots" content="index, follow" />

      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph - Facebook / WhatsApp */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={siteName} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
}
