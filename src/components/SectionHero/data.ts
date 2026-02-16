import Image, { StaticImageData } from "next/image";
import { Route } from "@/routers/types";
import imageRightPng from "@/images/hero-right.png";
import imageRightPng2 from "@/images/hero-right-2.png";
import imageRightPng3 from "@/images/hero-right-3.png";

interface Hero2DataType {
  image: StaticImageData | string;
  heading: string;
  subHeading: string;
  btnText: string;
  btnLink: Route;
}

export const HERO2_DEMO_DATA: Hero2DataType[] = [
  {
    image: imageRightPng2,
    heading: "Books & Stationery for Everyone",
    subHeading: "Discover amazing books and supplies 📚",
    btnText: "Shop now",
    btnLink: "/",
  },
  {
    image: imageRightPng3,
    heading: "Premium Writing Essentials",
    subHeading: "Quality pens, notebooks & more ✏️",
    btnText: "Browse collection",
    btnLink: "/",
  },
  {
    image: imageRightPng,
    heading: "Your Reading Adventure Starts Here",
    subHeading: "Fiction, non-fiction & educational books 📖",
    btnText: "Find books",
    btnLink: "/",
  },
];
