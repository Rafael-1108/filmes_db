// Import o prisma Client
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;
//Crio a variavel findAll e já exporto
export const findAll = async () => {
    //SELECT * FROM filmes findMany
    return await prisma.filme.findMany({
        orderBy: { id: 'asc' }
    })
}

// Crio a variável findById e já exporto
export const findById = async (id) => {
    //SELECT * FROM filmes WHERE id = x; 
    return await prisma.filme.findUnique({
        where: { id: Number(id) }
    });
}

// CREATE
export const create = async (data) => {
    return await prisma.filme.create({
        data: {
            titulo: data.titulo,
            diretor: data.titulo,
            subgenero: data.subgenero,
            anoLancamento: data.anoLancamento,
            classificacao: data.classificacao,
            duracao: data.duracao,
            franquia: data.franquia,
            sequencia: data.frequencia,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt
        }
    })
}

// DELETE 
export const deleteFilme = async (id) => {
    return await prisma.filme.delete({
        where: { id: Number(id) }
    })
}

// UPDATE
export const update = async (id, data) => {
  return await prisma.filmesTerror.update({
    where: { id: Number(id) },
    data: {
      ...(data.titulo && { titulo: data.titulo }),
      ...(data.diretor && { diretor: data.diretor }),
      ...(data.subgenero && { subgenero: data.subgenero }),
      ...(data.anoLancamento && { anoLancamento: Number(data.anoLancamento) }),
      ...(data.classificacao && { classificacao: data.classificacao }),
      ...(data.duracao && { duracao: Number(data.duracao) }),
      ...(data.franquia !== undefined && { franquia: data.franquia }),
      ...(data.sequencia !== undefined && { sequencia: Number(data.sequencia) }),
    },
  });
};
