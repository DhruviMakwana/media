
import Banner from "./banner/banner";
import Faq from "./faq/faq";
import Pricing from "./pricing/pricing";
import Client from "./client/client";
import Contact from "./contact/contact";
import Feature from "./feature/feature";

const LandingPage = () => {
  return (
    <>      
      <Banner />
      <Feature/>
      <Faq />
      <Pricing/>
      <Client/>
      <Contact/>
    </>
  );
};

export default LandingPage;
