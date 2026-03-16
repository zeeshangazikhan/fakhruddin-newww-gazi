import { Metadata } from "next";
import HomeThreeMain from "@/pages/homes/home-3";

export const metadata: Metadata = {
  title: "Fakhruddin - Home Page",
};

export default function Home() {
  return (
    <>
      <HomeThreeMain />
    </>
  );
}
