import { v4 } from "uuid";
import { db } from "../database/connection.js";

export async function getAllreceitas() {
    const [receitas] = await db.query("SELECT * FROM receitas");
    return receitas;
}

export async function getreceitaById(id) {
    const [receita] = await db.query("SELECT * FROM receitas WHERE id = ?", [id]);
    return receita;
}

export async function updatereceitaservice(id, body) {
    const { id, ingredientes, preparo, ingredientesCobertura } = body
    const [receita] = await db.query("UPDATE receitas SET ingredientes = ?, preparo = ?, ingredientes da cobertura = ?,WHERE id = ?", [ingredientes, preparo, ingredientesCobertura, id]);

    return receita;
}

export async function deletereceitaservice(id) {
    const [receita] = await db.query("DELETE FROM receitas WHERE id = ?", [id]);

    return receita;
}

export async function createReceita(ingredientes, preparo, ingredientesCobertura) {
    const [result] = await db.query("INSERT INTO receitas (id, ingredientes,preparo, ingredientesCobertura ) VALUES (?, ?, ?, ?, ?)", [v4(), ingredientes, preparo, ingredientesCobertura]);

    return { type, brand, model, year };
}