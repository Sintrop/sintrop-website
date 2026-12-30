import { AssetReleaseProps, ReleaseProps } from "@/types/github";

export type ReleaseType = "go-sintrop" | "sintrop-core";
export type SystemNames =
  | "windows"
  | "linux"
  | "macos"
  | "macosArm"
  | "macosIntel";

/** Part of the file name of each system. */
const ASSET_NAMES: Record<ReleaseType, Partial<Record<SystemNames, string>>> = {
  "go-sintrop": {
    windows: "go-sintrop-alltools-win64",
    linux: "go-sintrop-alltools-linux",
    macosArm: "go-sintrop-alltools-osx-arm64",
    macosIntel: "go-sintrop-alltools-osx-amd64",
    macos: "go-sintrop-alltools-osx-v",
  },
  "sintrop-core": { windows: ".exe", linux: ".snap", macos: ".dmg" },
};

export function findAsset(
  release: ReleaseProps | undefined,
  releaseType: ReleaseType,
  system: SystemNames
): AssetReleaseProps | undefined {
  const name = ASSET_NAMES[releaseType][system];
  return release?.assets.find(
    (item) =>
      !!name && item.name.includes(name) && !/sha256|blockmap/.test(item.name)
  );
}
