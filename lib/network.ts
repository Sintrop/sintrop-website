/**
 * Canonical Sintrop mainnet parameters. Every page that
 * shows connection details, wallet config or node commands reads from here.
 */
export const SINTROP_MAINNET = {
  name: "Sintrop",
  chainId: 250225,
  chainIdHex: "0x3D171",
  currencyName: "SINTROP",
  currencySymbol: "SIN",
  decimals: 18,
  rpcUrl: "https://rpc.sintrop.com",
  explorerUrl: "https://explorer.sintrop.com",
  p2pPort: 25225,
  httpPort: 8545,
} as const;

/** Page of an address or contract in the block explorer. */
export const addressUrl = (address: string) =>
  `${SINTROP_MAINNET.explorerUrl}/address/${address}`;

export const CLIENT_REPO = "https://github.com/sintrop/go-sintrop";
export const CLIENT_RELEASES = "https://github.com/sintrop/go-sintrop/releases";
