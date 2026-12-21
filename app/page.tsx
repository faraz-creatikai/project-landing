import Image from "next/image";
import { Brain } from "lucide-react";
import { FaGear, FaHouse, FaRegImage } from "react-icons/fa6";
import { IoPeople } from "react-icons/io5";
import { MdMessage } from "react-icons/md";
import ProjectCard, {
  type ProjectCardProps,
} from "@/components/ui/cards/project-card";

/* Tiny 3-bars + trend-arrow glyph (no icon set has this exact one) */
function GrowthIcon() {
  return (
    <svg viewBox="0 0 48 48" className="size-[52px]" fill="currentColor">
      <rect x="5" y="30" width="9" height="13" rx="3" />
      <rect x="19" y="24" width="9" height="19" rx="3" />
      <rect x="33" y="15" width="9" height="28" rx="3" />
      <path
        d="M5 21 15 12l8 6 12-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 5h10v10"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const projects: ProjectCardProps[] = [
  {
    title: "House Price Prediction",
    description: "Predict house prices using\nMachine Learning.",
    url: "house-price.yourdomain.com",
    icon: <FaHouse className="size-14" />,
    tone: "blue",
  },
  {
    title: "Customer Churn Prediction",
    description: "Identify customer churn\nwith AI models.",
    url: "churn.yourdomain.com",
    icon: <IoPeople className="size-16" />,
    tone: "violet",
  },
  {
    title: "Sentiment Analysis",
    description: "Analyze sentiments from\ntext data.",
    url: "sentiment.yourdomain.com",
    icon: <MdMessage className="size-[54px]" />,
    tone: "amber",
  },
  {
    title: "Sales Forecasting",
    description: "Forecast sales using\nML algorithms.",
    url: "sales.yourdomain.com",
    icon: <GrowthIcon />,
    tone: "green",
  },
  {
    title: "Image Classifier",
    description: "Classify images with\nDeep Learning.",
    url: "image.yourdomain.com",
    icon: <FaRegImage className="size-[54px]" />,
    tone: "pink",
  },
  {
    title: "Document Q&A",
    description: "Ask questions from your\nPDF documents.",
    url: "docs.yourdomain.com",
    icon: <FaGear className="size-[54px]" />,
    tone: "blue",
  },
];

export default function Home() {
  return (
    <main className="relative flex-1 overflow-x-clip bg-[linear-gradient(180deg,#f7f8fd_0,#faf9fe_520px)]">
      {/* ── background bubbles (left side) ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-[260px] -left-[153px] size-[350px] rounded-full bg-brand-200" />
        <div className="absolute top-[301px] -left-[91px] size-[182px] rounded-full bg-[radial-gradient(circle_at_20%_58%,#e3defe_0%,#ebe8fd_55%,#f6f5fe_100%)]" />
        <div className="absolute top-[369px] -right-[215px] size-[382px] rounded-full bg-[#e7e3fc] [mask-image:linear-gradient(to_bottom,#000_10%,transparent_33%)]" />
        <div className="absolute top-[188px] left-[33px] hidden size-6 xl:block bg-brand-200 [clip-path:polygon(50%_0,58%_42%,100%_50%,58%_58%,50%_100%,42%_58%,0_50%,42%_42%)]" />
      </div>

      {/* ── hero text ── */}
      <section className="relative z-10 mx-auto w-full max-w-[1413px] px-5 pt-16 xl:pt-[88px] 2xl:left-[2px] 2xl:px-0">
        <div className="xl:pl-24">
          <span className="inline-flex h-10 items-center gap-5 rounded-full bg-brand-100 pr-[17px] pl-4 text-[17.5px] font-medium text-brand-700">
            <Brain className="size-[34px] text-brand-600" strokeWidth={2} />
            ML Project Hub
          </span>

          <h1 className="mt-[14px] font-heading text-[32px] leading-[1.15] font-extrabold text-ink sm:text-[44px] xl:text-[54px] xl:leading-[60px]">
            Host &amp; Manage Your
            <span className="block text-brand-600">Machine Learning Projects</span>
          </h1>

          <p className="mt-[19px] max-w-[540px] text-lg leading-8 sm:text-[22.8px] text-body">
            Deploy, run and access your ML applications easily using Docker and
            Subdomains.
          </p>
          <div className="mt-[21px] h-[3px] w-[54px] rounded-full bg-gradient-to-r from-brand-600 to-brand-400" />
        </div>
      </section>

      {/* ── hero illustration (cropped PNG) ── */}
      <div className="relative z-0 mx-auto mt-10 w-full max-w-[666px] xl:absolute xl:top-0 xl:right-0 xl:mt-0 xl:w-[min(666px,43.4vw)] xl:max-w-none">
        {/* soft blobs that sit behind the left fade of the PNG */}
        <div aria-hidden className="pointer-events-none absolute -top-[2%] -left-[22%] h-[78%] w-[62%] rounded-[50%] bg-[#edebfd] blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute top-[15%] -left-[16%] aspect-square w-[16.5%] rounded-full bg-[#eeecfd]" />
        <div aria-hidden className="pointer-events-none absolute top-[70%] -left-[10%] h-[24%] w-[50%] rounded-[50%] bg-[#e4e1fc] blur-2xl" />
        <Image
          src="/hero-illustration.png"
          alt="Laptop with a brain icon beside Docker, cloud upload and database icons"
          width={666}
          height={446}
          priority
          className="mask-art relative h-auto w-full select-none"
        />
      </div>

      {/* ── projects ── */}
      <section className="relative mx-auto mt-12 w-full max-w-[1413px] px-5 pb-[66px] xl:mt-[58px] 2xl:left-[2px] 2xl:px-0">
        <div className="flex items-center gap-4 sm:gap-8 xl:px-[23px]">
          <div className="h-px flex-1 bg-line" />
          <h2 className="font-heading text-[30px] leading-[48px] font-extrabold sm:text-[41.7px] text-ink">
            Your Projects
          </h2>
          <div className="h-px flex-1 bg-line" />
        </div>
        <p className="mt-[11px] text-center text-base leading-6 sm:text-[19px] text-body">
          Explore and open your deployed ML projects below.
        </p>

        <div className="mt-[24px] grid gap-x-[21px] gap-y-[22px] md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.url} {...p} />
          ))}
        </div>
      </section>
    </main>
  );
}