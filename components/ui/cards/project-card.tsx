import type { ReactNode } from "react";
import { ArrowRight, Globe } from "lucide-react";

const tones = {
  blue: "bg-tile-blue text-icon-blue",
  violet: "bg-tile-violet text-icon-violet",
  amber: "bg-tile-amber text-icon-amber",
  green: "bg-tile-green text-icon-green",
  pink: "bg-tile-pink text-icon-pink",
} as const;

export type ProjectCardProps = {
  title: string;
  description: string; // use "\n" to control the line break
  url: string; // e.g. "house-price.yourdomain.com"
  icon: ReactNode;
  tone: keyof typeof tones;
};

export default function ProjectCard({
  title,
  description,
  url,
  icon,
  tone,
}: ProjectCardProps) {
  return (
    <a
      href={`https://${url}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-[18px] border border-line bg-card pt-[20px] pr-5 pb-[17px] pl-[25px] shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <div className="flex gap-5 2xl:gap-[26px]">
        <div
          className={`grid h-[88px] w-[92px] shrink-0 2xl:h-[98px] 2xl:w-[104px] place-items-center rounded-[22px] ${tones[tone]}`}
        >
          {icon}
        </div>
        <div className="min-w-0 pt-[11px] 2xl:pt-[16px]">
          <h3 className="font-heading text-[21.5px] leading-7 font-bold text-ink 2xl:whitespace-nowrap">
            {title}
          </h3>
          <p className="mt-[5px] text-[18.5px] leading-[25px] text-muted 2xl:whitespace-pre-line">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-[22px] flex items-center justify-between">
        <span className="flex items-center gap-3.5 text-[16.7px] font-medium text-brand-700">
          <Globe className="size-[22px] text-body" strokeWidth={1.7} />
          {url}
        </span>
        <span className="grid size-10 place-items-center rounded-full bg-brand-100 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
          <ArrowRight className="size-5" strokeWidth={2.2} />
        </span>
      </div>
    </a>
  );
}