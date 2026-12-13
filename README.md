# testedafonte

Aplicação inicial em Node.js com Express e deploy automatizado via GitHub Actions por SSH.

## Requisitos

- Node.js 20 ou superior
- npm
- Em produção: servidor Linux com SSH, Git e PM2

## Executar localmente

```bash
npm install
npm start
```

A aplicação inicia na porta 3000 por padrão. Defina `PORT` para alterar.

- `/`: informa o estado básico da aplicação.
- `/health`: endpoint de verificação de saúde.

## Preparar o servidor

No servidor Linux, instale Node.js, Git e PM2. Exemplo:

```bash
npm install --global pm2
```

O usuário SSH usado pelo deploy precisa ter permissão para criar/atualizar o diretório da aplicação e executar npm e pm2.

## Configurar o GitHub Actions

No repositório, acesse **Settings → Secrets and variables → Actions → New repository secret** e cadastre:

| Secret | Conteúdo |
| --- | --- |
| `SERVER_HOST` | IP ou domínio do servidor |
| `SERVER_USER` | Usuário SSH |
| `SERVER_SSH_KEY` | Chave privada SSH desse usuário |
| `SERVER_PORT` | Porta SSH (opcional; padrão 22) |
| `APP_DIR` | Caminho absoluto da aplicação, por exemplo `/var/www/testedafonte` |

Nunca coloque senhas, chaves privadas ou arquivos `.env` no repositório.

## Deploy

Depois de configurar os secrets e preparar o servidor, cada push na branch `main` executa o workflow **Deploy Node.js**. Também é possível iniciá-lo em **Actions → Deploy Node.js → Run workflow**.

O workflow atualiza o checkout remoto, instala dependências de produção e reinicia o processo `testedafonte` com PM2.

## Observações importantes

- Este repositório contém somente uma aplicação inicial de exemplo; não inclui ainda as funcionalidades específicas do seu sistema.
- O workflow pressupõe um servidor Linux com acesso SSH e PM2. Hostinger compartilhada/cPanel pode exigir outro método de publicação.
- O primeiro deploy cria o diretório de destino. Garanta que o usuário SSH tenha permissão para gravar nele.
- Configure domínio, proxy reverso (por exemplo Nginx) e HTTPS no servidor conforme sua hospedagem.
