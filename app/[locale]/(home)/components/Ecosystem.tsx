import Image from "next/image";
import { TType } from "@/types/t";
import { FiArrowUpRight } from "react-icons/fi";
import { appsList } from "@/components/AppLink/appsList";
import { addressUrl } from "@/lib/network";

interface Props {
  t: TType;
}

export function Ecosystem({ t }: Props) {
  return (
    <section className="bg-surface-sunken">
      <div className="container mx-auto px-5 py-16 lg:px-20 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl">{t("ecosystemTitle")}</h2>
          <p className="mt-3 text-lg text-ink-soft">{t("ecosystemLead")}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {appsList.map((app) => (
            <div
              key={app.name}
              className="flex flex-col rounded-2xl border border-line bg-surface p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-brand-forest">
                  <Image
                    alt=""
                    src={app.image}
                    width={48}
                    height={48}
                    unoptimized={app.image.endsWith(".svg")}
                    className="h-full w-full object-contain"
                  />
                </span>
                <h3 className="text-lg leading-tight">{app.name}</h3>
              </div>
              <p className="mt-3 text-sm text-ink-soft">{t(app.description)}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5">
                {app.website && (
                  <AppLink href={app.website} label={t("appWebsite")} />
                )}
                <AppLink
                  href={addressUrl(app.contract)}
                  label={t("appContract")}
                />
                <AppLink href={app.code} label={t("appCode")} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-deep hover:underline"
    >
      {label}
      <FiArrowUpRight size={14} />
    </a>
  );
}
