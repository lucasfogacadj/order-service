module.exports = {
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Verifica o status do serviço",
        responses: {
          200: {
            description: "Serviço está funcionando",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: {
                      type: "string",
                      example: "ok",
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/orders": {
      post: {
        tags: ["Orders"],
        summary: "Cria um novo pedido",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["customerId", "items"],
                properties: {
                  customerId: {
                    type: "string",
                    example: "cust-123",
                  },
                  items: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        sku: {
                          type: "string",
                          example: "sku-1",
                        },
                        quantity: {
                          type: "integer",
                          example: 2,
                        },
                        price: {
                          type: "number",
                          example: 19.9,
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        responses: {
          201: {
            description: "Pedido criado com sucesso",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Order",
                },
              },
            },
          },
          400: {
            description: "Dados inválidos",
          },
        },
      },
    },
    "/orders/{id}": {
      get: {
        tags: ["Orders"],
        summary: "Busca um pedido pelo ID",
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              type: "string",
            },
            description: "ID do pedido",
          },
        ],
        responses: {
          200: {
            description: "Pedido encontrado",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Order",
                },
              },
            },
          },
          404: {
            description: "Pedido não encontrado",
          },
        },
      },
    },
    "/orders/{id}/status": {
      patch: {
        tags: ["Orders"],
        summary: "Atualiza o status de um pedido",
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              type: "string",
            },
            description: "ID do pedido",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["status"],
                properties: {
                  status: {
                    type: "string",
                    enum: ["created", "processing", "shipped", "delivered"],
                    example: "processing",
                  },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "Status atualizado com sucesso",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Order",
                },
              },
            },
          },
          400: {
            description: "Status inválido",
          },
          404: {
            description: "Pedido não encontrado",
          },
        },
      },
    },
  },
  components: {
    schemas: {
      Order: {
        type: "object",
        properties: {
          id: {
            type: "string",
            example: "507f1f77bcf86cd799439011",
          },
          customerId: {
            type: "string",
            example: "cust-123",
          },
          items: {
            type: "array",
            items: {
              type: "object",
              properties: {
                sku: {
                  type: "string",
                  example: "sku-1",
                },
                quantity: {
                  type: "integer",
                  example: 2,
                },
                price: {
                  type: "number",
                  example: 19.9,
                },
              },
            },
          },
          status: {
            type: "string",
            enum: ["created", "processing", "shipped", "delivered"],
            example: "created",
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2025-10-21T10:00:00Z",
          },
        },
      },
    },
  },
};
