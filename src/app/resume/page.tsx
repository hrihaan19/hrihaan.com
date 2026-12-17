import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ResumePage from "./ResumePage";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Hrihaan Bhutani is a senior at Emerald High School in Dublin, CA: co-founder of RISE, researcher, and former Student Board Trustee. Class of 2027.",
};

export default function Resume() {
  return (
    <div className="wrap">
      <Header current="resume" />
      <main id="main">
        <ResumePage />
      </main>
      <Footer />
    </div>
  );
}
