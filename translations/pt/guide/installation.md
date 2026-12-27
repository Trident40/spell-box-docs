---
source: 6ec718063b
---

# Instalação

Leva uns dez minutos, e a maior parte é criar um banco de dados. Não tem nada para compilar no servidor nem `npm install` para rodar: cada resource já vem pronto, com o driver do MySQL embutido no `sb-core`.

## O que você precisa

- **Um servidor ArcaneMP**, versão 1.18.2 ou mais nova (conferido com a 1.20.0).
- **Node 22.5 ou mais novo** no que roda os scripts do servidor. (Node 22 é o mínimo; 22.5+ se você quiser a opção SQLite, que usa o `node:sqlite` embutido no Node.)
- **MySQL 8+ ou MariaDB 10.6+.**

## 1. Coloque os resources

Baixe o `spell-box-x.y.z.zip` mais recente no [GitHub Releases](https://github.com/Trident40/spell-box/releases) (as builds novas também são anunciadas no [Discord do Spell-Box](https://discord.gg/tkCjNeGZY6)). Abra e copie cada pasta `sb-*` da pasta `resources` dele para a pasta `resources` do seu servidor, para ficar com `resources/sb-core`, `resources/sb-ui` e assim por diante, junto do que você já tem.

```
resources/
  sb-core/          required, everything else needs it
  sb-ui/
  sb-login/
  sb-characters/
  sb-school/
  sb-spells/
  sb-jobs/
  sb-gringotts/
  sb-inventory/
  sb-leveling/
  sb-billboards/
  sb-shops/
  sb-3rdeye/
  sb-auror/
  sb-admin/
```

::: warning Não renomeie as pastas
Os módulos encontram `sb-core` pelo nome e ele inicia antes de todos os outros. Se você mudar o nome, nada vai encontrá-lo. O mesmo vale para `sb-ui`. Os módulos `sb-jobs`, `sb-gringotts` e `sb-shops` iniciam depois dele e não iniciam sem ele.
:::

Você não precisa rodar os quinze. Só o `sb-core` é obrigatório. Em [os módulos](/modules/) você vê o que acontece quando deixa cada um de fora.

O zip também tem uma pasta `sdk` e uma pasta `examples`. Elas servem para criar seus próprios resources (veja [Seu primeiro resource](/build/your-first-resource)); o servidor não precisa delas.

Se você já roda outra coisa que desenha uma tela de personagem ou um HUD, tire primeiro para os dois não brigarem pela tela.

## 2. Crie um banco de dados

Entre no MySQL como root e rode:

```sql
CREATE DATABASE spellbox CHARACTER SET utf8mb4;
CREATE USER 'spellbox'@'localhost' IDENTIFIED BY 'something-long-and-random';
GRANT ALL ON spellbox.* TO 'spellbox'@'localhost';
```

Se o MySQL está em outra máquina, troque `localhost` pelo IP do servidor do jogo (ou `%`) nas duas linhas.

Pronto. Você não cria nenhuma tabela: o `sb-core` cria e mantém tudo atualizado sozinho.

## 3. Inicie uma vez (ele vai reclamar, é assim mesmo)

Inicie o servidor. Na primeira vez que cada resource roda, ele escreve sua própria pasta `config/` cheia de padrões. Aí o `sb-core` vai dizer que não consegue entrar no MySQL, porque a senha na config nova ainda é `change-me`. É esperado. Pare o servidor.

## 4. Preencha os dados do banco

Abra `resources/sb-core/config/core.json` e coloque seus dados no bloco `database.mysql`:

```json
{
  "database": {
    "driver": "mysql",
    "mysql": {
      "host": "127.0.0.1",
      "port": 3306,
      "user": "spellbox",
      "password": "something-long-and-random",
      "database": "spellbox",
      "connectionLimit": 20
    }
  }
}
```

Deixe o resto quieto por enquanto. Tem um tour completo desse arquivo na [referência de config](/reference/config#core-json).

## 5. Agora inicie de verdade

Inicie o servidor de novo. No console você vai ver o `sb-core` se conectar, rodar as migrações dele e os outros resources `sb-*` subirem depois. Teste esses dois no console do servidor para ver se está vivo:

```
spellbox players
spellbox save
```

## 6. Vire o dono

Entre no servidor e crie sua conta na tela de login. Depois digite isto no chat:

```
/id
```

Ele mostra seu número de sessão e seu id do Spell-Box (parece com `SB-7KQ2MX`). Agora, no **console do servidor**:

```
sbadmin role add SB-7KQ2MX owner
```

Se for mais fácil, dá para usar o nome da conta no lugar do id. Ou, se preferir que fique na config, coloque o id no `core.json` e reinicie:

```json
"permissions": { "owners": ["SB-7KQ2MX"] }
```

Digite `/help` no chat e você vê todos os comandos que tem agora. Aperte **F7** para o menu da staff.

### O painel web

O sb-admin também roda um painel da staff que você abre no navegador. Digite `/panel` no jogo para um link de login de uso único. Para acessar de outro PC, abra a porta TCP **40125** na sua máquina (ou mude `web.port` em `sb-admin/config/admin.json`). Mais na [página do sb-admin](/modules/sb-admin#the-web-panel).

Pronto, está instalado. Vá para [A primeira hora no seu servidor](/guide/first-hour) para ver o que configurar em seguida.

## Só quer dar uma olhada? Use SQLite

Se você só quer fuçar na sua própria máquina, dá para pular o MySQL inteiro. Depois da primeira inicialização, coloque isto no `core.json`:

```json
"database": { "driver": "sqlite" }
```

Os dados vão para `resources/sb-core/spellbox.db`. Ótimo para testar coisas e desenvolver resources. Só não coloque jogadores nele, quem aguenta umas centenas de pessoas ao mesmo tempo é o MySQL.
