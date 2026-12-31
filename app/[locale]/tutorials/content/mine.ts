export const mine = {
  en: `The computers that find blocks are rewarded with SINTROP (SIN). Results depend on the network difficulty, but it is possible to find some blocks even mining with the processor alone. That way anyone can get SIN for fees without depending on anyone.

### 1. Have a node in sync

Follow [How to run a Sintrop node](/tutorials/how-to-run-a-sintrop-node). The mining program runs on the same computer as the node. Never open port 8545 to the internet.

### 2. Check the reward address

The address is set in the command that starts the node, in \`miner.etherbase\`. To change it while the node is running, type in the geth console:

\`\`\`
miner.setEtherbase('0xYOUR_WALLET')
\`\`\`

### 3. Mine with the processor

\`\`\`
miner.start()
\`\`\`

To stop:

\`\`\`
miner.stop()
\`\`\`

### 4. Mine with a graphics card

Use a third-party mining program, such as [ethminer](https://github.com/ethereum-mining/ethminer/releases/tag/v0.18.0). Install the drivers of your card, extract the program, open a terminal in its folder and, with the node running, run:

\`\`\`
./ethminer -G -P http://localhost:8545
\`\`\`

Mining with a graphics card works best on Ubuntu. Set the power limit of the card so it does not use more energy without a better result.

### Tips

- The computer must stay on and online while mining. The longer it mines, the more chances to find blocks.
- The Sintrop network encourages renewable energy, such as solar, wind or hydro, for mining computers.
- The balance shows in My tokens, in [Sintrop Core](/resources).`,
  pt: `Os computadores que encontram os blocos são remunerados com SINTROP (SIN). O resultado depende da dificuldade da rede, mas é possível encontrar alguns blocos mesmo minerando só com o processador. Assim, qualquer pessoa consegue o SIN para as taxas sem depender de ninguém.

### 1. Tenha um nó sincronizado

Siga [Como rodar um node na Sintrop](/tutorials/como-rodar-um-node-na-sintrop). O programa de mineração roda no mesmo computador do nó. Nunca abra a porta 8545 para a internet.

### 2. Confira o endereço da recompensa

O endereço é definido no comando que inicia o nó, em \`miner.etherbase\`. Para trocar com o nó ligado, digite no console do geth:

\`\`\`
miner.setEtherbase('0xSUA_CARTEIRA')
\`\`\`

### 3. Minere com o processador

\`\`\`
miner.start()
\`\`\`

Para parar:

\`\`\`
miner.stop()
\`\`\`

### 4. Minere com placa de vídeo

Use um programa de mineração de terceiros, como o [ethminer](https://github.com/ethereum-mining/ethminer/releases/tag/v0.18.0). Instale os drivers da sua placa, extraia o programa, abra um terminal na pasta dele e, com o nó ligado, rode:

\`\`\`
./ethminer -G -P http://localhost:8545
\`\`\`

A mineração com placa de vídeo funciona melhor no Ubuntu. Ajuste o limite de energia da placa para não gastar mais sem aumentar o resultado.

### Dicas

- O computador precisa ficar ligado e conectado à internet enquanto minera. Quanto mais tempo minerando, mais chances de encontrar blocos.
- A rede Sintrop incentiva o uso de energia renovável, como solar, eólica ou hídrica, nos computadores que mineram.
- O saldo aparece em Meus tokens, no [Sintrop Core](/resources).`,
};
