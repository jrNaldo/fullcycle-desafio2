# Nginx + Node.js + MySQL

Projeto desenvolvido para praticar a integração entre diferentes serviços utilizando **Docker e Docker Compose**.

A aplicação utiliza uma arquitetura composta por três serviços: Nginx, Node.js e MySQL.

## Tecnologias utilizadas

- **Node.js:** desenvolvimento do servidor e da aplicação.
- **Express:** criação do servidor HTTP.
- **MySQL 5.7:** banco de dados relacional.
- **Nginx:** servidor web e proxy reverso.
- **Docker:** conteinerização dos serviços.
- **Docker Compose:** gerenciamento dos containers.

## Arquitetura

A aplicação é dividida em três serviços:

- **Nginx:** recebe as requisições externas e as encaminha para a aplicação Node.js.
- **Node.js:** processa as requisições e realiza a comunicação com o banco de dados.
- **MySQL:** armazena os dados da aplicação.

## Estrutura do projeto

```text
nginx_node/
│
├── docker-compose.yaml
│
├── nginx/
│   └── nginx.conf
│
├── node/
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
└── mysql/
    └── (dados persistidos localmente)
```

## Como executar

### Pré-requisitos

- Docker instalado.
- Docker Compose disponível.

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Acessar o projeto

```bash
cd nginx_node
```

### 3. Iniciar os serviços

```bash
docker compose up -d
```

### 4. Verificar os containers

```bash
docker compose ps
```

### 5. Visualizar os logs

```bash
docker compose logs -f
```

## Portas utilizadas

| Serviço | Porta |
|---|---|
| Nginx | 8000 |
| Node.js | 3000 (interna) |
| MySQL | 3306 (interna) |

## Objetivos de aprendizagem

Este projeto foi desenvolvido com o objetivo de praticar:

- Criação e gerenciamento de containers.
- Comunicação entre containers utilizando Docker Networks.
- Persistência de dados com Bind Mounts.
- Configuração de volumes.
- Orquestração de serviços com Docker Compose.
- Integração entre Node.js e MySQL.
- Utilização do Nginx como proxy reverso.

---

**Projeto desenvolvido para fins de estudo e aprendizado de Docker.**