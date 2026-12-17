---
source: 45305927e7
---

# O banco de dados

O Spell-Box salva em MySQL ou MariaDB. Você aponta para um banco de dados vazio e ele faz o resto.

## MySQL para servidores, SQLite para fuçar

| Driver | Use para |
| --- | --- |
| `mysql` | Servidores no ar. MySQL 8+ ou MariaDB 10.6+. O padrão. |
| `sqlite` | Dar uma olhada no seu próprio PC e desenvolver resources. Um arquivo só, sem servidor de banco de dados. |

O MySQL roda com um pool de conexões. O padrão de 20 conexões dá conta tranquilo de algumas centenas de jogadores; aumente `database.mysql.connectionLimit` se você estiver bem acima disso.

A configuração inicial está no [guia de instalação](/guide/installation#_2-make-a-database), e as opções estão na [referência de config](/reference/config#database).

## Quando as coisas são salvas

- **A cada minuto**, todo personagem em jogo que mudou é salvo num lote só.
- **Quando um personagem sai de jogo** (desconecta ou usa `/logout`), ele é salvo na hora.
- **Quando o servidor para**, todo mundo é salvo.
- **O dinheiro é registrado no momento em que se move**, separado do salvamento do personagem.

É o lote que deixa tudo rápido: 300 personagens salvam em bem menos de um décimo de segundo num MariaDB padrão.

Você pode forçar um salvamento pelo console com `spellbox save`, e pelo código com `await player.save()`.

## Migrações

Você nunca roda SQL na mão para instalar ou atualizar o Spell-Box. O núcleo e cada módulo trazem as próprias migrações, que são passinhos numerados que rodam exatamente uma vez cada.

As migrações de cada dono são acompanhadas separadamente no banco de dados, então o `sb-school` pode adicionar uma tabela sem o `sb-core` saber ou se importar, e o seu resource também.

## As tabelas

Para os curiosos, e para quem escreve relatórios em cima do banco de dados:

| Tabela | Dono | Guarda |
| --- | --- | --- |
| `sb_users` | sb-core | Contas Spell-Box: id, nome da conta, hashes da senha e do PIN, bloqueios. |
| `sb_user_devices` | sb-core | Quais PCs estão vinculados a qual conta. |
| `sb_characters` | sb-core | Todo personagem: nomes, fase, ficha escolar, emprego, dinheiro, itens, metadata, aparência. |
| `sb_money_log` | sb-core | Toda moeda que já se moveu, com um motivo. |
| `sb_account_roles` | sb-core | Qual conta tem qual cargo da staff. |
| `sb_character_spawns` | sb-characters | Onde cada personagem estava por último no mundo aberto, para [acordar](/modules/sb-characters#waking-up). |
| `sb_house_points` | sb-school | Os pontos das casas deste período. |
| `sb_house_cup` | sb-school | Resultados anteriores da Taça das Casas. |
| `sb_migrations_*` | todos | Quais migrações já rodaram, por dono. |

::: warning Leia, não escreva
Consulte essas tabelas à vontade para dashboards e relatórios. Mas mude personagens pela API, não com `UPDATE`. Um personagem em jogo vive na memória, e o próximo salvamento vai sobrescrever o que você escreveu.
:::

## Usando o banco de dados no seu resource

Seu resource recebe o mesmo banco de dados, pelo `sb.database`. O `db` é um query builder do [Kysely](https://kysely.dev), então as consultas são tipadas e funcionam igual no MySQL e no SQLite.

Crie suas tabelas com uma migração:

```ts
await sb.database.migrate('honeydukes', {
  '0001_stock': {
    async up(db) {
      await db.schema.createTable('honeydukes_stock')
        .addColumn('item', 'varchar(48)', (c) => c.primaryKey())
        .addColumn('count', 'integer', (c) => c.notNull())
        .execute();
    },
  },
});
```

E depois é só consultar:

```ts
const rows = await sb.database.db
  .selectFrom('honeydukes_stock')
  .selectAll()
  .where('count', '>', 0)
  .execute();
```

Tem um guia completo com as regras práticas em [Suas próprias tabelas](/build/database).

### Por que o `db` pertence ao seu resource

Lembra que o ArcaneMP copia valores entre resources, e os métodos de classe não sobrevivem à viagem? Uma instância do Kysely é só método, então a do próprio núcleo chegaria no seu resource como uma casca vazia.

Por isso o SDK cria uma instância do Kysely *dentro do seu resource* quando você chama `waitForSpellBox()`, e essa instância manda o SQL dela para o `sb-core` rodar no pool compartilhado. Você ganha um query builder normal, um pool de conexões só para o servidor inteiro, e não precisa mais pensar em nada disso.
