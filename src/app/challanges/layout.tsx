import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Challenges Lab",
  robots: { index: false, follow: false },
};

export default function ChallengesLayout({ children }: { children: React.ReactNode }) {
  return <div className="legacy-dark-page">{children}</div>;
}
