"use client";

import Script from "next/script";
import { useEffect } from "react";

const GoogleAnalytics = ({ ga_id }) => {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      dataLayer.push(arguments);
    }
    gtag("js", new Date());

    gtag("consent", "default", {
      ad_storage: "denied",
      analytics_storage: "denied",
      functionality_storage: "denied",
      personalization_storage: "denied",
      security_storage: "granted",
    });

    gtag("config", ga_id, {
      anonymize_ip: true,
    });
  }, [ga_id]);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${ga_id}`}
        strategy="lazyOnload" // Updated strategy to lazyOnload
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('consent', 'default', {
            'ad_storage': 'denied',
            'analytics_storage': 'denied',
            'functionality_storage': 'denied',
            'personalization_storage': 'denied',
            'security_storage': 'granted'
          });

          gtag('config', '${ga_id}', {
            'anonymize_ip': true
          });
        `}
      </Script>
    </>
  );
};

export default GoogleAnalytics;
