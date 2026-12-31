# Happy API

API que ajuda pessoas a encontrar e visitar orfanatos.

## Funcionalidades

- Cadastro de orfanatos com localização, instruções de visita e várias fotos
- Listagem e consulta por id
- Validação com Yup e tratamento central de erros

## Tecnologias

Node.js · TypeScript · Express · TypeORM · SQLite · Multer · Yup

## Como executar

```bash
git clone https://github.com/phprograming/happy-api.git
cd happy-api
npm install
npm run typeorm migration:run
npm run dev      # http://localhost:3333
```

Para abrir pelo celular, defina `APP_URL` com o IP da máquina.

## Rotas

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/orphanages` | Lista orfanatos |
| `GET` | `/orphanages/:id` | Detalha um orfanato |
| `POST` | `/orphanages` | Cadastra (multipart, campo `images`) |

Clientes: [web](https://github.com/phprograming/happy-web) e [mobile](https://github.com/phprograming/happy-app).

## Sobre

Projeto de estudo feito a partir da Next Level Week 3 da Rocketseat.

Desenvolvido por **Paulo Henrique Barbosa Santos** · [LinkedIn](https://www.linkedin.com/in/paulo-henrique-barbosa/) · [GitHub](https://github.com/phprograming)
