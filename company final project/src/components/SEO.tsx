import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  url?: string;
  type?: string;
}

export const SEO = ({
  title = "Imprimatur Kenya | Premier Financial Services & Investment Solutions",
  description = "Imprimatur Kenya is your trusted partner for comprehensive financial services, investment management, corporate solutions, and risk management in Kenya and East Africa. Bold, innovative, and results-driven.",
  keywords = "Imprimatur Kenya, financial services Kenya, investment management Kenya, corporate finance Kenya, risk management Kenya, financial advisory Kenya, wealth management Kenya, business consulting Kenya, East Africa finance, Nairobi financial services",
  ogImage = "https://imprimatur.co.ke/lovable-uploads/IM LOGO.PNG",
  url = "https://imprimatur.co.ke/",
  type = "website"
}: SEOProps) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }

    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    }

    // Update Open Graph meta tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', description);
    }

    const ogImageMeta = document.querySelector('meta[property="og:image"]');
    if (ogImageMeta) {
      ogImageMeta.setAttribute('content', ogImage);
    }

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', url);
    }

    const ogType = document.querySelector('meta[property="og:type"]');
    if (ogType) {
      ogType.setAttribute('content', type);
    }

    // Update Twitter meta tags
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute('content', title);
    }

    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) {
      twitterDescription.setAttribute('content', description);
    }

    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) {
      twitterImage.setAttribute('content', ogImage);
    }

    // Update canonical URL
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', url);
    }

  }, [title, description, keywords, ogImage, url, type]);

  return null; // This component doesn't render anything
};

// Predefined SEO configurations for different pages
export const seoConfigs = {
  home: {
    title: "Imprimatur Kenya | Premier Financial Services & Investment Solutions",
    description: "Imprimatur Kenya is your trusted partner for comprehensive financial services, investment management, corporate solutions, and risk management in Kenya and East Africa.",
    keywords: "Imprimatur Kenya, financial services Kenya, investment management Kenya, corporate finance Kenya, risk management Kenya",
    url: "https://imprimatur.co.ke/"
  },
  
  services: {
    title: "Financial Services Kenya | Investment Management | Imprimatur",
    description: "Comprehensive financial services in Kenya including investment management, corporate finance, wealth management, and risk assessment solutions by Imprimatur Kenya.",
    keywords: "financial services Kenya, investment management Kenya, corporate finance Kenya, wealth management Kenya, risk management Kenya",
    url: "https://imprimatur.co.ke/#services"
  },
  
  about: {
    title: "About Imprimatur Kenya | Leading Financial Advisory Firm",
    description: "Learn about Imprimatur Kenya, a leading financial services firm providing expert investment management and corporate finance solutions across Kenya and East Africa.",
    keywords: "about Imprimatur Kenya, financial advisory firm Kenya, investment experts Kenya, corporate finance professionals",
    url: "https://imprimatur.co.ke/#about"
  },
  
  contact: {
    title: "Contact Imprimatur Kenya | Financial Services Consultation",
    description: "Contact Imprimatur Kenya for professional financial services consultation. Get in touch with our expert team for investment management and corporate finance solutions.",
    keywords: "contact Imprimatur Kenya, financial consultation Kenya, investment advice Kenya, corporate finance consultation",
    url: "https://imprimatur.co.ke/#contact"
  },
  
  investmentManagement: {
    title: "Investment Management Kenya | Portfolio Management | Imprimatur",
    description: "Professional investment management and portfolio advisory services in Kenya. Expert investment strategies and wealth creation solutions by Imprimatur Kenya.",
    keywords: "investment management Kenya, portfolio management Kenya, wealth creation Kenya, investment advisory Kenya",
    url: "https://imprimatur.co.ke/services/investment-management"
  },
  
  corporateFinance: {
    title: "Corporate Finance Kenya | M&A Advisory | Imprimatur",
    description: "Expert corporate finance solutions in Kenya including mergers & acquisitions, debt restructuring, and capital raising services by Imprimatur Kenya.",
    keywords: "corporate finance Kenya, M&A advisory Kenya, debt restructuring Kenya, capital raising Kenya",
    url: "https://imprimatur.co.ke/services/corporate-finance"
  }
};
