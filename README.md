# VN Barber · app de agendamento

App próprio da VN Barber. O plano completo, com tudo que o Farol da Barbearia tem, está em [PLANO.md](PLANO.md).

Resumo: substituir o App Barber: o cliente marca sem senha, paga antes pelo Pix ou cartão, e o dono acompanha agenda, faturamento e clientes. Este repositório ainda tem só o plano e o vídeo de apresentação (`video/`); o código vem depois da conversa com o dono.

## Telas

Cliente (celular, PWA instalável):
1. Início: próximo horário, repetir o último, Plano Gold e cartão fidelidade.
2. Agendar: serviço, barbeiro, dia e hora, dados (nome e WhatsApp, sem senha).
3. Pagamento: Pix agora, cartão agora ou pagar na barbearia.
4. Confirmado: resumo e aviso de lembrete no WhatsApp.
5. Meu plano: uso do mês e próxima cobrança do Gold.

Dono (computador e celular):
1. Hoje: faturamento, agendamentos, assinantes, faltas e agenda por barbeiro.
2. Clientes: quanto cada um já deixou, de quantos em quantos dias vem, barbeiro preferido, quem sumiu.
3. Plano Gold: assinantes, cobranças e inadimplência (Asaas).
4. IA no WhatsApp: conversas, agendamentos feitos sozinha e tempo poupado.

## Como as peças se ligam

- **Banco e login:** Supabase (agenda, clientes, serviços, barbeiros, pagamentos).
- **Pagamentos:** Asaas. Pix e cartão avulsos para pagamento antecipado; assinatura recorrente para o Plano Gold; webhook do Asaas confirma o horário quando o pagamento cai.
- **WhatsApp:** API oficial do WhatsApp (Meta). Confirmação, lembrete 2 h antes, recibo e reativação de quem sumiu.
- **IA:** fluxo no n8n que lê a agenda, oferece 3 horários, marca, remarca e cancela, e passa para um barbeiro quando não entende.
- **Site:** o botão Agendar do `vnbarber-site` passa a gravar direto aqui.

## A decidir com o dono

- Valor do Plano Gold e se haverá desconto ou sinal no Pix.
- Se o app substitui o App Barber de uma vez ou roda junto no começo.
- Política de falta e cancelamento.
