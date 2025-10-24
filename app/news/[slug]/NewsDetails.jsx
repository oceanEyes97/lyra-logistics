"use client";

import { useEffect, useState } from "react";
import { readDocument } from "@/app/firebase/config";
import Loading from "@/app/loading";
import Image from "next/image";
import DOMPurify from "dompurify";
import { Button } from "flowbite-react";
import { MdArrowForward } from "react-icons/md";
import AnimatedImage from "@/app/components/Animations/AnimatedImage";
import AnimatedHeading from "@/app/components/Animations/AnimatedHeading";
import { RiPenNibFill } from "react-icons/ri";

const NewsDetails = ({ params }) => {
  const { slug } = params;
  const [newsDetails, setNewsDetails] = useState < any > null;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchNewsDetails(slug);
    }
  }, [slug]);

  const fetchNewsDetails = async (slug) => {
    try {
      const news = await readDocument("content", slug);
      setNewsDetails(news);
    } catch (error) {
      console.error("Error fetching news details:", error);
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

  if (loading) return <Loading />;

  return (
    <section className="min-h-screen w-full bg-white pt-32 dark:bg-oxford-blue">
      <div className="mx-auto max-w-5xl p-8 lg:max-w-6xl">
        <h1 className="font-nohemi mb-8 text-center text-xl font-bold text-orange-web md:text-3xl lg:text-4xl">
          <AnimatedHeading>{newsDetails.title}</AnimatedHeading>
        </h1>

        <section className="felx-col mb-2 flex justify-between px-2 md:px-4 lg:px-14">
          <p className="font-satoshi mb-2 text-base text-blue-gray">
            <span className="flex flex-row items-center gap-x-2">
              <RiPenNibFill /> {newsDetails.author}
            </span>
          </p>
          <p className="font-satoshi mb-2 text-base text-blue-gray">
            {formatDate(newsDetails.createdAt)}
          </p>
        </section>

        <div className="mb-8 flex justify-center">
          <AnimatedImage>
            <Image
              width={800}
              height={500}
              src={newsDetails.coverImage}
              alt={newsDetails.coverImageAlt || "News Cover"}
              priority={true}
              className="h-auto w-full rounded-2xl object-cover dark:brightness-90 lg:w-[90%]"
            />
          </AnimatedImage>
        </div>

        {/* Content — matches BlogDetails prose styling */}
        <div className="prose max-w-none px-12 font-lato text-oxford-blue prose-p:text-base prose-a:cursor-pointer prose-a:text-orange-web prose-a:no-underline hover:prose-a:text-blue-gray prose-li:marker:text-orange-web dark:text-white dark:prose-a:text-blue-gray dark:hover:prose-a:text-orange-web dark:prose-li:marker:text-blue-gray">
          <div
            className="editor-content"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(newsDetails.content),
            }}
          />
        </div>

        {newsDetails.sections && newsDetails.sections.length > 0 && (
          <div className="mt-10">
            {newsDetails.sections.map((section, index) => (
              <div key={index} className="my-10">
                <AnimatedHeading>
                  <h3 className="mb-4 text-center font-lato text-xl text-orange-web md:text-2xl lg:text-3xl">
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
                          index % 2 === 0 ? "order-2" : "order-0"
                        }`}
                      >
                        <Image
                          width={800}
                          height={500}
                          src={section.image}
                          alt={section.altText || section.subtitle}
                          className="h-auto w-full rounded-3xl object-cover dark:brightness-90"
                        />
                      </div>
                    </AnimatedImage>
                  )}

                  <div className="prose max-w-none px-12 font-lato text-oxford-blue prose-p:text-base prose-a:cursor-pointer prose-a:text-orange-web prose-a:no-underline hover:prose-a:text-blue-gray prose-li:marker:text-orange-web dark:text-white dark:prose-a:text-blue-gray dark:hover:prose-a:text-orange-web dark:prose-li:marker:text-blue-gray">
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

        {/* CTA — truthy check fix */}
        {(newsDetails.btnText && newsDetails.bntLink) != "" && (
          <AnimatedButton>
            <section className="mx-auto grid place-content-center md:place-content-end">
              <Button
                href={newsDetails.btnLink}
                className="bg-orange-web text-dark-purple hover:bg-blue-gray dark:bg-blue-gray dark:hover:bg-orange-web dark:hover:text-oxford-blue group grid-rows-2 gap-0.5 rounded-2xl pl-8 font-lato font-bold hover:text-white dark:text-white"
              >
                <span>{newsDetails.btnText}</span>
                <MdArrowForward className="opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </Button>
            </section>
          </AnimatedButton>
        )}
      </div>
    </section>
  );
};

export default NewsDetails;
