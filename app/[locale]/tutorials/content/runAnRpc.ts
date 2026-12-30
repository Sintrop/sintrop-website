export const runAnRpc = {
  en: `### What an RPC is

The RPC is the address apps and wallets use to read the blockchain and send transactions. Behind it there is a node, which stores a complete copy of the network.

With your own RPC, your app does not depend on anyone else's server, and the network becomes more decentralized.

### What you need

- A server with Ubuntu 22.04 or newer, at least 2 GB of memory and an SSD with at least 40 GB.
- A domain or subdomain pointing to the server's IP (a DNS record of type A).
- A server just for this: do not mine or keep wallets on it.

Replace \`rpc.example.com\` with your domain in the commands below.

### 1. Prepare the server

Log in to the server over SSH and install the required programs.

\`\`\`
sudo apt update
sudo apt install -y curl unzip nginx certbot python3-certbot-nginx
\`\`\`

In the firewall, open only SSH, the website (ports 80 and 443) and port 25225, which the node uses to talk to the network. If the server provider has its own firewall, open the same ports there, with 25225 in TCP and UDP.

\`\`\`
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw allow 25225
sudo ufw enable
\`\`\`

### 2. Install go-sintrop

The commands download the latest version, check that the file is intact and install the program. The check must show OK. They are for x86-64 servers.

\`\`\`
VERSION=$(curl -s https://api.github.com/repos/Sintrop/go-sintrop/releases/latest | sed -n 's/.*"tag_name": "\\(.*\\)".*/\\1/p')
FILE=go-sintrop-linux-$VERSION.zip
curl -LO https://github.com/Sintrop/go-sintrop/releases/download/$VERSION/$FILE
curl -LO https://github.com/Sintrop/go-sintrop/releases/download/$VERSION/$FILE.sha256
sha256sum -c $FILE.sha256
unzip -o $FILE
sudo install -m 755 geth /usr/local/bin/geth
\`\`\`

### 3. Run the node as a service

The node runs with its own user, starts with the server and comes back by itself if it stops. The RPC is reachable only from inside the server.

\`\`\`
sudo useradd --system --create-home --home-dir /var/lib/sintrop --shell /usr/sbin/nologin sintrop

sudo tee /etc/systemd/system/sintrop.service > /dev/null <<'EOF'
[Unit]
Description=Sintrop RPC node
After=network-online.target
Wants=network-online.target

[Service]
User=sintrop
ExecStart=/usr/local/bin/geth --sintrop --datadir /var/lib/sintrop/node --syncmode full --gcmode archive --cache 512 --port 25225 --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3 --http.corsdomain '*'
Restart=always
RestartSec=5
KillSignal=SIGINT
TimeoutStopSec=300

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl daemon-reload
sudo systemctl enable --now sintrop
\`\`\`

### 4. Wait for the sync

The node downloads and checks every block, which takes some time. To follow it (Ctrl + C leaves without stopping the node):

\`\`\`
sudo journalctl -u sintrop -f
\`\`\`

To see which block your node is at. It is ready when it reaches the current block of the network.

\`\`\`
sudo geth attach --exec eth.blockNumber /var/lib/sintrop/node/geth.ipc
\`\`\`

### 5. Open the RPC with HTTPS

nginx receives the requests from the internet, limits the excess per IP and passes them to the node. certbot issues the HTTPS certificate and renews it by itself.

\`\`\`
sudo tee /etc/nginx/sites-available/sintrop-rpc > /dev/null <<'EOF'
limit_req_zone $binary_remote_addr zone=sintrop_rpc:10m rate=20r/s;

server {
  listen 80;
  server_name rpc.example.com;
  client_max_body_size 1m;

  location / {
    limit_req zone=sintrop_rpc burst=40 nodelay;
    proxy_pass http://127.0.0.1:8545;
    proxy_set_header Host localhost;
  }
}
EOF

sudo ln -sf /etc/nginx/sites-available/sintrop-rpc /etc/nginx/sites-enabled/sintrop-rpc
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d rpc.example.com
\`\`\`

### 6. Test from another computer

The answer must contain "result":"0x3d171", which is the number 250225, the identifier of the Sintrop network.

\`\`\`
curl -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"eth_chainId","params":[]}' https://rpc.example.com
\`\`\`

### 7. Use your RPC

Add \`https://rpc.example.com\` in the Settings of Sintrop Core, in your wallet or in the code of your app.

### Good practices

- Never open port 8545 to the internet. Access always goes through nginx.
- Do not enable the admin, debug, miner or personal APIs.
- The copy of the network grows over time. Check the free space with df -h.

To update when a new go-sintrop version is released:

\`\`\`
VERSION=$(curl -s https://api.github.com/repos/Sintrop/go-sintrop/releases/latest | sed -n 's/.*"tag_name": "\\(.*\\)".*/\\1/p')
FILE=go-sintrop-linux-$VERSION.zip
curl -LO https://github.com/Sintrop/go-sintrop/releases/download/$VERSION/$FILE
curl -LO https://github.com/Sintrop/go-sintrop/releases/download/$VERSION/$FILE.sha256
sha256sum -c $FILE.sha256
unzip -o $FILE
sudo install -m 755 geth /usr/local/bin/geth
sudo systemctl restart sintrop
\`\`\``,
  pt: `### O que é um RPC

O RPC é o endereço pelo qual aplicativos e carteiras leem a blockchain e enviam transações. Por trás dele há um nó, que guarda uma cópia completa da rede.

Com o seu próprio RPC, o seu aplicativo não depende do servidor de ninguém, e a rede fica mais descentralizada.

### O que você precisa

- Um servidor com Ubuntu 22.04 ou mais novo, 2 GB de memória ou mais e disco SSD com 40 GB ou mais.
- Um domínio ou subdomínio apontando para o IP do servidor (registro DNS do tipo A).
- Um servidor só para isso: não minere nem guarde carteiras nele.

Troque \`rpc.example.com\` pelo seu domínio nos comandos abaixo.

### 1. Prepare o servidor

Entre no servidor por SSH e instale os programas necessários.

\`\`\`
sudo apt update
sudo apt install -y curl unzip nginx certbot python3-certbot-nginx
\`\`\`

No firewall, abra só o SSH, o site (portas 80 e 443) e a porta 25225, usada pelo nó para conversar com a rede. Se o provedor do servidor tiver um firewall próprio, libere as mesmas portas nele, com a 25225 em TCP e UDP.

\`\`\`
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw allow 25225
sudo ufw enable
\`\`\`

### 2. Instale o go-sintrop

Os comandos baixam a versão mais recente, conferem se o arquivo está íntegro e instalam o programa. A conferência deve mostrar OK. Eles servem para servidores x86-64.

\`\`\`
VERSION=$(curl -s https://api.github.com/repos/Sintrop/go-sintrop/releases/latest | sed -n 's/.*"tag_name": "\\(.*\\)".*/\\1/p')
FILE=go-sintrop-linux-$VERSION.zip
curl -LO https://github.com/Sintrop/go-sintrop/releases/download/$VERSION/$FILE
curl -LO https://github.com/Sintrop/go-sintrop/releases/download/$VERSION/$FILE.sha256
sha256sum -c $FILE.sha256
unzip -o $FILE
sudo install -m 755 geth /usr/local/bin/geth
\`\`\`

### 3. Rode o nó como serviço

O nó roda com um usuário próprio, inicia junto com o servidor e volta sozinho se parar. O RPC fica acessível só dentro do servidor.

\`\`\`
sudo useradd --system --create-home --home-dir /var/lib/sintrop --shell /usr/sbin/nologin sintrop

sudo tee /etc/systemd/system/sintrop.service > /dev/null <<'EOF'
[Unit]
Description=Sintrop RPC node
After=network-online.target
Wants=network-online.target

[Service]
User=sintrop
ExecStart=/usr/local/bin/geth --sintrop --datadir /var/lib/sintrop/node --syncmode full --gcmode archive --cache 512 --port 25225 --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3 --http.corsdomain '*'
Restart=always
RestartSec=5
KillSignal=SIGINT
TimeoutStopSec=300

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl daemon-reload
sudo systemctl enable --now sintrop
\`\`\`

### 4. Espere a sincronização

O nó baixa e confere todos os blocos, o que leva algum tempo. Para acompanhar (Ctrl + C sai sem parar o nó):

\`\`\`
sudo journalctl -u sintrop -f
\`\`\`

Para ver o bloco em que o seu nó está. Ele está pronto quando alcançar o bloco atual da rede.

\`\`\`
sudo geth attach --exec eth.blockNumber /var/lib/sintrop/node/geth.ipc
\`\`\`

### 5. Abra o RPC com HTTPS

O nginx recebe os pedidos da internet, limita o excesso por IP e repassa ao nó. O certbot emite o certificado HTTPS e o renova sozinho.

\`\`\`
sudo tee /etc/nginx/sites-available/sintrop-rpc > /dev/null <<'EOF'
limit_req_zone $binary_remote_addr zone=sintrop_rpc:10m rate=20r/s;

server {
  listen 80;
  server_name rpc.example.com;
  client_max_body_size 1m;

  location / {
    limit_req zone=sintrop_rpc burst=40 nodelay;
    proxy_pass http://127.0.0.1:8545;
    proxy_set_header Host localhost;
  }
}
EOF

sudo ln -sf /etc/nginx/sites-available/sintrop-rpc /etc/nginx/sites-enabled/sintrop-rpc
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d rpc.example.com
\`\`\`

### 6. Teste de outro computador

A resposta deve trazer "result":"0x3d171", que é o número 250225, o identificador da rede Sintrop.

\`\`\`
curl -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"eth_chainId","params":[]}' https://rpc.example.com
\`\`\`

### 7. Use o seu RPC

Adicione \`https://rpc.example.com\` nas Configurações do Sintrop Core, na sua carteira ou no código do seu aplicativo.

### Cuidados

- Nunca abra a porta 8545 para a internet. O acesso é sempre pelo nginx.
- Não ative as APIs admin, debug, miner ou personal.
- A cópia da rede cresce com o tempo. Acompanhe o espaço livre com df -h.

Para atualizar quando sair uma versão nova do go-sintrop:

\`\`\`
VERSION=$(curl -s https://api.github.com/repos/Sintrop/go-sintrop/releases/latest | sed -n 's/.*"tag_name": "\\(.*\\)".*/\\1/p')
FILE=go-sintrop-linux-$VERSION.zip
curl -LO https://github.com/Sintrop/go-sintrop/releases/download/$VERSION/$FILE
curl -LO https://github.com/Sintrop/go-sintrop/releases/download/$VERSION/$FILE.sha256
sha256sum -c $FILE.sha256
unzip -o $FILE
sudo install -m 755 geth /usr/local/bin/geth
sudo systemctl restart sintrop
\`\`\``,
};
