export const docker = {
  en: `The simplest way to run a node is the [prebuilt client](/tutorials/how-to-run-a-sintrop-node). Docker is an alternative for those who already work with containers.

### 1. Build the image

With Docker installed and running, clone the repository and build the image:

\`\`\`
git clone https://github.com/Sintrop/go-sintrop.git
cd go-sintrop
docker build -t go_sintrop .
\`\`\`

### 2. Start the container

The \`~/sintrop_node\` folder of your computer keeps the blockchain data. Port 8545 is open to your own computer only.

\`\`\`
docker run -p 25225:25225 -p 25225:25225/udp -p 127.0.0.1:8545:8545 -it -v ~/sintrop_node:/go-sintrop/sintrop_node go_sintrop
\`\`\`

### 3. Start the node

Inside the container, replace \`0xYOUR_WALLET\` with your address and run:

\`\`\`
geth --identity Sintrop --datadir ./sintrop_node --sintrop --syncmode "full" --cache=1024 --port 25225 --http --http.addr 0.0.0.0 --http.port 8545 --http.api eth,net,web3 --miner.threads=1 --miner.etherbase=0xYOUR_WALLET console
\`\`\`

The \`0.0.0.0\` applies only inside the container. Outside it, the command of step 2 limits access to your computer.

### 4. Follow and mine

In the geth console, see the current block and start or stop mining:

\`\`\`
eth.blockNumber
miner.start()
miner.stop()
\`\`\`

To shut the node down safely, press Ctrl + D in the console.

If you need a server open to the public, follow [How to run your own RPC](/tutorials/how-to-run-an-rpc).`,
  pt: `O jeito mais simples de rodar um nó é o [cliente pré-compilado](/tutorials/como-rodar-um-node-na-sintrop). O Docker é uma alternativa para quem já trabalha com contêineres.

### 1. Construa a imagem

Com o Docker instalado e em execução, clone o repositório e construa a imagem:

\`\`\`
git clone https://github.com/Sintrop/go-sintrop.git
cd go-sintrop
docker build -t go_sintrop .
\`\`\`

### 2. Inicie o contêiner

A pasta \`~/sintrop_node\` do seu computador guarda os dados da blockchain. A porta 8545 fica aberta só para o próprio computador.

\`\`\`
docker run -p 25225:25225 -p 25225:25225/udp -p 127.0.0.1:8545:8545 -it -v ~/sintrop_node:/go-sintrop/sintrop_node go_sintrop
\`\`\`

### 3. Inicie o nó

Dentro do contêiner, troque \`0xSUA_CARTEIRA\` pelo seu endereço e rode:

\`\`\`
geth --identity Sintrop --datadir ./sintrop_node --sintrop --syncmode "full" --cache=1024 --port 25225 --http --http.addr 0.0.0.0 --http.port 8545 --http.api eth,net,web3 --miner.threads=1 --miner.etherbase=0xSUA_CARTEIRA console
\`\`\`

O \`0.0.0.0\` vale só dentro do contêiner. Fora dele, o comando do passo 2 limita o acesso ao seu computador.

### 4. Acompanhe e minere

No console do geth, veja o bloco atual e inicie ou pare a mineração:

\`\`\`
eth.blockNumber
miner.start()
miner.stop()
\`\`\`

Para desligar o nó com segurança, aperte Ctrl + D no console.

Se você precisa de um servidor aberto ao público, siga [Como criar o seu próprio RPC](/tutorials/como-criar-um-rpc).`,
};
