const swaggerJsdoc = require("swagger-jsdoc");
const swaggerDocs = require("../infrastructure/web/docs/swagger");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Order Service API",
      version: "1.0.0",
      description: "API de gerenciamento de pedidos com arquitetura hexagonal",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development server",
      },
    ],
    tags: [
      {
        name: "Health",
        description: "Endpoints de monitoramento",
      },
      {
        name: "Orders",
        description: "Gerenciamento de pedidos",
      },
    ],
    ...swaggerDocs,
  },
  apis: [],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
