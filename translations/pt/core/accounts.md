---
source: 8f4b31fad1
---

# Contas e ids do Spell-Box

Existem três ids no Spell-Box e vale a pena entender bem cada um, porque usar o errado é o erro clássico.

| Id | Parece com | Pertence a | Dura |
| --- | --- | --- | --- |
| **Id do Spell-Box** | `SB-7KQ2MX` | A conta do jogador | Para sempre |
| **Número de sessão** | `3` | Um jogador que está online agora | Até ele sair |
| **Id de cidadão** | `AB12CD34` | Um personagem | Para sempre |

Uma conta tem vários personagens. Um jogador conectado tem um número de sessão. Simples assim.

## O id do Spell-Box

Todo jogador tem uma conta Spell-Box com um id permanente tipo `SB-7KQ2MX`. Personagens, cargos e todo o resto ficam pendurados nesse id.

É o que a staff usa para falar de um jogador que não está online, e é o que seus próprios resources devem usar para tudo que pertence à *pessoa* e não a um dos personagens dela:

```ts
const account = sb.accounts.get(source);
account?.spellboxId;   // "SB-7KQ2MX"
account?.username;     // "nimbus2000", when the login screen is on
account?.sessionId;    // 3
account?.signedIn;     // true once they're past the login screen

player.data.accountId; // the same Spell-Box id, straight off a character
```

## Números de sessão

Todo mundo online também ganha um número curto: 1 para o primeiro jogador que entrou, 2 para o próximo e assim por diante. Quando alguém sai, o número fica livre e é reaproveitado.

É esse o número que a staff digita nos comandos, porque ninguém quer digitar `SB-7KQ2MX` no meio de uma cena:

```
/givemoney 3 purse 5g
/points 12 +5 lovely wand work
```

Qualquer jogador vê o seu com `/id`. Comandos que recebem um jogador aceitam tanto o número de sessão quanto um id do Spell-Box, e no seu código o `sb.findPlayer(...)` faz essa busca por você (ele aceita um id de cidadão também):

```ts
const target = sb.findPlayer(args[0]);     // "3", "SB-7KQ2MX" or a citizen id -> their character
if (!target) return say('Nobody in play matches that.');
```

Se você precisa da conexão e não do personagem (alguém ainda na tela de login, por exemplo), o `sb.accounts.resolve(...)` te dá o `source` dele.

::: warning Nunca guarde um número de sessão
Dez minutos depois ele já é de outra pessoa. Guarde o id de cidadão para um personagem, ou o id do Spell-Box para uma conta.
:::

## A tela de login

O ArcaneMP já prova com qual arquivo de chave o jogador entrou, e isso não dá para falsificar pela rede. Mas continua sendo um arquivo no PC dele. Copiou, virou ele. Perdeu, os personagens foram junto.

Por isso, com `accounts.login` ligado (vem ligado por padrão), os jogadores passam por um login em tela cheia antes da seleção de personagem. Essa tela é o módulo [`sb-login`](/modules/sb-login).

- **Primeira visita:** escolha um nome de conta, uma senha e um PIN.
- **Toda visita depois disso:** só o PIN. O servidor já conhece o PC.
- **Um PC novo, ou um arquivo de chave perdido:** entre com nome e senha, e a partir daí esse PC fica lembrado.
- **Esqueceu o PIN:** a senha define um novo.

<figure>
  <img src="/img/login-pin.jpg" alt="A tela de PIN" loading="lazy">
  <figcaption>Voltando num PC que o servidor conhece: só o PIN.</figcaption>
</figure>

### Como fica seguro

- Senhas e PINs são guardados como hashes scrypt com salt, nunca como texto. Ninguém com acesso ao banco de dados consegue ler, nem você.
- Tentativas erradas bloqueiam a conta por `lockMinutes`. Cada bloqueio seguinte dobra, até um dia, até rolar um login certo.
- Um PC chutando um monte de nomes diferentes também é bloqueado.
- Quem insiste é kickado.
- PINs fáceis como `1234` e `0000` são recusados.
- Uma conexão por conta de cada vez.
- Enquanto não entrar, o jogador não vê nada do jogo: nada de mundo, HUD, nomes sobre a cabeça ou voz.

Todos os números (tamanho do PIN, tentativas, tempo de bloqueio) estão no [`core.json`, em `accounts`](/reference/config#accounts).

### Desligando

Coloque `accounts.login` como `false` e os jogadores vão direto para a seleção de personagem. Eles continuam ganhando um id do Spell-Box, ligado à conta do ArcaneMP, então nada mais muda.

Você pode ligar depois sem perder nada. Os jogadores que já existem só escolhem um nome, uma senha e um PIN na próxima vez que entrarem.

## Ferramentas da staff

Pelo console do servidor, ou no jogo como `/sbaccount ...` com a permissão `admin.accounts`:

| Comando | O que faz |
| --- | --- |
| `sbaccount info <who>` | Se está online ou não, bloqueada ou não, e quantos PCs estão vinculados. |
| `sbaccount unlock <who>` | Tira um bloqueio. |
| `sbaccount reset <who>` | Apaga a senha e o PIN. Na próxima vez que ele entrar de um PC já vinculado à conta, escolhe novos. |
| `sbaccount unlink <who>` | Esquece todos os PCs vinculados à conta, para quando outra pessoa pegou o arquivo de chave dele. Na próxima vez ele entra com nome e senha. |

`<who>` pode ser um id do Spell-Box, um nome de conta, um id de conta do ArcaneMP ou um número de sessão.

## No seu próprio código

```ts
// Everyone signed in, with or without a character yet
for (const source of sb.getConnected()) { /* ... */ }

// Find an account from whatever staff typed, online or not
const id = await sb.accounts.find('nimbus2000');   // -> "SB-7KQ2MX" or undefined

// React to people arriving and leaving
sb.on('account:connected', (source, accountId) => { /* signed in, no character yet */ });
sb.on('account:disconnected', (source, accountId) => { /* gone */ });

// Is the login screen on for this server?
sb.accounts.loginEnabled;
```

A lista completa está na [página da API do servidor](/api/server#accounts).
