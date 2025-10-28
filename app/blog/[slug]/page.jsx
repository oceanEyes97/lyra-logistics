import { readDocument } from "@/app/firebase/config";
import BlogDetails from "./BlogDetails";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import LoadingSpiner from "@/app/components/LoadingSpiner";
import { format } from "date-fns"; // For date formatting
// Function to strip HTML tags
function stripHtml(html) {
  return html.replace(/<[^>]*>?/gm, "");
}

// Function to format Firestore timestamp to ISO date
function formatTimestamp(timestamp) {
  if (!timestamp) return null;
  const date = new Date(timestamp.seconds * 1000);
  return format(date, "yyyy-MM-dd");
}

export async function generateMetadata({ params: promiseParams }) {
  // ✅ Await the route params
  const { slug } = await promiseParams;

  const blogDetails = await readDocument("content", slug);
  if (!blogDetails) {
    return {
      title: "The blog wasn't found | Lyra Logistics",
      description: "The requested blog was not found.",
      robots: { index: false, follow: true }, // Prevent indexing if not found
    };
  }

  // Use shortDescription if available, otherwise fallback to main content
  const sanitizedContent = stripHtml(
    blogDetails.shortDescription && blogDetails.shortDescription.trim() !== ""
      ? blogDetails.shortDescription
      : blogDetails.content,
  );
  const shortDescription = sanitizedContent.substring(0, 100);
  const coverImage = blogDetails.coverImage || "/opengraph/opengraph-image.png"; // Fallback image
  const coverImageAlt = blogDetails.coverImageAlt || "Blog Cover Image";

  return {
    title: { absolute: blogDetails.title },
    description: shortDescription,
    alternates: {
      canonical: `https://lyralogistics.com/blog/${slug}`, // Ensure full canonical URL
    },
    author: blogDetails.author,
    datePublished: formatTimestamp(blogDetails.createdAt),

    openGraph: {
      title: blogDetails.title,
      description: shortDescription,
      url: `https://lyralogistics.com/blog/${slug}`,
      siteName: "Lyra Logistics",
      locale: "en_US",
      type: "article",
      publishedTime: blogDetails.createdAt?.toDate().toISOString() || null,
      images: [
        {
          url: coverImage,
          width: 1200,
          height: 630,
          alt: coverImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blogDetails.title,
      description: shortDescription,
      images: [
        {
          url: coverImage,
          width: 1200,
          height: 630,
          alt: coverImageAlt,
        },
      ],
    },
    other: {
      "og:type": "article",
      "og:site_name": "Lyra Logistics",
      "og:locale": "en_US",
      "og:updated_time": new Date().toISOString(),
      "dc.date": formatTimestamp(blogDetails.createdAt),
      "dc.date.issued": formatTimestamp(blogDetails.createdAt),
      "dc.date.created": formatTimestamp(blogDetails.createdAt),
    },
    authors: [{ name: blogDetails.author }],
    publisher: blogDetails.author,
    robots: { index: true, follow: true },
    metadataBase: new URL("https://lyralogistics.com"),
  };
}


export default async function Page({ params: promiseParams }) {
  // ✅ Await the route params
  const { slug } = await promiseParams;

  const blogDetails = await readDocument("content", slug);
  if (!blogDetails) {
    notFound();
  }

  return (
    <Suspense fallback={<LoadingSpiner />}
    >
      <BlogDetails params={{ slug }} />
    </Suspense>
  )
}
