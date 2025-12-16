import { createReceita, deletereceitaservice, getAllreceitas, updatereceitaservice } from "../services/receitas-services"

export async function listReceitas(req, res) {
    const Receitas = await getAllreceitas()

    return res.send(Receitas)
}

export async function listReceitasById(req, res) {
    const [Receita] = await getAllreceitas(req.params.id)

    return res.code(200).send(Receita)
}

export async function updateReceita(req, res) {
    const updatedReceita = await updatereceitaservice(req.params.id, req.body)

    return res.code(200).send(updatedReceita)
}

export async function deleteReceita(req, res) {
    const removedReceita = await deletereceitaservice(req.params.id)

    if (removedReceita.affectedRows !== 1) {
        return res.code(404).send("Receita not deleted!")
    }

    return res.code(200).send("Receita deleted!")
}

export async function addReceitas(req, res) {
    const { ingredientes, preparo, ingredientesCobertura } = req.body

    const newReceita = await createReceita(ingredientes, preparo, ingredientesCobertura)

    return res.code(201).send(newVehicle)
}