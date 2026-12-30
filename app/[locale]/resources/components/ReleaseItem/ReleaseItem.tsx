import { ReleaseProps } from "@/types/github";
import { TType } from "@/types/t";
import { format } from "date-fns";
import { marked } from "marked";
import { SystemItemDownload } from "./SystemItemDownload";
import { ReleaseType, SystemNames } from "@/lib/releases";
import Link from "next/link";

interface Props {
  t: TType;
  release: ReleaseProps;
  latest?: boolean;
  releaseType: ReleaseType;
}

const SYSTEMS: Record<Props["releaseType"], SystemNames[]> = {
  "go-sintrop": ["windows", "linux", "macosArm", "macosIntel", "macos"],
  "sintrop-core": ["windows", "linux", "macos"],
};

export function ReleaseItem({ t, release, latest, releaseType }: Props) {
  return (
    <div className="flex w-full flex-wrap justify-between gap-6 rounded-2xl border border-line bg-surface p-6">
      <div className="flex w-full flex-col md:max-w-[50%]">
        <div className="flex items-center gap-3">
          <h4 className="text-xl">{release?.name}</h4>

          {latest && (
            <span className="rounded-full border border-brand px-3 py-0.5 text-xs font-medium text-brand-deep">
              {t("latest")}
            </span>
          )}
        </div>
        <p className="mt-1 text-xs text-ink-soft">
          {format(new Date(release?.created_at), "yyyy/MM/dd - kk:mm")}
        </p>
        {release?.body && (
          <details className="mt-3 text-sm text-ink-soft md:max-w-[90%]">
            <summary className="cursor-pointer font-semibold text-brand-deep">
              {t("releaseNotes")}
            </summary>
            <div
              className="markdown-content mt-3 [overflow-wrap:anywhere]"
              dangerouslySetInnerHTML={{
                __html: marked.parse(release.body, { async: false }),
              }}
            />
          </details>
        )}
      </div>

      <div className="flex flex-col w-full md:max-w-[50%] mt-10 md:mt-0">
        <h4 className="text-xl text-center lg:text-start">{t("download")}</h4>
        <div className="flex flex-wrap gap-5 justify-center mt-5 lg:mt-1 lg:justify-start">
          {SYSTEMS[releaseType].map((system) => (
            <SystemItemDownload
              key={system}
              t={t}
              release={release}
              system={system}
              releaseType={releaseType}
            />
          ))}
        </div>

        <Link
          href={release.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 text-center text-sm font-semibold text-brand-deep hover:underline"
        >
          {t("clickHereToSeeAllVersions")}
        </Link>
      </div>
    </div>
  );
}
