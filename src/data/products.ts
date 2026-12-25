import { productStories } from "@/data/productStories";
import { projectsData } from "@/data/projectsData";

export type ProductMedia = {
  src: string;
  alt: string;
  portrait?: boolean;
};

export type ShowcaseProduct = {
  id: string;
  title: string;
  status?: string;
  hook: string;
  story: string;
  highlights: readonly string[];
  role?: string;
  techStack: string[];
  liveUrl?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  overlayMedia?: ProductMedia;
  media: ProductMedia[];
};

function getRawProject(id: string) {
  const found = projectsData.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Missing project in projectsData: ${id}`);
  }
  return found;
}

function getStory(id: string) {
  const found = productStories[id];
  if (!found) {
    throw new Error(`Missing story in productStories: ${id}`);
  }
  return found;
}

const vtrade = getRawProject("vtrade");
const splitable = getRawProject("splitable");
const hotelSurvey = getRawProject("hotel-survey");
const medeniyeTekno = getRawProject("medeniyetekno");

export const showcaseProducts: ShowcaseProduct[] = [
  {
    id: "vtrade",
    title: "Virtual Trade",
    ...getStory("vtrade"),
    techStack: [...vtrade.techStack, "React Native"],
    sourceUrl: "https://github.com/mubakli/v-trade-RN",
    sourceLabel: "Mobile source",
    overlayMedia: {
      src: "/projects/vtrade-mobile/trade.png",
      alt: "Virtual Trade mobile trading screen",
      portrait: true,
    },
    media: [
      { src: "/projects/vtrade/image-1.png", alt: "Virtual Trade web landing page" },
      { src: "/projects/vtrade/image-4.png", alt: "Virtual Trade markets view" },
      { src: "/projects/vtrade/image-3.png", alt: "Virtual Trade portfolio dashboard" },
      { src: "/projects/vtrade/image-2.png", alt: "Virtual Trade trade execution view" },
      { src: "/projects/vtrade/image-5.png", alt: "Virtual Trade activity screen" },
      { src: "/projects/vtrade-mobile/home.png", alt: "Virtual Trade mobile home screen", portrait: true },
      { src: "/projects/vtrade-mobile/market.png", alt: "Virtual Trade mobile markets screen", portrait: true },
      { src: "/projects/vtrade-mobile/trade.png", alt: "Virtual Trade mobile trading screen", portrait: true },
    ],
  },
  {
    id: "splitable",
    title: "Splitable",
    ...getStory("splitable"),
    techStack: splitable.techStack,
    media: [
      { src: "/splitable-landing.png", alt: "Splitable landing page" },
      { src: "/splitable-dashboard.png", alt: "Splitable expense dashboard" },
      { src: "/splitable-debts.png", alt: "Splitable debt summary" },
      { src: "/splitable-groups.png", alt: "Splitable shared groups view" },
    ],
  },
  {
    id: "hotel-survey",
    title: "Hotel Survey",
    status: "Live",
    ...getStory("hotel-survey"),
    techStack: hotelSurvey.techStack,
    liveUrl: "https://demanorhotel.com/en/opinions",
    media: [
      { src: "/survey-landing.png", alt: "Hotel Survey landing page" },
      { src: "/survey-form-en.png", alt: "Hotel Survey English guest form" },
      { src: "/survey-form-ru.png", alt: "Hotel Survey Russian guest form" },
    ],
  },
  {
    id: "medeniyetekno",
    title: "MedeniyeTekno",
    status: medeniyeTekno.status,
    ...getStory("medeniyetekno"),
    techStack: medeniyeTekno.techStack,
    liveUrl: medeniyeTekno.liveUrl,
    media: [
      { src: "/medeniyetekno-1.png", alt: "MedeniyeTekno homepage" },
      { src: "/medeniyetekno-2.png", alt: "MedeniyeTekno events section" },
      { src: "/medeniyetekno-3.png", alt: "MedeniyeTekno club showcase" },
    ],
  },
];
