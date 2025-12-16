import { addReceitas, deleteReceita, listReceitas, listReceitasById, updateReceita } from "../controller.js/receita-controller"

export async function receitasRoutes(fastify, opt) {
    fastify.get('/', listReceitas)
    fastify.get('/:id', listReceitasById)
    fastify.post('/', addReceitas)
    fastify.put('/:id', updateReceita)
    fastify.delete('/:id', deleteReceita)
}