// Require the framework and instantiate it

// ESM
import Fastify from 'fastify'

const fastify = Fastify({
    logger: true
})

// CommonJs
// const fastify = require('fastify')({
//   logger: true
// })

// Declare a route
fastify.get('/', function (request, reply) {
    reply.send({ hello: 'world' })
})

// fastify.get("/welcome", (req, res) => {
//     try {
//         res.status(200).json({
//             success: true,
//             message: "Hi there, welcome to your very first learning with fastify"
//         })
//     } catch (error) {
//         console.log(`An error occurred ${error}`)
//         throw Error
//     }
// })

// I have been too used to express mehn, this is the way to do the above in fastify: .code(), and .send()
// Is this true, in fastify, instead of request response as in (req, res), we do: request, reply?
fastify.get("/welcome", (request, reply) => {
    try {
        reply.code(200).send({
            success: true,
            message: "Hi there, welcome to your very first learning with fastify"
        });
    } catch (error) {
        console.log(`An error occurred ${error}`)
        throw Error
    }
});

// or alternatively doing it like this: 
fastify.get("/welcome2", async (request, reply) => {
  return {
    success: true,
    message: "Hi there, welcome to your very first learning with fastify"
  };
});



// Run the server!
fastify.listen({ port: 3000 }, function (err, address) {
    if (err) {
        fastify.log.error(err)
        process.exit(1)
    }
    // Server is now listening on ${address}
})