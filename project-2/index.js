import Fastify from 'fastify'

const fastify = Fastify({ logger: true })

let notes = [{ id: 1, title: 'First note', content: 'Hello Fastify' }]
let nextId = 2

fastify.get('/notes', async (request) => {
  const { search, limit } = request.query
  let result = notes
  if (search) {
    result = result.filter(n =>
      n.title.toLowerCase().includes(search.toLowerCase())
    )
  }
  if (limit) result = result.slice(0, Number(limit))
  return result
})

fastify.get('/notes/:id', async (request, reply) => {
  const note = notes.find(n => n.id === Number(request.params.id))
  if (!note) return reply.code(404).send({ error: 'Note not found' })
  return note
})

fastify.post('/notes', async (request, reply) => {
  const { title, content } = request.body
  const note = { id: nextId++, title, content }
  notes.push(note)
  return reply.code(201).send(note)
})

fastify.listen({ port: 3000 }, (err) => {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
})