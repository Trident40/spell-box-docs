---
source: 949093c7b4
---

# sb-login

<div class="api-meta"><span class="tag client">Cliente</span></div>

O portão do castelo. Uma página de entrada em tela cheia que fica por cima do jogo até o jogador entrar na conta Spell-Box dele, e depois passa a vez para a seleção de personagem. Ela é totalmente opaca de propósito: nada de mundo, HUD, nomes sobre a cabeça ou chat de voz até você entrar.

<figure>
  <img src="/img/login-welcome.jpg" alt="A tela de boas-vindas do Spell-Box" loading="lazy">
  <figcaption>A primeira coisa que um jogador novo vê.</figcaption>
</figure>

## O que os jogadores veem

- **Primeira visita:** "O Livro de Admissão". Escolha um nome de conta e uma senha, depois um PIN (digitado duas vezes).
- **Voltando no mesmo PC:** o nome dele e um teclado de PIN. Mouse ou teclas numéricas, os dois funcionam.
- **Num PC novo:** entre com nome e senha. Esse PC fica lembrado.
- **Esqueceu o PIN:** a senha, depois um PIN novo.
- **A staff redefiniu a conta, ou você acabou de ligar o login:** ele mantém a conta e os personagens e só escolhe uma senha e um PIN.
- **Idioma:** um seletor de idioma (o globinho) troca a tela inteira (e o resto do Spell-Box) para outro idioma. A escolha fica salva na conta. Veja [Idiomas](/core/languages).

Respostas erradas fazem o cartão tremer e dizem quantas tentativas faltam antes de a conta ser bloqueada. O número de sessão e o id do Spell-Box ficam no canto de baixo, e tem um link *Sair do servidor*.

<figure>
  <img src="/img/login-register.jpg" alt="O Livro de Admissão" loading="lazy">
  <figcaption>O Livro de Admissão.</figcaption>
</figure>

## Config

Este módulo não tem config. As regras (tamanho do PIN, bloqueios, se jogadores novos podem se cadastrar) ficam no [`core.json` do `sb-core`, em `accounts`](/reference/config#accounts), e o botão para desligar tudo também.

Com `accounts.login` desligado, os jogadores veem o portão por um instante enquanto entram e depois vão direto para dentro.

Como as contas funcionam, e como ficam seguras, está na [página de contas](/core/accounts).

## Construindo em cima

O `sb-login` é só a página. Toda a verificação acontece no `sb-core`, então você pode trocar este resource por um com o seu visual sem mexer em nada que importe para a segurança.

O `sb-core` manda um push `login` para o cliente:

```ts
{
  screen: 'welcome' | 'pin' | 'setup' | 'done',
  username, spellboxId, sessionId,
  pin: { min, max }, passwordMin, allowRegistration,
}
```

Sua página responde mandando `spellbox:auth` para o servidor:

```ts
{ id, action: 'register' | 'signin' | 'pin' | 'forgot' | 'setup', username?, password?, pin? }
```

E o `sb-core` responde em `spellbox:authr`:

```ts
{ id, ok, error?, field? }
```

O `error` já vem escrito para o jogador, e o `field` diz de qual caixa se trata.

::: tip Veja uma tela sem iniciar o jogo
Abra `dist/ui/index.html?screen=pin` num navegador normal. As telas são `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` e `opening`.
:::

Se você escrever a sua, faça da view dela um `'gate'` com [`createManagedView`](/build/client-and-ui), para ela perder a entrada no momento em que um personagem carregar.
