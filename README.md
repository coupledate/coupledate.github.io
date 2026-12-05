# Couple♥Date

Calendário fofo para casais: agenda com horários por dia e um mural de post-its (lembretes, compras, ideias). Funciona no PC e no celular, tem modo diurno (bege + vermelho pastel) e noturno (preto + vermelho).

## Como usar
- Toque num dia → o destaque do dia "morfa" para o cabeçalho e mostra a linha do tempo de 24h.
- Toque num horário vazio para criar um compromisso; toque num compromisso para editar.
- Aba **Mural**: post-its; no tipo *Compras* cada linha vira um item com checkbox.
- Celular: "Adicionar à tela inicial" para abrir como app.

## Código do casal (sincronização)
Os dados ficam em `data.json` no repositório **privado** `coupledate/CoupleDate-dados`.
Uma única vez, em ⚙️, uma pessoa cola um token fine-grained (acesso a `coupledate.github.io` e `coupledate/CoupleDate-dados`, *Contents: Read and write*) e escolhe um código.
O token é salvo em `vault.json` criptografado com o código (PBKDF2 600k + AES-GCM). Nos outros aparelhos basta digitar o código; ele fica lembrado no aparelho.
