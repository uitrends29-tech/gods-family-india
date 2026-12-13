import { Helmet } from "react-helmet-async";

export default function SEO({
  title,
  description,
  path = "",
}) {
  const siteName = "GOD'S FAMILY INDIA";
  const siteUrl = "https://YOUR-DOMAIN.com";

  const pageTitle = title
    ? `${title} | ${siteName}`
    : `${siteName} - ONLINE PRAYER TOWER INDIA`;

  return (
    <Helmet>
      <title>{pageTitle}</title>

      <meta name="description" content={description} />

      <link
        rel="canonical"
        href={`${siteUrl}${path}`}
      />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta
        property="og:url"
        content={`${siteUrl}${path}`}
      />
    </Helmet>
  );
}