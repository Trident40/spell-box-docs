---
source: a242a9b1f7
---

# Atualizando

Atualizar o Spell-Box é quase sempre "troque os arquivos prontos e reinicie".

## A versão curta

As versões novas saem no [GitHub Releases](https://github.com/Trident40/spell-box/releases) e são anunciadas no [Discord do Spell-Box](https://discord.gg/tkCjNeGZY6).

1. Pare o servidor.
2. Faça um backup do banco de dados. (Você já deveria fazer isso de qualquer jeito. `mysqldump spellbox > backup.sql` leva segundos.)
3. Em cada pasta `sb-*`, substitua a pasta `dist/` e o arquivo `package.json` pelos que estão na pasta `resources` da nova versão. Sempre troque os dois em todas as pastas, porque `package.json` também indica ao servidor os scripts e as páginas do recurso.
4. **Mantenha suas pastas `config/`.** Não copie por cima.
5. Inicie o servidor.

## Versões

O Spell-Box tem um único número de versão, e todo resource `sb-*` de uma versão leva esse número no `package.json`. Quando o `sb-core` inicia, a primeira coisa que ele imprime é essa versão:

```
[sb-core] Spell-Box 0.2.28 starting on ArcaneMP 1.18.2
```

Se alguma pasta `sb-*` ao lado do `sb-core` tiver outra versão, ele avisa logo em seguida:

```
[sb-core] these resources aren't Spell-Box 0.2.28: sb-school (0.2.27). Update every sb-* folder from the same release (dist/ and package.json) so they match.
```

É um aviso, não um erro, e o servidor segue em frente. Quase sempre significa que uma pasta ficou para trás na atualização. Copie o `dist/` e o `package.json` desse resource da versão e reinicie.

## O que acontece com a minha config?

Nada. O Spell-Box nunca sobrescreve um arquivo de config depois que ele existe, então suas configurações sobrevivem a toda atualização.

Configurações novas recebem o padrão automaticamente, mesmo que ainda não estejam no seu arquivo. Se quiser mudar alguma, adicione à mão no seu arquivo. A [referência de config](/reference/config) sempre lista todos os campos.

## O que acontece com o meu banco de dados?

O `sb-core` e os módulos rodam suas próprias migrações ao iniciar. Cada migração roda exatamente uma vez e fica registrada no banco, então uma versão nova só aplica o que falta e segue. Não tem reset e não tem nada para rodar à mão.

## Reinicie o servidor, não só o resource

Depois de atualizar, reinicie o servidor inteiro e peça para os jogadores entrarem de novo. Reiniciar resources soltos com gente conectada pode deixar o cliente deles rodando os scripts antigos.

## Quando um módulo ganha uma página

Às vezes um módulo que só rodava no servidor ganha um script de cliente e uma página própria. Na versão 0.2.35 é o caso de sb-gringotts e sb-jobs. Não há etapa extra. Os novos arquivos já estão em `dist/` e aparecem no novo `package.json`. Se você copiar só `dist/` e mantiver o antigo `package.json`, o servidor nunca vai carregar a página e `/gringotts` ou `/job` não vão mostrar nada na tela, nem um aviso.

Essas páginas precisam de `sb-ui`, então deixe esse recurso rodando.

## Resources novos numa versão

Se uma versão trouxer uma pasta `sb-*` nova, copie a pasta inteira. Ela escreve sua própria `config/` na primeira vez que roda, igual numa instalação nova.
