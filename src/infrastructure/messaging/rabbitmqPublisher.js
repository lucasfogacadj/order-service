const amqplib = require("amqplib");
const config = require("../../config/env");

class RabbitMqPublisher {
  constructor({ url = config.rabbitmq.url, logger }) {
    this.url = url;
    this.logger = logger;
    this.connection = null;
    this.channel = null;
  }

  async connect() {
    if (this.channel) {
      return this.channel;
    }

    this.connection = await amqplib.connect(this.url);
    this.connection.on("close", () => {
      this.logger?.warn("RabbitMQ connection closed");
      this.channel = null;
      this.connection = null;
    });
    this.connection.on("error", (error) => {
      this.logger?.error({ err: error }, "RabbitMQ connection error");
    });
    this.channel = await this.connection.createChannel();
    this.logger?.info({ url: this.url }, "RabbitMQ channel established");
    return this.channel;
  }

  async publish(queue, message) {
    const channel = await this.connect();
    await channel.assertQueue(queue, { durable: true });
    const buffer = Buffer.from(JSON.stringify(message));
    channel.sendToQueue(queue, buffer, { persistent: true });
    this.logger?.info({ queue, message }, "Message published");
  }

  async close() {
    if (this.channel) {
      await this.channel.close();
      this.channel = null;
    }
    if (this.connection) {
      await this.connection.close();
      this.connection = null;
    }
    this.logger?.info("RabbitMQ connection closed");
  }
}

module.exports = RabbitMqPublisher;
