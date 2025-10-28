const ampqlib=  require('amqplib');

const RABBIT_URL= process.env.RABBIT_URL;

let channel, connection;

async function connectRabbitMQ() {  
    try {
        connection = await ampqlib.connect(RABBIT_URL);
        channel = await connection.createChannel();
        console.log('Connected to RabbitMQ');
    }

    catch (error) {
        console.error('RabbitMQ connection error:', error);
    }
}


async function SubscribeToQueue(queueName, callback) {
    if (!channel) await connectRabbitMQ();
    await channel.assertQueue(queueName);
    channel.consume(queueName, async (msg) => {
        const content = msg.content.toString();
        await callback(content);
        channel.ack(msg);
    });
}   

async function PublishToQueue(queueName, message) {
    if(!channel) {
        await connectRabbitMQ();    
    }
    await channel.assertQueue(queueName, { durable: true });
    channel.sendToQueue(queueName, Buffer.from(message));
}

module.exports = {
    connectRabbitMQ,
    SubscribeToQueue,
    PublishToQueue
} 
