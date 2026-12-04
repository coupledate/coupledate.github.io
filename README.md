# Couple♥Date

Calendário fofo para casais: agenda com horários por dia e um mural de post-its (lembretes, compras, ideias). Funciona no PC e no celular, tem modo diurno (bege + vermelho pastel) e noturno (preto + vermelho).

## Como usar
- Toque num dia → o destaque do dia "morfa" para o cabeçalho e mostra a linha do tempo de 24h.
- Toque num horário vazio para criar um compromisso; toque num compromisso para editar.
- Aba **Mural**: post-its; no tipo *Compras* cada linha vira um item com checkbox.
- Celular: "Adicionar à tela inicial" para abrir como app.

## Sincronização entre os dois
Os dados ficam em `data.json` num repositório **privado** separado (ex.: `CoupleDate-dados`).
Em ⚙️, informe `dono/repo` e um token fine-grained com acesso só a esse repositório (*Contents: Read and write*).
Sem token, os dados ficam só no aparelho.
