import { Helmet } from "react-helmet-async";

const SEO = ({
  title = "SYNTIARO - Empowering Innovation Through Technology",
  description = "SYNTIARO: Empowering innovation through technology. Discover digital solutions that transform ideas into reality.",
  keywords = "innovation, technology, digital solutions, software development, LMS, Syntiaro",
  image = "https://www.syntiaro.com/assets/preview-image.jpg",
  url = "https://www.syntiaro.com/",
  type = "website",
}) => {
  return (
    <Helmet>
      {/* Basic meta tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Syntiaro" />
      <meta name="robots" content="index, follow" />

      {/* Open Graph tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      {/* Twitter Card tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Canonical URL */}
      <link rel="canonical" href={url} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "SYNTIARO",
          url: url,
          description: description,
          logo: `${url}assets/logo.png`,
        })}
      </script>
    </Helmet>
  );
};

export default SEO;
