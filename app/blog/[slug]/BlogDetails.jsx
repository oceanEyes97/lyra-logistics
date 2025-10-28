"use client";

import { useEffect, useState } from "react";
import { readDocument } from "@/app/firebase/config";
import Image from "next/image";
import DOMPurify from "dompurify";
import { Button } from "flowbite-react";
import { MdArrowForward } from "react-icons/md";
import AnimatedHeading from "@/app/components/Animations/AnimatedHeading";
import AnimatedImage from "@/app/components/Animations/AnimatedImage";
import AnimatedButton from "@/app/components/Animations/AnimatedButton";
import LoadingSpiner from "@/app/components/LoadingSpiner";
import { RiPenNibFill } from "react-icons/ri";

const BlogDetails = ({ params }) => {
  const { slug } = params;
  const [blogDetails, setBlogDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchBlogDetails(slug);
    }
  }, [slug]);

  const fetchBlogDetails = async (slug) => {
    try {
      const blog = await readDocument("content", slug);
      setBlogDetails(blog);
    } catch (error) {
      console.error("Error fetching blog details:", error);
    } finally {
      setLoading(false);
    }
  };
  const formatDate = (firebaseTimestamp) => {
    if (!firebaseTimestamp) return "";
    // Convert timestamp to Date object
    const date = new Date(firebaseTimestamp.seconds * 1000);
    // Format date as MM/DD/YYYY (U.S. format)
    return date.toLocaleDateString("en-US");
  };

  // If loading, show the loading spinner
  if (loading) {
    return <LoadingSpiner />;
  }
  return (
    <div className="dark:bg-oxford-blue min-h-screen w-full bg-white pt-32">
      <div className="mx-auto max-w-5xl p-8 lg:max-w-6xl">
        <h1 className="font-lato text-orange-web mb-8 text-center text-xl font-bold md:text-3xl lg:text-4xl">
          <AnimatedHeading>{blogDetails.title}</AnimatedHeading>
        </h1>
        <section className="felx-col mb-2 flex justify-between px-2 md:px-4 lg:px-14">
          <p className="font-lato text-blue-gray mb-2 text-base">
            <span className="flex flex-row items-center gap-x-2">
              <RiPenNibFill /> {blogDetails.author}
            </span>
          </p>
          <p className="font-lato text-blue-gray mb-2 text-base">
            {formatDate(blogDetails.createdAt)}
          </p>
        </section>
        <AnimatedImage>
          <div className="mb-8 flex justify-center">
            <Image
              width={800}
              height={500}
              src={blogDetails.coverImage}
              alt={blogDetails.coverImageAlt || "Blog Cover"}
              priority={true}
              className="h-auto w-full rounded-2xl object-cover lg:w-[90%] dark:brightness-90"
            />
          </div>
        </AnimatedImage>

        <div className="prose font-lato text-oxford-blue prose-p:text-base prose-a:cursor-pointer prose-a:text-orange-web prose-a:no-underline hover:prose-a:text-blue-gray prose-li:marker:text-orange-web dark:prose-a:text-blue-gray dark:hover:prose-a:text-orange-web dark:prose-li:marker:text-blue-gray max-w-none px-12 dark:text-white">
          <div
            className="editor-content"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(blogDetails.content),
            }}
          />
        </div>

        {blogDetails.sections && blogDetails.sections.length > 0 && (
          <div className="mt-10">
            {blogDetails.sections.map((section, index) => (
              <div key={index} className="my-10">
                <AnimatedHeading>
                  <h3 className="font-lato text-orange-web mb-4 text-center text-xl md:text-2xl lg:text-3xl">
                    {section.subtitle}
                  </h3>
                </AnimatedHeading>
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    section.image === null ? "md:grid-cols-1" : "md:grid-cols-2"
                  }`}
                >
                  {section.image && (
                    <AnimatedImage>
                      <div
                        className={`mb-4 flex justify-center md:mb-0 lg:w-[90%] ${
                          index % 2 == 0 ? "order-2" : "order-0"
                        }`}
                      >
                        <Image
                          width={800}
                          height={500}
                          src={section.image}
                          alt={section.altText || section.subtitle}
                          className="dark:border-darkYellow h-auto w-full rounded-3xl object-cover dark:border-r-4 dark:border-b-4 dark:brightness-90"
                        />
                      </div>
                    </AnimatedImage>
                  )}
                  <div className="prose font-lato text-oxford-blue prose-p:text-base prose-a:cursor-pointer prose-a:text-orange-web prose-a:no-underline hover:prose-a:text-blue-gray prose-li:marker:text-orange-web dark:prose-a:text-blue-gray dark:hover:prose-a:text-orange-web dark:prose-li:marker:text-blue-gray max-w-none px-12 dark:text-white">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(section.content),
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {(blogDetails.btnText && blogDetails.bntLink) != "" && (
          <AnimatedButton>
            <section className="mx-auto grid place-content-center md:place-content-end">
              <Button
                as="a"
                target="_blank"
                href={blogDetails.btnLink}
                className="bg-orange-web text-dark-purple hover:bg-blue-gray dark:bg-blue-gray dark:hover:bg-orange-web dark:hover:text-oxford-blue group font-lato grid-rows-2 gap-0.5 rounded-2xl pl-8 font-bold hover:text-white dark:text-white"
              >
                <span>{blogDetails.btnText}</span>
                <MdArrowForward className="opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </Button>
            </section>
          </AnimatedButton>
        )}
      </div>
    </div>
  );
};

export default BlogDetails;
