# Testedafonte — arquivos de deploy corrigidos

Substitua estes arquivos no repositório, mantendo exatamente os mesmos caminhos:

```text
.cpanel.yml
.gitignore
.github/workflows/deploy-homolog.yml
```

O `LEIA-ME.md` é apenas instrução e não precisa ser enviado ao GitHub.

## O que foi corrigido

1. `.cpanel.yml`
   - O destino voltou para `/home/screativ/testedafonte/`, com barra no final.
   - O código é copiado do clone para a pasta da aplicação.
   - `tmp/restart.txt` é criado dentro da pasta da aplicação.
   - Também é criado `tmp/restart.txt` dentro do clone, cobrindo o caso de a raiz do Node.js App estar em `/home/screativ/repositories/testedafonte`.
   - `.env`, `node_modules/`, `.htaccess` e `tmp/` do destino são preservados.

2. `.github/workflows/deploy-homolog.yml`
   - Corrige a chamada de deploy para `VersionControlDeployment/create`.
   - A versão anterior chamava `VersionControl/deployment_create`, que não é o endpoint correto; por isso o repositório atualizava, mas o deploy/restart não era solicitado corretamente.
   - Mantém push somente na branch `homologacao`.
   - Valida os quatro Secrets e os caminhos esperados.

3. `.gitignore`
   - Mantém as regras atuais e adiciona `tmp/`, para o `restart.txt` não deixar o clone com alterações não commitadas.

## Secrets necessários no GitHub

Em **Settings > Secrets and variables > Actions**, confira:

```text
CPANEL_HOST      = somente o hostname do servidor HeavyHost, sem https://, sem :2083 e sem caminho
CPANEL_USER      = screativ
CPANEL_TOKEN     = token criado em cPanel > Manage API Tokens
CPANEL_REPO_ROOT = /home/screativ/repositories/testedafonte
```

Não coloque o token no código nem no chat.

## Depois de substituir os arquivos

1. Faça commit e push na branch `homologacao`.
2. Abra **Actions > Deploy homologação (cPanel)** e confira se a execução ficou verde.
3. No cPanel, confira **Git Version Control > Manage > Last Deployment Information**.
4. Se for o primeiro deploy para `/home/screativ/testedafonte/`, abra **Setup Node.js App** e execute **Run NPM Install**, porque `node_modules/` não vai pelo Git nem pelo rsync.
5. Faça uma alteração visível pequena, push na `homologacao`, aguarde o Actions e o deploy do cPanel, e confira a página.

## Atenção à raiz da aplicação

Este pacote segue o destino documentado no README: `/home/screativ/testedafonte/`.
Confira no **Setup Node.js App** se a raiz da aplicação é essa pasta ou `/home/screativ/repositories/testedafonte`. O restart foi preparado para os dois caminhos, mas a cópia principal vai para `/home/screativ/testedafonte/`.
