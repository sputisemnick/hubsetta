# Setta Hub

Versão corrigida para rodar localmente com a IA via backend.

## Como usar

1. Abra a pasta no VS Code.
2. Rode `npm install`.
3. Copie `.env.example` para `.env`.
4. Preencha `ANTHROPIC_API_KEY` no `.env`.
5. Rode `npm start`.
6. Abra `http://localhost:3000`.

## Importante

- A chave da API fica apenas no servidor.
- O front-end não chama mais a Anthropic diretamente.
- Para publicar online com IA funcionando, hospede o backend além do front-end.
