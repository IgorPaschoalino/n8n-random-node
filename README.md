# n8n - Custom Node Random (Desafio)

Este repositório contém:
- Docker Compose com n8n (1.85.4) + PostgreSQL
- Um custom node programmatic-style chamado Random, que usa o endpoint de Random.org para gerar números aleatórios.

## Requisitos locais
- Docker & Docker Compose
- Node.js (para build local do pacote): Node 22 LTS (conforme requisitado)
- npm

## Passos para testar localmente

* Dentro do diretório, abra o terminal e execute estes 5 passos.

1. Clone o repositório:

2. Baixe as dependencias:
 - npm install 

3. Execute a build:
 - npm run build

4. Será gerado uma pasta dist, passe tudo dentro dela para a pasta custom no mesmo diretório.

5. Suba o docker compose:
 - docker-compose up -d