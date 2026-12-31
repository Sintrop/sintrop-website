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

export const NODE_SYSTEMS = [
  "windows",
  "linux",
  "macosArm",
  "macosIntel",
] as const;
export type NodeSystem = (typeof NODE_SYSTEMS)[number];

/** Release files with geth alone, the one a node needs. */
const NODE_ASSET_PREFIX: Record<NodeSystem, string> = {
  windows: "go-sintrop-win64-",
  linux: "go-sintrop-linux-",
  macosArm: "go-sintrop-osx-arm64-",
  macosIntel: "go-sintrop-osx-amd64-",
};

export interface NodeFile {
  name: string;
  url?: string;
}

/** File of each system in a release; without the release, only the pattern of the name. */
export function nodeFiles(
  release: ReleaseProps | undefined
): Record<NodeSystem, NodeFile> {
  return Object.fromEntries(
    NODE_SYSTEMS.map((system) => {
      const prefix = NODE_ASSET_PREFIX[system];
      const asset = release?.assets.find(
        (item) => item.name.startsWith(prefix) && item.name.endsWith(".zip")
      );
      return [
        system,
        { name: asset?.name ?? `${prefix}*.zip`, url: asset?.browser_download_url },
      ];
    })
  ) as Record<NodeSystem, NodeFile>;
}
