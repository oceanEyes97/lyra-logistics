import Link from "next/link";
import AnimatedHeading from "@/app/components/Animations/AnimatedHeading";
import AnimatedParagraph from "@/app/components/Animations/AnimatedParagraph";

export default function TermsAndConditionsComponent({
  content,
  mainParagraph,
  lastUpdate,
}) {
  return (
    <section className="min-h-screen w-full bg-orange-web pb-10 pt-40 font-lato transition-all duration-500 dark:bg-oxford-blue">
      <section className="mx-auto max-w-xl rounded-lg border-2 border-oxford-blue bg-white p-8 dark:border-orange-web dark:bg-oxford-blue md:max-w-2xl md:p-10 lg:max-w-4xl lg:p-14">
        {/* Heading */}
        <AnimatedHeading>
          <h1 className="text-center text-xl font-bold text-blue-gray dark:text-orange-web md:text-2xl lg:text-3xl">
            Terms & Conditions
          </h1>
        </AnimatedHeading>

        {/* Last Update */}
        {lastUpdate && (
          <section className="mb-8 mt-4 max-w-none px-2 text-oxford-blue dark:text-white">
            <AnimatedParagraph>
              <p>Last Updated: {lastUpdate}</p>
            </AnimatedParagraph>
          </section>
        )}

        {/* Main Paragraph */}
        {mainParagraph && (
          <section className="mb-8 max-w-none px-2 text-oxford-blue dark:text-white">
            <AnimatedParagraph>
              <p>
                {mainParagraph.split("\n").map((paragraph, idx) => (
                  <span key={idx}>
                    {paragraph}
                    <br />
                  </span>
                ))}
              </p>
            </AnimatedParagraph>
          </section>
        )}

        {/* Content Rendering */}
        <section className="mt-10">
          {content.map((item, index) => (
            <section key={index} className="my-10">
              {/* Section Heading */}
              {item.h2 && (
                <AnimatedHeading>
                  <h2 className="mb-4 text-xl text-blue-gray dark:text-orange-web md:text-2xl">
                    {item.h2}
                  </h2>
                </AnimatedHeading>
              )}

              {/* Before List */}
              {item.beforeList && (
                <section className="mb-4 max-w-none text-oxford-blue dark:text-white md:px-2">
                  <AnimatedParagraph>
                    <p>
                      {item.beforeList.split("\n").map((paragraph, idx) => (
                        <span key={idx}>
                          {paragraph}
                          <br />
                        </span>
                      ))}
                    </p>
                  </AnimatedParagraph>
                </section>
              )}

              {/* Unordered List */}
              {item.ul && (
                <ul className="ml-6 mt-4 list-disc text-oxford-blue marker:text-oxford-blue dark:text-white dark:marker:text-orange-web">
                  {item.ul.map((listItem, idx) => (
                    <li key={idx}>
                      {typeof listItem === "object" &&
                      listItem.type === "link" ? (
                        <Link
                          href={listItem.href}
                          className="text-darkYellow hover:text-darkPurple hover:underline dark:hover:text-orange-web"
                        >
                          {listItem.text}
                        </Link>
                      ) : (
                        listItem
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {/* Ordered List (Standalone) */}
              {item.ol && (
                <ol className="ml-6 mt-4 list-decimal text-oxford-blue dark:text-white">
                  {item.ol.map((orderedItem, idx) => (
                    <li key={idx} className="mt-2">
                      {orderedItem}
                    </li>
                  ))}
                </ol>
              )}

              {/* Ordered List with Nested Unordered List */}
              {item.olNested && (
                <ol className="ml-6 mt-4 list-decimal text-oxford-blue dark:text-white">
                  {item.olNested.map((orderedItem, idx) => (
                    <li key={idx} className="mt-2">
                      <strong>{orderedItem.title}</strong>
                      {orderedItem.ul && (
                        <ul className="ml-6 mt-2 list-disc text-oxford-blue marker:text-oxford-blue dark:text-white dark:marker:text-orange-web">
                          {orderedItem.ul.map((unorderedItem, subIdx) => (
                            <li key={subIdx}>{unorderedItem}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              )}

              {/* After List */}
              {item.afterList && (
                <section className="mb-4 max-w-none whitespace-pre-wrap text-oxford-blue dark:text-white md:px-2">
                  <AnimatedParagraph>
                    <p>
                      {item.afterList.split("\n").map((paragraph, idx) => (
                        <span key={idx}>
                          {paragraph}
                          <br />
                        </span>
                      ))}
                    </p>
                  </AnimatedParagraph>
                </section>
              )}
              {/* Before Second List */}
              {item.beforeSecondList && (
                <section className="mb-4 max-w-none text-oxford-blue dark:text-white md:px-2">
                  <AnimatedParagraph>
                    {item.beforeSecondList.split("\n").map((paragraph, idx) => (
                      <span key={idx}>
                        {paragraph}
                        <br />
                      </span>
                    ))}
                  </AnimatedParagraph>
                </section>
              )}

              {/* Second Unordered List */}
              {item.secondUl && (
                <ul className="ml-6 mt-4 list-disc text-oxford-blue marker:text-oxford-blue dark:text-white dark:marker:text-orange-web">
                  {item.secondUl.map((listItem, idx) => (
                    <li key={idx}>{listItem}</li>
                  ))}
                </ul>
              )}

              {/* Paragraph After Second List */}
              {item.afterSecondList && (
                <section className="mb-4 max-w-none text-oxford-blue dark:text-white md:px-2">
                  <AnimatedParagraph>
                    {item.afterSecondList.split("\n").map((paragraph, idx) => (
                      <span key={idx}>
                        {paragraph}
                        <br />
                      </span>
                    ))}
                  </AnimatedParagraph>
                </section>
              )}
              {/* Before Third List */}
              {item.beforeThirdList && (
                <section className="mb-4 max-w-none text-oxford-blue dark:text-white md:px-2">
                  <AnimatedParagraph>
                    {item.beforeThirdList.split("\n").map((paragraph, idx) => (
                      <span key={idx}>
                        {paragraph}
                        <br />
                      </span>
                    ))}
                  </AnimatedParagraph>
                </section>
              )}

              {/* Third Unordered List */}
              {item.thirdUl && (
                <ul className="ml-6 mt-4 list-disc text-oxford-blue marker:text-oxford-blue dark:text-white dark:marker:text-orange-web">
                  {item.thirdUl.map((listItem, idx) => (
                    <li key={idx}>{listItem}</li>
                  ))}
                </ul>
              )}

              {/* Paragraph After Third List */}
              {item.afterThirdList && (
                <section className="mb-4 max-w-none text-oxford-blue dark:text-white md:px-2">
                  <AnimatedParagraph>
                    {item.afterThirdList.split("\n").map((paragraph, idx) => (
                      <span key={idx}>
                        {paragraph}
                        <br />
                      </span>
                    ))}
                  </AnimatedParagraph>
                </section>
              )}
              {/* Paragraph Content */}
              {item.p && (
                <section className="mb-4 max-w-none text-oxford-blue dark:text-white md:px-2">
                  <p>
                    {item.p.split("\n").map((paragraph, idx) => (
                      <span key={idx}>
                        {paragraph}
                        <br />
                      </span>
                    ))}
                    {item.link && (
                      <Link
                        href={item.link.href}
                        className="text-oxford-blue hover:text-blue-gray hover:underline dark:text-blue-gray dark:hover:text-orange-web"
                      >
                        {item.link.text}
                      </Link>
                    )}
                    {item.trailingContent}
                  </p>
                </section>
              )}
            </section>
          ))}
        </section>
      </section>
    </section>
  );
}
