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
import AnimatedButton from "@/app/components/Animations/AnimatedButton";

const NewsDetails = ({ params }) => {
  const { slug } = params;
  const [newsDetails, setNewsDetails] = useState(null);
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
    <section className="dark:bg-oxford-blue min-h-screen w-full bg-white pt-32">
      <div className="mx-auto max-w-5xl p-8 lg:max-w-6xl">
        <h1 className="font-lato text-orange-web mb-8 text-center text-xl font-bold md:text-3xl lg:text-4xl">
          <AnimatedHeading>{newsDetails.title}</AnimatedHeading>
        </h1>

        <section className="felx-col mb-2 flex justify-between px-2 md:px-4 lg:px-14">
          <p className="font-lato text-blue-gray mb-2 text-base">
            <span className="flex flex-row items-center gap-x-2">
              <RiPenNibFill /> {newsDetails.author}
            </span>
          </p>
          <p className="font-lato text-blue-gray mb-2 text-base">
            {formatDate(newsDetails.createdAt)}
          </p>
        </section>

        <AnimatedImage>
          <div className="mb-8 flex justify-center">
            <Image
              width={800}
              height={500}
              src={newsDetails.coverImage}
              alt={newsDetails.coverImageAlt || "News Cover"}
              priority={true}
              className="h-auto w-full rounded-2xl object-cover lg:w-[90%] dark:brightness-90"
            />
          </div>
        </AnimatedImage>

        {/* Content — matches BlogDetails prose styling */}
        <div className="prose font-lato text-oxford-blue prose-p:text-base prose-a:cursor-pointer prose-a:text-orange-web prose-a:no-underline hover:prose-a:text-blue-gray prose-li:marker:text-orange-web dark:prose-a:text-blue-gray dark:hover:prose-a:text-orange-web dark:prose-li:marker:text-blue-gray max-w-none px-12 dark:text-white">
          <div
            className="editor-content"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(newsDetails.content),
            }}
          />
        </div>

        {/* CTA — truthy check fix */}
        {(newsDetails.btnText && newsDetails.bntLink) != "" && (
          <AnimatedButton>
            <section className="mx-auto grid place-content-center md:place-content-end">
              <Button
                as="a"
                target="_blank"
                href={newsDetails.btnLink}
                className="bg-orange-web text-dark-purple hover:bg-blue-gray dark:bg-blue-gray dark:hover:bg-orange-web dark:hover:text-oxford-blue group font-lato grid-rows-2 gap-0.5 rounded-2xl pl-8 font-bold hover:text-white dark:text-white"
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
