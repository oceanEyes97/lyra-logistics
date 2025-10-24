"use client";
import { useState, useEffect } from "react";
import { Modal, Button, Checkbox, Label } from "flowbite-react";
const customModalTheme = {
  root: {
    base: "fixed inset-x-0 top-0 z-80 h-screen overflow-y-auto overflow-x-hidden md:inset-0 md:h-full",
    show: {
      on: "flex bg-oxford-blue bg-opacity-50 dark:bg-opacity-80",
      off: "hidden",
    },
    sizes: {
      sm: "max-w-sm",
      md: "max-w-md",
      lg: "max-w-lg",
      xl: "max-w-xl",
      "2xl": "max-w-2xl",
    },
  },
  content: {
    base: "relative h-full  w-full p-4 md:h-auto",
    inner:
      "relative flex max-h-[90dvh] flex-col rounded-lg bg-orange-web shadow-lg dark:bg-oxford-blue",
  },
  header: {
    base: "flex items-start justify-between rounded-t-lg border-oxford-blue border-b p-5 dark:border-blue-gray bg-orange-web dark:bg-oxford-blue",
    title: "text-xl font-lato font-bold text-oxford-blue dark:text-blue-gray",
  },
  body: {
    base: "flex-1 overflow-auto p-6",
  },
  footer: {
    base: "flex items-center space-x-2 rounded-b border-t p-6 border-oxford-blue dark:border-blue-gray",
  },
};

const bannerText = {
  cookieMessage: "This site uses cookies to improve your experience.",
  acceptAll: "Accept All",
  managePreferences: "Manage Preferences",
  declineAll: "Decline All",
  managePreferencesTitle: "Manage Your Cookie Preferences",
  necessaryCookies: "Necessary Cookies (always enabled)",
  analyticsCookies: "Analytics Cookies",
  functionalityCookies: "Functionality Cookies",
  personalizationCookies: "Personalization Cookies",
  savePreferences: "Save Preferences",
  cancel: "Cancel",
};

export default function ConsentBanner() {
  const [consentGiven, setConsentGiven] = useState(null);
  const [isManagingPreferences, setIsManagingPreferences] = useState(false);
  const [consentPreferences, setConsentPreferences] = useState({
    necessary: true,
    analytics: false,
    functionality: false,
    personalization: false,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedConsent = localStorage.getItem("cookie_consent");
    const savedPreferences = JSON.parse(
      localStorage.getItem("cookie_preferences") || "null",
    );
    if (savedConsent !== null) {
      setConsentGiven(savedConsent === "true");
    }
    if (savedPreferences) {
      setConsentPreferences(savedPreferences);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: consentPreferences.analytics ? "granted" : "denied",
        functionality_storage: consentPreferences.functionality
          ? "granted"
          : "denied",
        personalization_storage: consentPreferences.personalization
          ? "granted"
          : "denied",
      });
    }
  }, [consentPreferences]);

  const handleConsent = (consent) => {
    localStorage.setItem("cookie_consent", consent);
    setConsentGiven(consent);
    setIsManagingPreferences(false);
    const newPreferences = {
      necessary: true,
      analytics: consent,
      functionality: consent,
      personalization: consent,
    };
    setConsentPreferences(newPreferences);
    localStorage.setItem("cookie_preferences", JSON.stringify(newPreferences));
  };

  const handleSavePreferences = () => {
    localStorage.setItem(
      "cookie_preferences",
      JSON.stringify(consentPreferences),
    );
    localStorage.setItem("cookie_consent", "true");
    setConsentGiven(true);
    setIsManagingPreferences(false);
  };

  const togglePreference = (key) => {
    setConsentPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
  if (isLoading) {
    return null; // Or a loading spinner if you prefer
  }
  if (consentGiven === null) {
    return (
      <>
        <section className="fixed bottom-0 left-0 z-70 w-full rounded-lg p-4 text-center font-lato text-oxford-blue transition-all duration-500 dark:text-blue-gray">
          <section className="rounded-lg bg-white px-2 py-4 dark:bg-oxford-blue">
            <p className="mb-2 whitespace-pre-wrap text-wrap text-bold">
              {bannerText.cookieMessage}
            </p>
            <section className="flex flex-col place-items-center justify-center space-y-2 md:flex-row md:space-x-4 md:space-y-0">
              <Button
                as="span"
                onClick={() => handleConsent(true)}
                className="group relative flex max-h-7 max-w-48 cursor-pointer items-center justify-center rounded-lg bg-oxford-blue px-6 py-2 font-bold text-white hover:border-white hover:bg-orange-web dark:bg-orange-web dark:hover:border dark:hover:border-white dark:hover:bg-orange-web dark:hover:text-white md:max-h-10"
              >
                <span>{bannerText.acceptAll}</span>
              </Button>

              <Button
                as="span"
                onClick={() => setIsManagingPreferences(true)}
                className="group relative flex max-h-7 max-w-60 cursor-pointer items-center justify-center rounded-lg bg-oxford-blue px-6 py-2 font-bold text-white hover:border-white hover:bg-orange-web dark:bg-orange-web dark:hover:border dark:hover:border-white dark:hover:bg-orange-web dark:hover:text-white md:max-h-10"
              >
                <span>{bannerText.managePreferences}</span>
              </Button>

              <Button
                as="span"
                onClick={() => handleConsent(false)}
                className="group relative flex max-h-7 max-w-48 cursor-pointer items-center justify-center rounded-lg bg-oxford-blue px-6 py-2 font-bold text-white hover:border-white hover:bg-orange-web dark:bg-orange-web dark:hover:border dark:hover:border-white dark:hover:bg-orange-web dark:hover:text-white md:max-h-10"
              >
                <span>{bannerText.declineAll}</span>
              </Button>
            </section>
          </section>
        </section>

        <Modal
          show={isManagingPreferences}
          onClose={() => setIsManagingPreferences(false)}
          theme={customModalTheme}
          size="lg"
        >
          <Modal.Header>
            <span className="text-oxford-blue dark:text-orange-web">
              {bannerText.managePreferencesTitle}
            </span>
          </Modal.Header>
          <Modal.Body>
            <div className="space-y-4">
              <div className="flex items-center">
                <Checkbox
                  id="necessary"
                  checked={true}
                  disabled
                  className="checked:bg-oxford-blue dark:checked:bg-blue-gray"
                />
                <Label
                  htmlFor="necessary"
                  className="ml-2 text-base font-bold text-oxford-blue dark:text-orange-web"
                >
                  {bannerText.necessaryCookies}
                </Label>
              </div>
              <div className="flex items-center">
                <Checkbox
                  id="analytics"
                  checked={consentPreferences.analytics}
                  onChange={() => togglePreference("analytics")}
                  className="checked:bg-oxford-blue dark:checked:bg-blue-gray"
                />
                <Label
                  htmlFor="analytics"
                  className="ml-2 text-base font-bold text-oxford-blue dark:text-orange-web"
                >
                  {bannerText.analyticsCookies}
                </Label>
              </div>
              <div className="flex items-center">
                <Checkbox
                  id="functionality"
                  checked={consentPreferences.functionality}
                  onChange={() => togglePreference("functionality")}
                  className="checked:bg-oxford-blue dark:checked:bg-blue-gray"
                />
                <Label
                  htmlFor="functionality"
                  className="ml-2 text-base font-bold text-oxford-blue dark:text-orange-web"
                >
                  {bannerText.functionalityCookies}
                </Label>
              </div>
              <div className="flex items-center">
                <Checkbox
                  id="personalization"
                  checked={consentPreferences.personalization}
                  onChange={() => togglePreference("personalization")}
                  className="checked:bg-oxford-blue dark:checked:bg-blue-gray"
                />
                <Label
                  htmlFor="personalization"
                  className="ml-2 text-base font-bold text-oxford-blue dark:text-orange-web"
                >
                  {bannerText.personalizationCookies}
                </Label>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button
              as="span"
              onClick={handleSavePreferences}
              className="cursor-pointer rounded-lg bg-oxford-blue text-bold text-white hover:border-white hover:bg-orange-web dark:bg-orange-web dark:hover:border dark:hover:border-white dark:hover:bg-blue-gray dark:hover:text-white"
            >
              {bannerText.savePreferences}
            </Button>
            <Button
              as="span"
              onClick={() => setIsManagingPreferences(false)}
              className="cursor-pointer rounded-lg bg-blue-gray text-bold text-white hover:border-white hover:bg-orange-web dark:bg-blue-gray dark:hover:border dark:hover:border-white dark:hover:bg-orange-web dark:hover:text-white"
            >
              {bannerText.cancel}
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  }
}
