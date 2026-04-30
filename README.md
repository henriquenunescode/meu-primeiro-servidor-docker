# meu-primeiro-servidor-docker

Servidor HTTP simples feito com Node.js e Express, rodando em container Docker.

## Pré-requisitos

- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/)

## Como rodar

```bash
git clone git@github.com:henriquenunescode/meu-primeiro-servidor-docker.git
cd meu-primeiro-servidor-docker
docker compose up -d
```

Acesse em: `http://localhost:8081`

## Comandos úteis

```bash
docker compose logs -f        # ver logs
docker compose down           # parar
docker compose up -d --build  # rebuildar após alterações
```
