export const runNode = {
  en: `Sintrop is a blockchain kept by the computers connected to the network, the nodes. Each node stores a copy of every transaction and helps process new ones. The computers that find blocks are rewarded with SINTROP (SIN), which also pays every transaction fee.

To get the commands already filled in with your wallet address, use the [guided setup](/run-a-node).

### 1. Download go-sintrop

From the [releases page](https://github.com/Sintrop/go-sintrop/releases/latest), download the .zip file of your system:

- **Windows:** starts with \`go-sintrop-win64\`
- **Ubuntu:** starts with \`go-sintrop-linux\`
- **Mac with Apple chip (M1 or newer):** starts with \`go-sintrop-osx-arm64\`
- **Intel Mac:** starts with \`go-sintrop-osx-amd64\`

Your browser and system may warn that the program comes from an unknown source. This is expected: go-sintrop is open source and comes straight from Sintrop's official repository. On Windows, if "Windows protected your PC" appears, click More info and then Run anyway.

### 2. Extract the file

**Windows:** in the Downloads folder, right-click the file and choose Extract All. Open the extracted folder, which contains geth.exe.

**Ubuntu:** open Terminal and run:

\`\`\`
cd ~/Downloads
unzip go-sintrop-linux-*.zip -d go-sintrop
cd go-sintrop
\`\`\`

**Mac:** open Terminal and run the commands below. The last one unblocks geth, which macOS blocks because it came from the internet. If Safari already extracted the file, open Terminal in the extracted folder and run only the last one.

\`\`\`
cd ~/Downloads
unzip go-sintrop-osx-*.zip -d go-sintrop
cd go-sintrop
xattr -d com.apple.quarantine geth
\`\`\`

### 3. Start the node

Replace \`0xYOUR_WALLET\` with the address that will receive the mining rewards.

**Windows:** in the geth.exe folder, click the address bar, type powershell and press Enter. In the PowerShell window, paste and run:

\`\`\`
.\\geth.exe --identity Sintrop --datadir ./sintrop_node --sintrop --syncmode "full" --cache=1024 --port 25225 --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3 --miner.threads=1 --miner.etherbase=0xYOUR_WALLET console
\`\`\`

**Ubuntu and Mac:** in the same Terminal, paste and run:

\`\`\`
./geth --identity Sintrop --datadir ./sintrop_node --sintrop --syncmode "full" --cache=1024 --port 25225 --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3 --miner.threads=1 --miner.etherbase=0xYOUR_WALLET console
\`\`\`

The command opens the RPC (port 8545) to your own computer only. Do not use \`--http.addr 0.0.0.0\` on a node that mines: anyone on the internet could use your node.

So that other nodes can find yours, open only port 25225 on your router or firewall, TCP and UDP.

### 4. Wait for the sync

The node downloads a full copy of the blockchain, which takes a while. It is in sync when the block number in the Terminal reaches the current block, shown in the [explorer](https://explorer.sintrop.com).

### 5. Start mining

With the node in sync, type in the geth console:

\`\`\`
miner.start()
\`\`\`

To stop mining:

\`\`\`
miner.stop()
\`\`\`

Each block found sends the reward to your address. The balance shows in My tokens, in [Sintrop Core](/resources). To mine with a graphics card, see [How to mine Sintrop](/tutorials/how-to-mine-sintrop-alone).

### 6. Shut down safely

Press Ctrl + D in the console. Do not just close the window.`,
  pt: `A Sintrop é uma blockchain mantida pelos computadores conectados à rede, os nós. Cada nó guarda uma cópia de todas as transações e ajuda a processar as novas. Os computadores que encontram os blocos são remunerados com SINTROP (SIN), que também paga as taxas de cada transação.

Para receber os comandos já preenchidos com o endereço da sua carteira, use a [configuração guiada](/run-a-node).

### 1. Baixe o go-sintrop

Na [página de versões](https://github.com/Sintrop/go-sintrop/releases/latest), baixe o arquivo .zip do seu sistema:

- **Windows:** começa com \`go-sintrop-win64\`
- **Ubuntu:** começa com \`go-sintrop-linux\`
- **Mac com chip Apple (M1 ou mais novo):** começa com \`go-sintrop-osx-arm64\`
- **Mac Intel:** começa com \`go-sintrop-osx-amd64\`

O navegador e o sistema podem avisar que o programa é de origem desconhecida. Isso é esperado: o go-sintrop é de código aberto e vem direto do repositório oficial da Sintrop. No Windows, se aparecer "O Windows protegeu o computador", clique em Mais informações e depois em Executar assim mesmo.

### 2. Extraia o arquivo

**Windows:** na pasta Downloads, clique com o botão direito no arquivo e escolha Extrair tudo. Abra a pasta extraída, que tem o arquivo geth.exe.

**Ubuntu:** abra o Terminal e rode:

\`\`\`
cd ~/Downloads
unzip go-sintrop-linux-*.zip -d go-sintrop
cd go-sintrop
\`\`\`

**Mac:** abra o Terminal e rode os comandos abaixo. O último libera o geth, que o macOS bloqueia por ter vindo da internet. Se o Safari já extraiu o arquivo, abra o Terminal na pasta extraída e rode só o último.

\`\`\`
cd ~/Downloads
unzip go-sintrop-osx-*.zip -d go-sintrop
cd go-sintrop
xattr -d com.apple.quarantine geth
\`\`\`

### 3. Inicie o nó

Troque \`0xSUA_CARTEIRA\` pelo endereço que vai receber as recompensas da mineração.

**Windows:** na pasta do geth.exe, clique na barra de endereço, digite powershell e aperte Enter. No PowerShell que abrir, cole e rode:

\`\`\`
.\\geth.exe --identity Sintrop --datadir ./sintrop_node --sintrop --syncmode "full" --cache=1024 --port 25225 --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3 --miner.threads=1 --miner.etherbase=0xSUA_CARTEIRA console
\`\`\`

**Ubuntu e Mac:** no mesmo Terminal, cole e rode:

\`\`\`
./geth --identity Sintrop --datadir ./sintrop_node --sintrop --syncmode "full" --cache=1024 --port 25225 --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3 --miner.threads=1 --miner.etherbase=0xSUA_CARTEIRA console
\`\`\`

O comando deixa o RPC (porta 8545) aberto só para o próprio computador. Não use \`--http.addr 0.0.0.0\` num nó que minera: qualquer pessoa na internet poderia usar o seu nó.

Para outros nós encontrarem o seu, libere no roteador ou firewall só a porta 25225, em TCP e UDP.

### 4. Espere a sincronização

O nó baixa uma cópia completa da blockchain, o que leva um tempo. Ele está sincronizado quando o número do bloco no Terminal chegar ao bloco atual, que aparece no [explorador](https://explorer.sintrop.com).

### 5. Comece a minerar

Com o nó sincronizado, digite no próprio console do geth:

\`\`\`
miner.start()
\`\`\`

Para parar a mineração:

\`\`\`
miner.stop()
\`\`\`

Cada bloco encontrado envia a recompensa para o seu endereço. O saldo aparece em Meus tokens, no [Sintrop Core](/resources). Para minerar com placa de vídeo, veja [Como minerar Sintrop](/tutorials/como-minerar-solo-sintrop).

### 6. Desligue com segurança

Aperte Ctrl + D no console. Não feche a janela direto.`,
};
