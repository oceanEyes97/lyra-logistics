import PrivacyPolicyComponent from "@/app/components/Privacy/PrivacyPolicyComponent";

export async function generateMetadata() {
  const url = "https://lyralogistics.com/privacy-policy";
  const title = "Privacy Policy | Lyra Logistics";
  const description =
    "On behalf of lyralogistics.com, we commit to protecting the privacy of all website visitors and to using the data solely for the purposes outlined in this Privacy Policy.";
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
          alt: "Privacy Policy",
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

export default function PrivacyPolicy() {
  const content = [
    {
      h2: "Information Collected",
      beforeList:
        "Non-Personal Information Examples of non-personal information we may collect include:",
      ul: [
        "Site(s) visited",
        "Date and time website(s) are visited",
        "Domain name from which our website(s) are visited (ie: company.com, school.edu, or agency.gov)",
        "Internet Protocol (IP) address of the computer used to visit our website(s)",
        "Type of browser (ie: Internet Explorer, Chrome, Firefox) used to visit our website(s)",
        "Operating system (Windows, iOS, Android) used to visit our website(s)",
        "Address of the site that linked you to our website(s)",
      ],
      afterList:
        "\nPersonal Information is information that identifies you personally, to include:\nYour name, Address, Telephone number, Email address.",
      p: `Our website(s) may provide you opportunities to ask questions, request information, and apply for employment. Using these opportunities is voluntary and may require you to provide personal information. We collect and store personal information that you choose to provide to us.`,
    },
    {
      h2: "Use of Collected Information",
      beforeList:
        "We collect, store, utilize, and share information for the following purposes, ensuring its use aligns strictly with these objectives:",
      ul: [
        "To deliver the platform’s primary features and services.",
        "To facilitate the delivery of products and services.",
        "To communicate and interact with you effectively",
        "To conduct analytics, market research, and drive business development aimed at improving our website and social media presence.",
        "To promote our offerings by sending information about our products, services, and relevant third-party offerings.",
        "To provide access to our website and social media platforms.",
        "For administrative purposes, including record-keeping.",
        "To manage competitions, giveaways, and other benefits.",
        "To meet legal obligations and resolve disputes.",
        "To ensure security, prevent fraud, and maintain a safe and compliant user environment.",
        "To conduct technical assessments and improve the functionality of our website ",
      ],
    },
    {
      h2: "Sharing and Storing Collected Information",
      beforeList:
        "Your privacy is critically important to us. As such, we have a few fundamental principles:",
      ol: [
        "We don't ask you for your personal information unless we truly need it.",
        "We don't share your personal information with anyone except to comply with the law, develop our products, protect our rights.",
        "We don't store personal information on our servers unless required for the on-going operation of one of our services.",
        "We will not share, sell or rent any contact information and SMS consent with third parties.",
      ],
    },
    {
      h2: "Disclosing Collected Information",
      p: "Except as otherwise provided by this policy, we will not sell or share your information with any non-Lyra Logistics affiliated service provider unless required by law.",
    },
    {
      h2: "Cookies",
      p: "Cookies provide information regarding the computer used to visit sites. We may use cookies to gather information about your computer to assist us in improving our website(s). Such non-personally identifiable information may also be collected to share with our advertising partners for the purpose of internet-based advertising. Cookies are downloaded to your computer and stored on the computer's hard drive. These cookies are not linked to personal information. Most browsers allow you to configure options for handling cookies. Some features of our website(s) may not function properly if cookies are disabled.",
    },
    {
      h2: "Form submisions",
      beforeList:
        "Our website collects information through two types of form submissions, where users may provide their email addresses and phone numbers. These forms allow us to gather essential details to respond to your inquiries or share information about our products and services based on your interests. Additionally, users may choose to provide other optional information, such as their name and address, to help us tailor our communication more effectively. For more details about how we handle your data, please review our:",
      ul: [
        {
          type: "link",
          text: "Terms of Service",
          href: "/terms-of-service",
        },
      ],
    },
    {
      h2: "SMS Policy",
      p: "At Lyra Logistics, we are committed to respecting your privacy and safeguarding the information you share with us. This SMS Policy explains how we collect, use, and protect your phone number and related personal information in connection with SMS communications.",
    },
    {
      h2: "Information We Collect",
      beforeList:
        "We may collect your phone number through various forms, including but not limited to:",
      ul: ["Service inquiry forms", "Consent forms for SMS notifications"],
      afterList: `\nProviding your phone number indicates your consent to receive SMS communications from Lyra Logistics.`,
    },
    {
      h2: "How We Use Your Information",
      beforeList: "Your phone number is used solely for:",
      olNested: [
        {
          title: "Transactional Messages:",
          ul: [
            "Sending updates about your orders, including confirmations, shipping notifications, and delivery details.",
            "Providing customer service alerts or operational updates.",
          ],
        },
        {
          title: "Promotional Messages:",
          ul: [
            "Sharing special offers, promotions, and news about Lyra Logistics, if you have opted in.",
          ],
        },
        {
          title: "General Communication:",
          ul: ["Addressing your inquiries or requests."],
        },
      ],
    },
    {
      h2: "Obtaining Your Consent",
      beforeList:
        "We require your explicit consent to send SMS messages. This consent can be provided by:",
      ul: [
        "Checking an opt-in box on our forms ( Yes, I agree to receive SMS notifications from Lyra Logistics).",
      ],
      afterList: `\nConsent must be an affirmative action and it is not pre-checked.`,
    },
    {
      h2: `Opting Out`,
      p: `You can unsubscribe from our SMS communications at any time by replying "STOP" to any of our messages. Once you opt out, you will no longer receive SMS messages unless you opt in again.`,
    },
    {
      h2: `Your Rights`,
      beforeList: `You have the right to:`,
      ul: [
        `Access: Request details of the information we have collected.`,
        `Correct: Update or correct any inaccuracies in your information.`,
        `Withdraw Consent: Opt out of receiving SMS messages at any time.`,
      ],
    },
    {
      h2: `Data Security`,
      p: `We implement industry-standard practices to secure your personal information against unauthorized access, alteration, disclosure, or destruction.`,
    },
    {
      h2: `Third-Party Services`,
      p: `If we use third-party SMS service providers, they are contractually obligated to handle your information in compliance with this policy and applicable laws.`,
    },
    {
      h2: `Legal Compliance`,
      beforeList: `Lyra Logistics adheres to all relevant laws and regulations, including:`,
      ul: [
        `The Telephone Consumer Protection Act (TCPA)`,
        `CAN-SPAM Act`,
        `Regional privacy laws`,
      ],
    },
    {
      h2: `Other Site Links`,
      p: `Our website(s) may contain links to other sites. We are not responsible for the content or privacy practices of those sites. We encourage users of our website(s) to be aware when they leave our website(s) and to read the privacy statements of other sites.`,
    },
    {
      h2: `Changes in Our Privacy Policy`,
      p: `Lyra Logistics reserves the right to make changes to our Privacy Policy at any time and for any reason without prior notice. Any changes to our Privacy Policy will be posted on this page. We may also contact you by email with changes.`,
    },
    {
      h2: "Contact Us",
      p: "If you have questions or comments about this Privacy Policy, please  contact us at",
      link: {
        text: "partnership@lyralogistics.com",
        href: "mailto:partnership@lyralogistics.com",
      },
    },
  ];

  return (
    <PrivacyPolicyComponent
      content={content}
      lastUpdate={`November 15, 2024`}
      mainParagraph={`Lyra Logistics is committed to maintaining your trust, values your privacy, and recognizes the sensitivity of your personal information. We take reasonable steps to protect your personal information from loss, misuse, and unauthorized access, disclosure, alteration, or destruction. We have provided this Privacy Policy to address any concerns you might have and disclose the privacy practices for our website(s).\nPlease keep in mind that no Internet transmission is 100% secure or error-free. BY USING OUR WEBSITE(S), YOU CONSENT TO THE TERMS AND CONDITIONS OF THIS PRIVACY POLICY AND TO OUR PROCESSING OF PERSONAL INFORMATION FOR THE PURPOSES STATED BELOW. IF YOU DO NOT AGREE TO THE TERMS AND CONDITIONS OF THIS PRIVACY POLICY, PLEASE DO NOT USE OUR SITE(S).`}
    />
  );
}
