# Gabarito da Atividade — Aula 14: Latência (TTFB) e Escolhas de Arquitetura (Slide 12)

---

## 📊 1. Tabela Comparativa de TTFB (*Time To First Byte*)

*(Valores de referência medidos com `curl.exe -o nul -s -w "%{time_starttransfer}\n" <URL>` ou `node medir-ttfb.js` — podem variar conforme a rede do laboratório)*:

| Alvo Testado | 1ª Chamada | 2ª Chamada | 3ª Chamada | Média | Conclusão |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Função Local** (`http://localhost:3001/api/livro-do-dia`) | `0.007 s` | `0.005 s` | `0.006 s` | **`0.006 s`** | Muito rápido porque roda localmente na mesma máquina, sem rede externa. |
| **API NestJS** (`http://localhost:3000/livros/1`) | `0.005 s` | `0.004 s` | `0.003 s` | **`0.004 s`** | Vence no teste local por já estar ligada na memória sem sair do computador. |
| **Site Externo** (`https://vercel.com`) | `0.210 s` | `0.170 s` | `0.160 s` | **`0.180 s`** | Mais alto porque o pacote precisa viajar pela internet (DNS + HTTPS + rede). |

---

## 🧭 2. Classificação das 4 Tarefas: Tradicional, Serverless ou Edge?

| # | Tarefa | Modelo Escolhido | Motivo |
| :-: | :--- | :---: | :--- |
| **1** | **Webhook de pagamento** | **Serverless** | Só é acionado quando alguém conclui um pagamento; cada transação roda isolada e o custo é por execução (não paga servidor parado). |
| **2** | **Checar estoque na Black Friday** | **Edge** | Operação curtíssima e leve com picos de milhares de usuários simultâneos; rodando na borda, responde rápido perto do cliente e escala instantaneamente. |
| **3** | **Relatório pesado do mês** | **Serverless (Cloud Function) ou Tradicional** | Processamento pesado e demorado que exige bastante tempo/memória no datacenter (estouraria o limite curto do Edge Runtime). |
| **4** | **API da biblioteca com banco de dados** | **Tradicional (NestJS)** | Tráfego constante, múltiplas rotas/middlewares e necessidade de manter conexão persistente aberta com o banco de dados sem *cold start*. |
