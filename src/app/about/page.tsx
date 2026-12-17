import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Prathmesh Sharma’s journey from a student attendance planner to backend engineering, reinforcement learning and robotics at Indus University.",
};

export default function AboutPage() {
  return <AboutContent />;
}
