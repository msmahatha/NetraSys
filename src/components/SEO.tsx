import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogUrl?: string;
}

const SEO = ({
  title = "NETRASYS - AI-Powered Innovation & Intelligent Systems",
  description = "Transform your enterprise with cutting-edge AI, machine learning, and automation solutions. Built for the future, delivered today.",
  keywords = "AI, Machine Learning, Automation, Computer Vision, Robotics, Cloud, DevOps, Enterprise Solutions",
  ogImage = "/og-image.jpg",
  ogUrl = "https://netrasys.com",
}: SEOProps) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? "property" : "name";
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      
      element.setAttribute("content", content);
    };

    // Standard meta tags
    updateMetaTag("description", description);
    updateMetaTag("keywords", keywords);

    // Open Graph meta tags
    updateMetaTag("og:title", title, true);
    updateMetaTag("og:description", description, true);
    updateMetaTag("og:image", ogImage, true);
    updateMetaTag("og:url", ogUrl, true);
    updateMetaTag("og:type", "website", true);

    // Twitter Card meta tags
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);
    updateMetaTag("twitter:image", ogImage);
  }, [title, description, keywords, ogImage, ogUrl]);

  return null;
};

export default SEO;
