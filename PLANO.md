# Plano do app próprio da VN Barber (com tudo que o Farol tem)

Atualizado em 27/12/2026. Recursos do Farol tirados do site faroldabarbearia.com.br e da página do app dele na Play Store, lidos nesse dia.

## A decisão

**Recomendação: construir uma plataforma própria, com várias barbearias desde o primeiro dia, e a VN como primeira cliente.**

- Tudo que o Farol faz é cadastro, agenda e conta: dá para fazer bem com Next.js, Supabase e Asaas.
- O que o Farol **não** tem é o nosso diferencial: app com a marca da barbearia (no Farol está "em breve"), site no Google, IA no WhatsApp marcando sozinha e Asaas nativo, que a VN já usa.
- Pensando em várias barbearias desde o começo (cada tabela com `barbearia_id`), o mesmo código vira um produto para vender a outras barbearias depois.
- Enquanto a fase 2 não fica pronta, a VN pode usar o Farol (o plano Profissional é o que tem pagamento on-line e aviso de cliente sumido). O site e o app já abrem uma agenda externa com `NEXT_PUBLIC_AGENDA_URL`, então a troca para o nosso sistema é só mudar o destino do botão.

## O que o Farol tem e quando entra no nosso

Tamanho do trabalho: P (pequeno), M (médio), G (grande).

| Recurso do Farol | Nosso app | Fase | Tamanho |
|---|---|---|---|
| Agenda multi-barbeiro (dia, semana, mês, uma coluna por barbeiro) | Igual, com arrastar para remarcar | 1 | G |
| Bloqueio, intervalo, almoço, sem choque de horário | Igual (regra no banco, não só na tela) | 1 | M |
| Link público de agendamento 24/7 | Site e app da VN (telas já prontas), gravando direto no banco | 1 | M |
| App do cliente (agendar, remarcar, histórico, lembretes) | App com a marca da VN (PWA já no ar; lojas depois) | 1 | M |
| Lembrete do horário | WhatsApp oficial: confirmação, lembrete 2 h antes, aviso de atraso | 1 | M |
| Análise e histórico de clientes | Ficha do cliente: visitas, intervalo, quanto já gastou, barbeiro preferido | 1 | P |
| Comanda e PDV (serviço, produto, forma de pagamento) | Agendamento vira comanda sozinho; fecha pelo celular do barbeiro | 2 | M |
| Fechamento de caixa do dia | Igual | 2 | P |
| Pagamento on-line | Asaas: Pix e cartão ao agendar, ou sinal | 2 | M |
| Clube de assinatura (cota por serviço, cobrança recorrente) | Plano Gold no Asaas com cota do mês e bloqueio de inadimplente | 2 | M |
| Comissões automáticas por serviço, produto e barbeiro | Igual, fechamento em 1 clique e extrato de cada barbeiro | 2 | M |
| Conta do cliente (fiado) | Igual | 2 | P |
| Dashboard (faturamento, ticket médio, ocupação) | Igual, mais projeção do mês | 3 | M |
| Financeiro (pagar, receber, plano de contas, DRE) | Igual | 3 | G |
| Estoque com alerta de ruptura | Igual, baixa automática pela comanda | 3 | M |
| Folha de pagamento e holerite | Holerite a partir das comissões | 3 | M |
| Metas e desafios por barbeiro e por loja | Igual, com ranking no celular do barbeiro | 3 | P |
| Relatório de performance e de clientes | Igual | 3 | M |
| Gestão de recompra (quem vai virar ex-cliente) | Lista automática **e** a IA chama no WhatsApp | 4 | M |
| Jornada do cliente | Linha do tempo de cada cliente | 4 | P |
| Emissão de NFS-e | Pela API de notas fiscais do Asaas | 4 | M |
| Emissão de NFC-e (produtos) | Emissor à parte; avaliar se a VN precisa | 4 | M |
| Multi-unidade | Já nasce pronto (várias barbearias e unidades) | 1 | P |
| App com a marca nas lojas (no Farol: "em breve") | PWA hoje; lojas com Capacitor quando valer | 4 | M |

## O que só o nosso tem

- **IA no WhatsApp que marca direto:** lê a agenda, oferece horários, marca, remarca, cancela e cobra o sinal. Passa para o barbeiro quando não entende.
- **Site com SEO e GEO local** ligado à agenda (já no ar).
- **Pedido de avaliação no Google** depois do corte.
- **Asaas nativo:** a VN não troca de conta nem de banco.

## Como fica por dentro

- **App e site:** Next.js no mesmo repositório do site (`vnbarber-site`), com área do cliente em `/app` e área da barbearia em `/painel`.
- **Banco e login:** Supabase (Postgres com regras por barbearia, login por código no WhatsApp para cliente e por e-mail para a equipe, tempo real na agenda).
- **Pagamentos e notas:** Asaas (cobranças, assinaturas, webhook que confirma o horário quando o pagamento cai, NFS-e).
- **WhatsApp:** API oficial da Meta. IA com Claude, com ferramentas para ler e gravar na agenda.
- **Tarefas agendadas:** lembretes, recompra e fechamento do dia (cron da Vercel ou do Supabase).

Tabelas principais: `barbearias`, `unidades`, `profissionais`, `servicos`, `expedientes`, `bloqueios`, `clientes`, `agendamentos`, `comandas`, `itens_comanda`, `pagamentos`, `planos`, `assinaturas`, `uso_assinatura`, `regras_comissao`, `fechamentos`, `produtos`, `movimentos_estoque`, `contas`, `lancamentos`, `metas`.

## Fases

1. **Agenda própria:** agenda, link e app gravando no banco, lembretes no WhatsApp, ficha do cliente. Aqui a VN já pode largar o App Barber.
2. **Dinheiro:** comanda, caixa, Asaas (Pix, cartão, sinal), Plano Gold recorrente, comissões. Aqui a VN não precisa mais do Farol.
3. **Gestão:** dashboard, financeiro com DRE, estoque, holerite, metas.
4. **Crescimento:** IA marcando direto, recompra automática, avaliações no Google, NFS-e, app nas lojas.

## A decidir com o dono

- Se começa no Farol e migra na fase 2, ou espera a fase 1 e já começa no nosso.
- Valor do Plano Gold, sinal no Pix e política de falta.
- Quantos agendamentos por semana (para a conta de tempo economizado).
