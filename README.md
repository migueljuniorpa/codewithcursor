# Painel de Envio de E-mails

Protótipo de um painel para envio de e-mails com segmentação por cliente e subclientes, incluindo dashboard com indicadores financeiros e ambientais.

## Stack

- React 19 + Vite 8
- Tailwind CSS v4
- React Router v7
- Recharts (gráficos)
- Lucide React (ícones)

## Como Executar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`

## Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Dashboard com indicadores do cliente |
| `/envio-email` | Painel de envio de e-mails |
| `/historico-consumo` | Histórico de consumo com filtros |
| `/clientes` | Listagem de clientes |

## Funcionalidades do Painel de E-mail

- Seleção de cliente com busca
- Multi-seleção de subclientes com auto-seleção
- Campos de assunto, corpo e anexos
- Validação e feedback visual de envio
