import Link from "next/link";
import Image from "next/image";
import { TType } from "@/types/t";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { Check } from "lucide-react";
import { ReleaseProps } from "@/types/github";
import { findAsset, SystemNames } from "@/lib/releases";
import WindowsIcon from "@/public/assets/icons/win.png";
import LinuxIcon from "@/public/assets/icons/linux.png";
import MacosIcon from "@/public/assets/icons/macos.png";
import ScreenEN from "@/public/assets/images/sintrop-core-en.png";
import ScreenPT from "@/public/assets/images/sintrop-core-pt.png";

interface Props {
  t: TType;
  locale: string;
  /** Latest release, when GitHub answered */
  latest?: ReleaseProps;
}

const SYSTEMS: {
  system: SystemNames;
  label: string;
  icon: typeof WindowsIcon;
}[] = [
  { system: "windows", label: "Windows", icon: WindowsIcon },
  { system: "macos", label: "macOS", icon: MacosIcon },
  { system: "linux", label: "Linux", icon: LinuxIcon },
];

const RESOURCES_PATH = "/resources#sintrop-core";

export function SintropCore({ t, locale, latest }: Props) {
  const features = [t("coreFeature1"), t("coreFeature2"), t("coreFeature3")];

  return (
    <section
      id="sintrop-core"
      className="container mx-auto scroll-mt-8 px-5 pb-16 lg:px-20 lg:pb-24"
    >
      <div className="grid gap-10 rounded-3xl bg-hero-forest p-6 text-white md:p-10 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-14 lg:p-14">
        <div>
          <span className="font-anta text-xs uppercase tracking-[0.2em] text-brand-tint">
            {t("coreKicker")}
          </span>
          <h2 className="mt-3 text-3xl text-white md:text-4xl">Sintrop Core</h2>
          <p className="mt-4 text-lg text-white/75">{t("coreLead")}</p>

          <ul className="mt-6 flex flex-col gap-2.5">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-white/85">
                <Check size={18} className="mt-1 shrink-0 text-brand-tint" />
                {feature}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm font-semibold text-white/75">
            {t("coreDownload")}
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            {SYSTEMS.map(({ system, label, icon }) => (
              <a
                key={system}
                href={
                  findAsset(latest, "sintrop-core", system)
                    ?.browser_download_url ?? RESOURCES_PATH
                }
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-5 font-semibold text-brand-forest transition-colors hover:bg-brand-tint"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-forest">
                  <Image src={icon} alt="" width={16} height={16} />
                </span>
                {label}
                <FiDownload size={16} />
              </a>
            ))}
          </div>

          <Link
            href={RESOURCES_PATH}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/75 hover:text-white"
          >
            {t("coreAllVersions")}
            <FiArrowRight size={15} />
          </Link>
        </div>

        <Image
          src={locale === "pt" ? ScreenPT : ScreenEN}
          alt={t("coreImageAlt")}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-auto w-full rounded-xl border border-white/15 shadow-2xl"
        />
      </div>
    </section>
  );
}
