import TearmsAndCOnditionsComponent from "@/app/components/Privacy/TearmsAndConditionsComponent";

export async function generateMetadata() {
  const url = "https://lyralogistics.com/terms-of-service";
  const title = "Terms of service | Lyra Logistics";
  const description = "Terms of service for lyralogistics.com";
  const publishDate = new Date("2024-11-15T00:00:00.000Z");

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Lyra Logistics",
      images: [
        {
          url: "https://lyralogistics.com/opengraph/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "Terms of service",
        },
      ],
      locale: "en_US",
      type: "website",
      publishedTime: publishDate.toISOString(),
      modifiedTime: new Date().toISOString(),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://lyralogistics.com/opengraph/opengraph-image.png"],
    },
    robots: { index: true, follow: true },
    metadataBase: new URL("https://lyralogistics.com"),
  };
}

export default function TermsOfService() {
  const content = [
    {
      h2: "Cookies",
      p: `We employ the use of cookies. By accessing Lyra Logistics, you agreed to use cookies in agreement with the Lyra Logistics's Privacy Policy.

Most interactive websites use cookies to let us retrieve the user's details for each visit. Cookies are used by our website to enable the functionality of certain areas to make it easier for people visiting our website. Some of our affiliate/advertising partners may also use cookies.`,
    },
    {
      h2: "License",
      beforeList:
        "Unless otherwise stated, Lyra Logistics and/or its licensors own the intellectual property rights for all material on Lyra Logistics. All intellectual property rights are reserved. You may access this from Lyra Logistics for your own personal use subjected to restrictions set in these terms and conditions.\n\nYou must not:",
      ul: [
        "Republish material from Lyra Logistics",
        "Sell, rent or sub-license material from Lyra Logistics",
        "Reproduce, duplicate or copy material from Lyra Logistics",
        "Redistribute content from Lyra Logistics",
      ],
      afterList: `\nThis Agreement shall begin on the date hereof.\n\nParts of this website offer an opportunity for users to post and exchange opinions and information in certain areas of the website. Lyra Logistics does not filter, edit, publish or review Comments prior to their presence on the website. Comments do not reflect the views and opinions of Lyra Logistics, its agents and/or affiliates. Comments reflect the views and opinions of the person who post their views and opinions. To the extent permitted by applicable laws, Lyra Logistics shall not be liable for the Comments or for any liability, damages or expenses caused and/or suffered as a result of any use of and/or posting of and/or appearance of the Comments on this website.
    
    Lyra Logistics reserves the right to monitor all Comments and to remove any Comments which can be considered inappropriate, offensive or causes breach of these Terms and Conditions.`,

      beforeSecondList: "You warrant and represent that:",

      secondUl: [
        "You are entitled to post the Comments on our website and have all necessary licenses and consents to do so;",
        "The Comments do not invade any intellectual property right, including without limitation copyright, patent or trademark of any third party;",
        "The Comments do not contain any defamatory, libelous, offensive, indecent or otherwise unlawful material which is an invasion of privacy;",
        "The Comments will not be used to solicit or promote business or custom or present commercial activities or unlawful activity.",
      ],

      afterSecondList:
        "\nYou hereby grant Lyra Logistics a non-exclusive license to use, reproduce, edit and authorize others to use, reproduce and edit any of your Comments in any and all forms, formats or media.",
    },
    {
      h2: "SMS Disclosure ",
      beforeList:
        "By opting in to receive SMS messages from us, you agree to the following:  ",
      ol: [
        "Message Frequency: You may receive up to 5 weekly messages related to operational updates.",
        "Possible Fees: Message and data rates may apply and may vary.",
        "Opt-In Method: Consent is obtained when you provide your phone number during sign-up or through other designated methods.",
        "Opt-Out Method: To stop receiving messages, reply STOP at any time. For assistance, reply HELP or contact our support team via number +1 224-803-2959.",
      ],
      p: "For more details, please refer to our",
      link: {
        text: "Privacy Policy",
        href: "/privacy-policy",
      },
    },
    {
      h2: "Hyperlinking to our Content",
      beforeList:
        "The following organizations may link to our Website without prior written approval:\n",
      ul: [
        "Government agencies;",
        "Search engines;",
        "News organizations;",
        "Online directory distributors may link to our Website in the same manner as they hyperlink to the Websites of other listed businesses; and",
        "System-wide Accredited Businesses except soliciting non-profit organizations, charity shopping malls, and charity fundraising groups which may not hyperlink to our Web site.",
      ],
      afterList: `\nThese organizations may link to our home page, to publications or to other Website information so long as the link: (a) is not in any way deceptive; (b) does not falsely imply sponsorship, endorsement or approval of the linking party and its products and/or services; and (c) fits within the context of the linking party's site`,

      beforeSecondList:
        "We may consider and approve other link requests from the following types of organizations:",

      secondUl: [
        "commonly-known consumer and/or business information sources;",
        "dot.com community sites;",
        "associations or other groups representing charities;",
        "online directory distributors;",
        "internet portals;",
        "accounting, law and consulting firms; and",
        "educational institutions and trade associations.",
      ],

      afterSecondList: `\nWe will approve link requests from these organizations if we decide that: (a) the link would not make us look unfavorably to ourselves or to our accredited businesses; (b) the organization does not have any negative records with us; (c) the benefit to us from the visibility of the hyperlink compensates for the absence of Lyra Logistics; and (d) the link is in the context of general resource information.

These organizations may link to our home page so long as the link: (a) is not in any way deceptive; (b) does not falsely imply sponsorship, endorsement or approval of the linking party and its products or services, and (c) fits within the context of the linking party's site.

If you are one of the organizations listed in paragraph 2 above and are interested in linking to our website, you must inform us by sending an e-mail to Lyra Logistics. Please include your name, your organization name, contact information as well as the URL of your site, a list of any URLs from which you intend to link to our Website, and a list of the URLs on our site to which you would like to link. Wait 2-3 weeks for a response.`,
      beforeThirdList:
        "Approved organizations may hyperlink to our Website as follows:",

      thirdUl: [
        "By use of our corporate name; or",
        "By use of the uniform resource locator being linked to; or",
        "By use of any other description of our Website being linked to that makes sense within the context and format of content on the linking party's site.",
      ],

      afterThirdList: `\nNo use of Lyra Logistics's logo or other artwork will be allowed for linking absent a trademark license agreement.`,
    },
    {
      h2: "iFrames",
      p: "Without prior approval and written permission, you may not create frames around our Webpages that alter in any way the visual presentation or appearance of our Website.",
    },
    {
      h2: "Content Liability",
      p: `We shall not be hold responsible for any content that appears on your Website. You agree to protect and defend us against all claims that is rising on your Website. No link(s) should appear on any Website that may be interpreted as libelous, obscene or criminal, or which infringes, otherwise violates, or advocates the infringement or other violation of, any third-party rights.`,
    },
    {
      h2: "Reservation of Rights",
      p: "We reserve the right to request that you remove all links or any particular link to our Website. You approve to immediately remove all links to our Website upon request.\n\nWe also reserve the right to amend these terms and conditions and its linking policy at any time. By continuously linking to our Website, you agree to be bound to and follow these linking terms and conditions.",
    },
    {
      h2: "Removal of links from our website",
      p: `If you find any link on our Website that is offensive for any reason, you are free to contact and inform us any moment. We will consider requests to remove links but we are not obligated to or so or to respond to you directly.

We do not ensure that the information on this website is correct, we do not warrant its completeness or accuracy; nor do we promise to ensure that the website remains available or that the material on the website is kept up to date.`,
    },
    {
      h2: "Disclaimer",
      beforeList:
        "To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website. Nothing in this disclaimer will:",
      ul: [
        `limit or exclude our or your liability for death or personal injury;`,
        `limit or exclude our or your liability for fraud or fraudulent misrepresentation;`,
        `limit any of our or your liabilities in any way that is not permitted under applicable law; or`,
        `exclude any of our or your liabilities that may not be excluded under applicable law.`,
      ],
      afterList: `The limitations and prohibitions of liability set in this Section and elsewhere in this disclaimer: (a) are subject to the preceding paragraph; and (b) govern all liabilities arising under the disclaimer, including liabilities arising in contract, in tort and for breach of statutory duty.

As long as the website and the information and services on the website are provided free of charge, we will not be liable for any loss or damage of any nature.`,
    },
  ];

  return (
    <>
      <TearmsAndCOnditionsComponent
        content={content}
        mainParagraph={`\nWelcome to Lyra Logistics! These terms and conditions outline-solid the rules and regulations for the use of Lyra Logistics's Website, located at lyralogistics.com.

By accessing this website we assume you accept these terms and conditions. Do not continue to use Lyra Logistics if you do not agree to take all of the terms and conditions stated on this page.

The following terminology applies to these Terms and Conditions, Privacy Statement and Disclaimer Notice and all Agreements:\n\n"Client", "You" and "Your" refers to you, the person log on this website and compliant to the Company's terms and conditions. "The Company", "Ourselves", "We", "Our" and "Us", refers to our Company. "Party", "Parties", or "Us", refers to both the Client and ourselves.\n\nAll terms refer to the offer, acceptance and consideration of payment necessary to undertake the process of our assistance to the Client in the most appropriate manner for the express purpose of meeting the Client's needs in respect of provision of the Company's stated services, in accordance with and subject to, prevailing law of us. Any use of the above terminology or other words in the singular, plural, capitalization and/or he/she or they, are taken as interchangeable and therefore as referring to same.`}
      />
    </>
  );
}
