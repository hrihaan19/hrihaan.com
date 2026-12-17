import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutPage from "./AboutPage";

export const metadata: Metadata = {
  title: "About",
  description:
    "Hrihaan Bhutani is a senior at Emerald High School in Dublin, CA, co-founder of RISE, and a former Student Board Trustee. Class of 2027.",
};

export default function About() {
  return (
    <div className="wrap">
      <Header current="about" />
      <main id="main">
        <AboutPage />
      </main>
      <Footer />
    </div>
  );
}
