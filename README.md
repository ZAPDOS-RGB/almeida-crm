# Almeida · Samara & Samira (CRM e vendas)

CRM de representante comercial de gráfica: clientes (empresas), agenda de atendimentos, orçamentos com arquivo anexado na pasta do cliente, vendas com comissão por parcela e relatórios mensal/anual.

- Site estático (PWA): `index.html`, `app.js`, `config.js`, `sw.js`, `manifest.webmanifest`, ícones e `manual.html` (manual de uso).
- **Modo de teste:** com `config.js` vazio, os dados ficam só no aparelho (localStorage + IndexedDB).
- **Modo nuvem:** preencha `config.js` com a URL e a chave *publishable* de um projeto Supabase e rode `setup.sql` no SQL Editor. A primeira conta vira administradora e libera as outras em Ajustes › Equipe.

## Regras de comissão
- Padrão de 10% (Ajustes), editável em cada venda.
- À vista: comissão inteira no mês da venda.
- Parcelado (cartão, boleto, cheque): comissão de cada parcela, começando no mês seguinte. O campo "1ª comissão em" muda o mês de início.

## Avisos
- Dentro do sistema (Início: hoje, próximos 7 dias, atrasados).
- Notificação do navegador antes de cada atendimento e quando a outra usuária agenda algo (com o app aberto ou em segundo plano).
- Botão "Adicionar à Google Agenda" em cada atendimento, para aviso garantido com o app fechado.
