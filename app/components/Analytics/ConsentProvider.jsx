import GoogleAnalytics from "./GoogleAnalytics";
import ConsentBanner from "./ConsentBanner";

const ConsentProvider = ({ children, ga_id }) => {
  return (
    <>
      <ConsentBanner />
      <GoogleAnalytics ga_id={ga_id} />
      {children}
    </>
  );
};

export default ConsentProvider;
