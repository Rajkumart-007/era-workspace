import type { Metadata } from "next";
import MeetingHall360Viewer from "@/components/MeetingHall360Viewer";

export const metadata: Metadata = {
  title: "360° Meeting Hall Virtual Tour",
  description:
    "Explore ERA Workspace's 20-seat executive meeting hall in an interactive 360° 3D walkthrough.",
};

export default function MeetingHall360Page() {
  return <MeetingHall360Viewer />;
}
