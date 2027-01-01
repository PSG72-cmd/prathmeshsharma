import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Prathmesh Sharma's path from Arduino robots and software projects to robotics software at Indus University.",
};

export default function AboutPage() {
  return <AboutContent />;
}
