"use client";

import { ReactNode, useState } from "react";
import { CommandBlock } from "@/components/Copy/CommandBlock";
import { SINTROP_MAINNET, CLIENT_RELEASES } from "@/lib/network";
import { BuilderLabels } from "./builderLabels";
import { NodeFile, NodeSystem } from "@/lib/releases";
import { FiDownload } from "react-icons/fi";

type MethodChoice = "docker" | "binary";

interface Props {
  labels: BuilderLabels;
  files: Record<NodeSystem, NodeFile>;
}

interface Step {
  title: string;
  body: ReactNode;
}

const WALLET_PLACEHOLDER = "0xYourWalletAddress";

export function NodeSetupBuilder({ labels, files }: Props) {
  const [method, setMethod] = useState<MethodChoice>("binary");
  const [system, setSystem] = useState<NodeSystem>("windows");
  const [wallet, setWallet] = useState("");

  const etherbase = wallet.trim() || WALLET_PLACEHOLDER;
  const walletLooksOff =
    wallet.trim().length > 0 && !/^0x[0-9a-fA-F]{40}$/.test(wallet.trim());

  const { p2pPort, httpPort } = SINTROP_MAINNET;

  // The RPC is open to this machine only. In Docker it listens on every interface of the
  // container, and the port is published on 127.0.0.1.
  const gethCommand = (binary: string, httpAddr: string) =>
    `${binary} --identity Sintrop --datadir ./sintrop_node --sintrop --syncmode "full" --cache=1024 --port ${p2pPort} --http --http.addr ${httpAddr} --http.port ${httpPort} --http.api eth,net,web3 --miner.threads=1 --miner.etherbase=${etherbase} console`;

  const file = files[system];
  const isMac = system === "macosArm" || system === "macosIntel";
  const unknownSource = {
    windows: labels.unknownWindows,
    linux: labels.unknownLinux,
    macosArm: labels.unknownMacos,
    macosIntel: labels.unknownMacos,
  }[system];

  const command = (code: string, caption = "bash") => (
    <CommandBlock
      caption={caption}
      copyLabel={labels.copy}
      copiedLabel={labels.copied}
      command={code}
    />
  );

  const binarySteps: Step[] = [
    {
      title: labels.stepGetTitle,
      body: (
        <>
          <p className="break-words text-ink-soft">
            {labels.stepGetBinary} <strong>{file.name}</strong>.
          </p>
          <a
            href={file.url ?? CLIENT_RELEASES}
            className="inline-flex h-11 items-center gap-2 self-start rounded-full bg-brand-forest px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            <FiDownload size={15} />
            {labels.stepGetDownload}
          </a>
          <div className="rounded-xl border border-line bg-page p-4 text-sm text-ink-soft">
            <p className="font-semibold text-ink">{labels.unknownTitle}</p>
            <p className="mt-1">{labels.unknownText}</p>
            <p className="mt-1">{unknownSource}</p>
          </div>
        </>
      ),
    },
    {
      title: labels.stepExtractTitle,
      body:
        system === "windows" ? (
          <p className="text-ink-soft">{labels.extractWindows}</p>
        ) : (
          <>
            <p className="text-ink-soft">
              {isMac ? labels.extractMacos : labels.extractLinux}
            </p>
            {command(
              [
                "cd ~/Downloads",
                `unzip ${file.name} -d go-sintrop`,
                "cd go-sintrop",
                ...(isMac ? ["xattr -d com.apple.quarantine geth"] : []),
              ].join("\n")
            )}
          </>
        ),
    },
    {
      title: labels.stepStartTitle,
      body: (
        <>
          <p className="text-ink-soft">
            {system === "windows" ? labels.runWindows : labels.runTerminal}
          </p>
          {system === "windows"
            ? command(gethCommand(".\\geth.exe", "127.0.0.1"), "powershell")
            : command(gethCommand("./geth", "127.0.0.1"))}
        </>
      ),
    },
  ];

  const dockerSteps: Step[] = [
    {
      title: labels.stepPrereqTitle,
      body: <p className="text-ink-soft">{labels.stepPrereqDocker}</p>,
    },
    {
      title: labels.stepGetTitle,
      body: (
        <>
          <p className="text-ink-soft">{labels.stepGetDockerClone}</p>
          {command(
            `git clone https://github.com/sintrop/go-sintrop.git\ncd go-sintrop\ndocker build -t go_sintrop .`
          )}
        </>
      ),
    },
    {
      title: labels.stepStartTitle,
      body: (
        <>
          <p className="text-ink-soft">{labels.stepStartDockerDesc}</p>
          {command(
            `docker run -p ${p2pPort}:${p2pPort} -p ${p2pPort}:${p2pPort}/udp -p 127.0.0.1:${httpPort}:${httpPort} -it -v ~/sintrop_node:/go-sintrop/sintrop_node go_sintrop`
          )}
          <p className="text-ink-soft">{labels.stepStartDockerGeth}</p>
          {command(gethCommand("geth", "0.0.0.0"), "container shell")}
        </>
      ),
    },
  ];

  const steps: Step[] = [
    ...(method === "docker" ? dockerSteps : binarySteps),
    {
      title: labels.stepSyncTitle,
      body: (
        <>
          <p className="text-ink-soft">{labels.stepSyncDesc}</p>
          {command(
            `net.peerCount\neth.syncing\neth.blockNumber`,
            "geth console"
          )}
        </>
      ),
    },
    {
      title: labels.stepMineTitle,
      body: (
        <>
          <p className="text-ink-soft">{labels.stepMineDesc}</p>
          {command(`miner.start()\n// miner.stop()`, "geth console")}
          <p className="text-sm text-ink-soft">{labels.stepMineGpu}</p>
          <p className="text-sm text-ink-soft">{labels.stepStopNote}</p>
        </>
      ),
    },
  ];

  return (
    <div className="rounded-3xl border border-line bg-surface p-6 lg:p-10">
      <h2 className="text-2xl md:text-3xl">{labels.builderTitle}</h2>
      <p className="mt-2 text-ink-soft">{labels.builderLead}</p>

      <div className="mt-8 flex flex-col gap-6">
        <Choice
          legend={labels.builderMethod}
          options={[
            { value: "binary", label: labels.builderMethodBinary },
            { value: "docker", label: labels.builderMethodDocker },
          ]}
          value={method}
          onChange={(v) => setMethod(v as MethodChoice)}
        />
        {method === "binary" && (
          <Choice
            legend={labels.builderSystem}
            options={[
              { value: "windows", label: labels.systemWindows },
              { value: "linux", label: labels.systemLinux },
              { value: "macosArm", label: labels.systemMacosArm },
              { value: "macosIntel", label: labels.systemMacosIntel },
            ]}
            value={system}
            onChange={(v) => setSystem(v as NodeSystem)}
          />
        )}
      </div>

      <div className="mt-6">
        <label
          htmlFor="reward-wallet"
          className="text-sm font-medium text-ink"
        >
          {labels.builderWallet}
        </label>
        <input
          id="reward-wallet"
          type="text"
          inputMode="text"
          autoComplete="off"
          spellCheck={false}
          placeholder={WALLET_PLACEHOLDER}
          value={wallet}
          onChange={(e) => setWallet(e.target.value)}
          className="mt-2 w-full rounded-xl border border-line bg-page px-4 py-3 font-anta text-sm text-ink outline-none focus:border-brand"
        />
        <p className="mt-1.5 text-xs text-ink-soft">
          {walletLooksOff ? labels.builderWalletInvalid : labels.builderWalletHint}
        </p>
      </div>

      <ol className="mt-10 flex flex-col gap-8">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-tint font-anta text-sm text-brand-deep">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg">{step.title}</h3>
              <div className="mt-2 flex flex-col gap-3">{step.body}</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

interface ChoiceProps {
  legend: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

function Choice({ legend, options, value, onChange }: ChoiceProps) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-ink">{legend}</legend>
      <div className="mt-2 grid grid-cols-2 gap-2 md:flex">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={active}
              className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "border-brand bg-brand-tint text-brand-deep"
                  : "border-line bg-page text-ink-soft hover:border-brand/50"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
