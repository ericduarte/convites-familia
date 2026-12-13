# Convite Digital — Hugo 3 anos

Convite mobile-first em HTML, CSS e JavaScript puros, pronto para GitHub Pages.

## Executar

Abra `index.html` diretamente ou use `python3 -m http.server 8000` e acesse `http://localhost:8000`.

## Configurar

Edite apenas `js/config.js`: data/hora ISO com fuso `-03:00`, textos de data e hora, endereço, mapa, música e endpoint RSVP. Enquanto `rsvpEndpoint` estiver vazio, o formulário mostra claramente o modo de desenvolvimento e não simula sucesso.

Para o Google Sheets, crie uma planilha nova, cole `apps-script.gs` em Extensões → Apps Script, implante como app da web e informe a URL terminada em `/exec` em `js/config.js`.

## Assets pendentes

O ZIP recebido contém apenas os componentes 025–032. Máquinas, cenários, logotipo oficial e decorações mencionados no briefing não estavam no pacote; a versão atual usa uma cena CSS temporária sem alterar ou imitar os assets aprovados.
