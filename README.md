# testedafonte

Aplicação Node.js com Express, preparada para testes e publicação em hospedagem cPanel/Passenger.

## Arquivos principais

- `app.js`: ponto de entrada indicado no Setup Node.js App.
- `server.js`: servidor Express e rotas.
- `package.json`: dependências e comandos de inicialização.
- `.cpanel.yml`: tarefas executadas pelo recurso Git Version Control → Deploy do cPanel.
- `.github/workflows/deploy-homolog.yml`: atualiza o repositório conectado ao cPanel e solicita o deploy da branch de homologação.

## Aplicação Node.js no cPanel

1. Crie a aplicação no **Setup Node.js App**, usando Node.js 20 ou superior.
2. Configure o arquivo de inicialização como `app.js`.
3. Instale as dependências com o recurso indicado pelo cPanel (por exemplo, **Run NPM Install**).
4. Configure no painel as variáveis de ambiente necessárias.
5. Reinicie a aplicação pelo próprio Setup Node.js App após a configuração inicial.

O servidor usa `process.env.PORT` quando a hospedagem fornece uma porta. Para execução local, o fallback é **3200**. Em hospedagem gerenciada, não force a porta 3200 se o painel fornecer outra.

## Rotas

- `/`: retorna o nome da aplicação, o autor, o status e uma mensagem.
- `/health`: retorna o estado básico, o tempo de atividade e o horário da verificação.

## Deploy de homologação pelo GitHub Actions

O workflow `.github/workflows/deploy-homolog.yml` é acionado por push na branch **`homologacao`** ou manualmente pelo GitHub Actions. Ele:

1. verifica se os quatro Secrets necessários existem;
2. chama a API do cPanel para atualizar o repositório indicado pela variável `CPANEL_REPO_ROOT` para a branch `homologacao`;
3. solicita ao cPanel a execução do deploy definido em `.cpanel.yml`.

O workflow não usa SSH nem PM2. Um workflow concluído com sucesso confirma que o cPanel aceitou as solicitações; como o deploy do cPanel é executado em segundo plano, confira também o resultado em **Git Version Control → Manage → Last Deployment Information** e os logs indicados pelo cPanel.

### Secrets necessários

Cadastre em **Settings → Secrets and variables → Actions**:

- `CPANEL_HOST`: hostname do servidor cPanel, sem protocolo e sem caminho.
- `CPANEL_USER`: usuário da conta cPanel.
- `CPANEL_TOKEN`: token de API criado no cPanel.
- `CPANEL_REPO_ROOT`: caminho absoluto, na conta cPanel, da raiz do repositório Git conectado.

Nunca coloque tokens, senhas ou arquivos `.env` no código ou em commits.

### Atenção ao caminho de publicação

O arquivo `.cpanel.yml` atualmente define o destino como `/home/screativ/testedafonte/`. Esse caminho precisa corresponder ao diretório real da aplicação na sua conta HeavyHost. Confirme o usuário e o caminho no cPanel antes de executar o deploy. Se o caminho estiver incorreto, o workflow poderá atualizar o clone, mas os arquivos poderão ser copiados para o local errado.

O `.cpanel.yml` também exclui `.env`, `node_modules`, `.htaccess`, `.git` e a própria pasta `.github` da cópia de publicação. Não remova o `.htaccess` gerenciado pelo cPanel.

## Fluxo de branches

- **`homologacao`**: branch de desenvolvimento, correções e testes. Os pushes nela podem iniciar o deploy de homologação.
- **`main`**: branch de produção. Não faça commits diretamente nela.
- A promoção deve ocorrer somente por Pull Request de `homologacao` para `main`, depois da revisão e autorização explícita.

A proteção da `main` precisa ser configurada nas regras do repositório para exigir Pull Request e bloquear atualizações diretas. A configuração dessa proteção não é feita por este workflow e ainda precisa ser conferida nas configurações do GitHub.

## Observação

Este repositório contém uma estrutura inicial de exemplo. Antes de considerar a aplicação pronta para produção, valide as funcionalidades reais, as variáveis de ambiente e o caminho de publicação na hospedagem.
