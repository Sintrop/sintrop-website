import { ReleaseProps } from "@/types/github";
import Link from "next/link";
import WindowsIcon from "@/public/assets/icons/win.png";
import LinuxIcon from "@/public/assets/icons/linux.png";
import MacosIcon from "@/public/assets/icons/macos.png";
import Image, { StaticImageData } from "next/image";
import { TType } from "@/types/t";
import { findAsset, ReleaseType, SystemNames } from "@/lib/releases";

const SYSTEMS: Record<
  SystemNames,
  { label: string; note: string; image: StaticImageData }
> = {
  windows: { label: "windows", note: "", image: WindowsIcon },
  linux: { label: "linux/ubuntu", note: "", image: LinuxIcon },
  macos: { label: "macos", note: "", image: MacosIcon },
  macosArm: { label: "macos", note: "macApple", image: MacosIcon },
  macosIntel: { label: "macos", note: "macIntel", image: MacosIcon },
};

interface Props {
  system: SystemNames;
  release: ReleaseProps;
  t: TType;
  releaseType: ReleaseType;
}

export function SystemItemDownload({ system, release, t, releaseType }: Props) {
  const { label, note, image } = SYSTEMS[system];
  const asset = findAsset(release, releaseType, system);

  if (!asset) return null;

  return (
    <Link
      href={asset.browser_download_url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-[150px] w-[120px] flex-col items-center justify-center rounded-xl bg-brand-forest p-2 transition-opacity hover:opacity-90"
    >
      <Image alt="" src={image} height={50} width={50} />

      <p className="mt-3 text-center text-white">{t(label)}</p>
      {note && <p className="text-center text-xs text-gray-300">{t(note)}</p>}
      <p className="text-center text-xs text-gray-300">
        {t("clickToDownload")}
      </p>
    </Link>
  );
}
