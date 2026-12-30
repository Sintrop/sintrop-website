import { CORE_REPO } from "@/lib/links";

/** Apps of the Sintrop network, the same list shown in Sintrop Core. */
export interface AppProps {
  name: string;
  /** i18n key of the description */
  description: string;
  image: string;
  website?: string;
  contract: string;
  code: string;
}

export const RC_TOKEN_ADDRESS = "0x3130e3B0D5A7383D70f199257Da6080615040D2F";

export const appsList: AppProps[] = [
  {
    name: "Regeneration Credit",
    description: "apps.regenerationCredit",
    image: "/assets/token.png",
    website: "https://regenerationcredit.org",
    contract: RC_TOKEN_ADDRESS,
    code: "https://github.com/Sintrop/regeneration-credit",
  },
  {
    name: "Regeneration Credit Market",
    description: "apps.market",
    image: "/assets/token.png",
    contract: "0xf72B05CcAEFf94512e92Fa9e4557b98e8Fd40180",
    code: `${CORE_REPO}/deployments/mainnet/RegenerationCreditMarket/v1`,
  },
  {
    name: "Sinswap",
    description: "apps.sinswap",
    image: "/assets/images/apps/sinswap.svg",
    contract: "0xC228e17aE700da01087B0e475c41CF0D98E9b7A1",
    code: `${CORE_REPO}/deployments/mainnet/UniswapV2Router02/v1`,
  },
  {
    name: "Humans Peace Treaty",
    description: "apps.humansPeaceTreaty",
    image: "/assets/images/apps/humans-peace-treaty.svg",
    contract: "0xBB8dC9d71718Ec0148C19ca66Ce1EfdB0f3EcF51",
    code: `${CORE_REPO}/deployments/mainnet/HumansPeaceTreaty/v2`,
  },
  {
    name: "SIN Gas Distributor",
    description: "apps.gasDistributor",
    image: "/assets/images/apps/sin-gas-distributor.svg",
    contract: "0xEa5dF861568038860cc3c7FEe4f44E28C71Db31D",
    code: `${CORE_REPO}/deployments/mainnet/SinGasDistributor/v1`,
  },
];
