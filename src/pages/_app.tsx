import { type AppType } from "next/app";
import { Marcellus, Manrope } from "next/font/google";

import { api } from "~/utils/api";

import "~/styles/globals.css";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <div className={`${manrope.variable} ${marcellus.variable} ${manrope.className}`}>
      <Component {...pageProps} />
    </div>
  );
};

export default api.withTRPC(MyApp);
