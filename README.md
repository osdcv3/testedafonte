# testedafonte

Aplicação inicial em Node.js com Express, preparada para hospedagem compartilhada da HeavyHost usando cPanel e Setup Node.js App.

## Arquivos principais

- `app.js`: arquivo de inicialização indicado no cPanel.
- `server.js`: servidor Express e rotas.
- `package.json`: dependências e comando de inicialização.
- `.env.example`: exemplo de variáveis de ambiente.

## Publicação na HeavyHost (cPanel)

1. No cPanel, abra **Setup Node.js App** (ou **Aplicações Node.js**).
2. Crie uma aplicação e selecione uma versão Node.js compatível com o projeto (Node.js 20 ou superior).
3. Defina o modo como **Production**.
4. Escolha o domínio/subdomínio e informe um diretório de aplicação, por exemplo `testedafonte`.
5. Defina o arquivo de inicialização como `app.js`.
6. Salve/crie a aplicação.
7. Use **Git Version Control** no cPanel para clonar o repositório `https://github.com/osdcv3/testedafonte.git` para o diretório configurado, ou clone via SSH se preferir e se o recurso estiver disponível.
8. No terminal da aplicação, execute o comando de instalação de dependências indicado pelo próprio cPanel. Normalmente, use `npm install` ou o botão **Run NPM Install**.
9. No painel Setup Node.js App, execute **Restart** para reiniciar a aplicação.

O cPanel pode gerar ou configurar arquivos próprios para integrar a aplicação ao Passenger. Não apague o `.htaccess` criado pelo painel.

## Configuração

O servidor usa a variável de ambiente `PORT` quando fornecida pelo ambiente e, como fallback local, a porta 3000. Configure outras variáveis no painel da aplicação, não diretamente no código.

## Rotas iniciais

- `/`: informa que a aplicação está online.
- `/health`: retorna o estado básico e o tempo de atividade.

## Atualizações pelo Git

Depois de conectar/clonar o repositório, use **Git Version Control → Pull or Deploy** no cPanel para buscar novos commits da branch `main`. Depois, execute a instalação de dependências caso o `package.json` tenha mudado e reinicie a aplicação no Setup Node.js App.

O GitHub Actions deste repositório valida a sintaxe a cada push; ele não tenta abrir SSH nem executar PM2 na hospedagem compartilhada.

## Segurança

- Não envie `.env`, senhas, tokens ou chaves privadas para o GitHub.
- Configure variáveis sensíveis na área de ambiente do Setup Node.js App.
- Faça backup antes de substituir arquivos de uma aplicação já existente.

## Observação

Este repositório é uma estrutura inicial funcional de exemplo. As funcionalidades específicas do seu sistema ainda precisam ser implementadas.
