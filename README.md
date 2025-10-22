# Order Service

Serviço de gerenciamento de pedidos para e-commerce implementado em Node.js seguindo princípios de arquitetura hexagonal. A solução expõe endpoints REST para criação e gerenciamento de pedidos, persiste os dados em MongoDB e publica eventos de integração em RabbitMQ.

## Sumário
- [Arquitetura](#arquitetura)
- [Stack Tecnológica](#stack-tecnológica)
- [Configuração e Execução](#configuração-e-execução)
- [Testes](#testes)
- [Endpoints](#endpoints)
- [Decisões Técnicas](#decisões-técnicas)

## Arquitetura
O serviço segue os princípios de arquitetura hexagonal com separação clara entre domínio, aplicação e infraestrutura. A camada de domínio define a entidade Order, a aplicação implementa os casos de uso e os adapters cuidam da comunicação com recursos externos.

![Diagrama de Arquitetura](docs/architecture.png)

### Resumo do fluxo
1. Clientes fazem chamadas REST que passam pelo API Gateway e Load Balancer até as instâncias do serviço
2. O adaptador web Express delega para os casos de uso na camada de aplicação
3. Os casos de uso orquestram o domínio e interagem com as portas de persistência e mensageria
4. RabbitMQ distribui eventos para outros serviços como notificações e pagamentos

## Stack Tecnológica
- Node.js 18 + Express
- MongoDB (Mongoose)
- RabbitMQ (amqplib)
- Pino para logs estruturados
- Swagger/OpenAPI para documentação da API
- Jest + Supertest para testes automatizados
- Docker e Docker Compose para orquestração local

## Configuração e Execução
### Pré-requisitos
- Docker 20+
- Docker Compose 1.29+

### Passos
```bash
docker compose up --build
```
O comando inicia MongoDB, RabbitMQ e o serviço de pedidos na porta 3000.

Acesse a documentação interativa da API em: http://localhost:3000/api-docs

Variáveis de ambiente relevantes podem ser ajustadas no `docker-compose.yml`:
- `PORT` (padrão `3000`)
- `MONGO_URL` (padrão `mongodb://mongo:27017/orders`)
- `RABBITMQ_URL` (padrão `amqp://rabbitmq:5672`)

## Testes
Executar a suíte de testes com cobertura:
```bash
npm install
npm run test:coverage
```
A cobertura mínima está configurada em 60% para branches, functions, lines e statements.

## Endpoints
| Método | Endpoint | Descrição |
| --- | --- | --- |
| `GET` | `/health` | Healthcheck do serviço |
| `POST` | `/orders` | Cria um pedido |
| `GET` | `/orders/:id` | Consulta um pedido pelo ID |
| `PATCH` | `/orders/:id/status` | Atualiza o status de um pedido |

A documentação completa da API está disponível via Swagger em `/api-docs`.

### Testando a API

**Postman Collection**: Importe o arquivo `postman_collection.json` no Postman para testar todos os endpoints.

**Exemplos via cURL**:
```bash
curl -X POST http://localhost:3000/orders \
  -H 'Content-Type: application/json' \
  -d '{
        "customerId": "cust-123",
        "items": [
          {"sku": "sku-1", "quantity": 1, "price": 19.9}
        ]
      }'
```

```bash
curl -X PATCH http://localhost:3000/orders/<orderId>/status \
  -H 'Content-Type: application/json' \
  -d '{"status": "shipped"}'
```

## Decisões Técnicas
- **Arquitetura hexagonal**: separação entre domínio, aplicação e adapters para facilitar testes e manutenção
- **Validações no domínio**: regras de status e items centralizadas na entidade Order
- **Mensageria assíncrona**: eventos publicados nas filas order.created e order.status.updated
- **Injeção de dependências**: buildApp permite substituir implementações nos testes
- **Logs estruturados**: uso de Pino para facilitar análise e troubleshooting
