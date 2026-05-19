# 🚀 Sistema de Gerenciamento IoT

Uma plataforma completa e integrada para monitoramento e controle de dispositivos IoT em tempo real. Desenvolvida com tecnologias modernas, oferece uma interface intuitiva para gerenciar usuários, equipamentos e sensores conectados.

---

## 📋 Visão Geral

Este projeto implementa uma solução full-stack que conecta uma interface web responsiva com um backend robusto e um sistema de automação em tempo real. O Node-RED atua como orquestrador de eventos, garantindo sincronização entre todos os componentes do sistema.

**Componentes principais:**

- 🎨 **Frontend**: Interface moderna e responsiva
- ⚙️ **Backend**: API RESTful escalável
- 🔄 **Automação**: Fluxos de eventos em tempo real

---

## 🏗️ Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────────┐
│                    CAMADA APRESENTAÇÃO                  │
│          Next.js 16 + React 19 + Tailwind CSS           │
│               🌐 http://localhost:3000                  │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP REST API
┌────────────────────────▼────────────────────────────────┐
│                   CAMADA DE NEGÓCIO                     │
│                  Express 5 + Node.js                    │
│               🔧 http://localhost:8080                  │
│                                                         │
│  Recursos:                                              │
│  • Gerenciamento de Usuários                            │
│  • Controle de Equipamentos                             │
│  • Monitoramento de Sensores                            │
│  • Sincronização de Eventos                             │
└──────────┬──────────────────────────┬───────────────────┘
           │ Notificações             │ Dados de Sensores
┌──────────▼──────────────────────────▼───────────────────┐
│                  CAMADA DE AUTOMAÇÃO                    │
│                      Node-RED                           │
│               🔴 http://localhost:1880                  │
│                                                         │
│  Processa eventos de CRUD e distribui dados de IoT      │
└─────────────────────────────────────────────────────────┘
```

### 📁 Estrutura do Projeto

```
atividade-ifaci/
├── api/                          # Backend Express.js
│   ├── server.js                 # Servidor principal
│   └── package.json              # Dependências
├── frontend/                     # Frontend Next.js
│   ├── app/
│   │   ├── components/           # Componentes React
│   │   │   ├── Header.tsx
│   │   │   ├── CriarUsuario.tsx
│   │   │   ├── ListarUsuario.tsx
│   │   │   ├── CriarEquipamentos.tsx
│   │   │   ├── ListarEquipamentos.tsx
│   │   │   └── ListarSensores.tsx
│   │   ├── equipamentos/         # Página de equipamentos
│   │   ├── page.tsx              # Página inicial
│   │   ├── layout.tsx            # Layout principal
│   │   └── globals.css           # Estilos globais
│   └── package.json
├── node-red/                     # Fluxos de automação
│   └── file.json
├── opcua-server/                 # Servidor OPC UA
│   └── server.py
└── postman/                      # Coleção de testes
    └── Painel_IoT.postman_collection.json
```

---

## ⚙️ Requisitos do Sistema

- **Node.js** v18 ou superior
- **npm** ou **yarn** para gerenciamento de pacotes
- **Node-RED** para automação de eventos

### 📦 Instalando Node-RED

#### Método 1: npm (Desenvolvimento)

```bash
npm install -g --unsafe-perm node-red
node-red
```

#### Método 2: Docker (Produção)

Sem persistência:

```bash
docker run -it -p 1880:1880 --name nodered nodered/node-red
```

Com persistência de dados:

```bash
docker run -it -p 1880:1880 -v node_red_data:/data --name nodered nodered/node-red
```

Gerenciar container:

```bash
docker stop nodered    # Parar
docker start nodered   # Reiniciar
```

---

## 🚀 Guia de Inicialização

### Passo 1: Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/atividade-ifaci.git
cd atividade-ifaci
```

### Passo 2: Iniciar o Backend

```bash
cd api
npm install
npm start
```

✅ API disponível em `http://localhost:8080`

### Passo 3: Iniciar o Frontend

```bash
cd frontend
npm install
npm run dev
```

✅ Interface disponível em `http://localhost:3000`

### Passo 4: Configurar Node-RED

```bash
node-red
```

Acesse `http://localhost:1880` e:

1. Clique no menu (☰) → **Import**
2. Selecione `node-red/file.json`
3. Clique **Import** e depois **Deploy**

✅ Automação ativa em `http://localhost:1880`

---

## ✨ Funcionalidades

| Módulo | Recursos |
| --- | --- |
| 👥 **Usuários** | Criar, visualizar, editar e remover usuários |
| 🖥️ **Equipamentos** | Gerenciar equipamentos com notificações em tempo real |
| 📊 **Sensores IoT** | Monitorar dados de sensores com atualização a cada 5 segundos |
| 🔄 **Automação** | Fluxos de eventos automáticos via Node-RED |

---

## 🛠️ Stack Tecnológico

| Camada | Tecnologias |
| --- | --- |
| **Frontend** | Next.js 16, React 19, TypeScript, Tailwind CSS |
| **Backend** | Node.js, Express 5, JavaScript |
| **Automação** | Node-RED |
| **Protocolo IoT** | OPC UA (opcional) |

---

## 📡 Referência de Endpoints

**Base URL:** `http://localhost:8080`

### Gerenciamento de Usuários

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `GET` | `/usuarios` | Listar todos os usuários |
| `POST` | `/novoUsuario` | Criar novo usuário |
| `PUT` | `/usuarios/:id` | Atualizar usuário |
| `DELETE` | `/usuarios/:id` | Remover usuário |

**Exemplo — POST `/novoUsuario`:**

```json
{
  "nome_completo": "Maria Silva",
  "email": "maria@example.com",
  "senha": "senha_segura_123"
}
```

### Gerenciamento de Equipamentos

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `GET` | `/equipamentos` | Listar equipamentos |
| `POST` | `/equipamentos` | Criar equipamento |
| `PUT` | `/equipamentos/:id` | Atualizar equipamento |
| `DELETE` | `/equipamentos/:id` | Remover equipamento |

**Exemplo — POST/PUT `/equipamentos`:**

```json
{
  "nome": "Sensor de Temperatura"
}
```

### Monitoramento de Sensores

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `GET` | `/iot` | Listar todos os sensores |
| `GET` | `/sensor/:id` | Obter dados de um sensor |
| `POST` | `/newData` | Registrar novo sensor |
| `PUT` | `/sensor/:id` | Atualizar sensor (upsert) |

**Exemplo — POST `/newData` / PUT `/sensor/:id`:**

```json
{
  "temperatura": 24.5,
  "pressao": 1013.25,
  "umidade": 58.0,
  "sensor_presenca": true,
  "trava_seguranca": false
}
```

---

## � Recursos Adicionais

- 📬 **Postman Collection**: `postman/Painel_IoT.postman_collection.json` — Importe para testar todos os endpoints
- 📖 **Documentação Node-RED**: Consulte `node-red/file.json` para entender os fluxos

---

## 📝 Licença

Este projeto é fornecido como material educacional para fins acadêmicos.
