import * as FilmesModels from '../models/filmesModels.js'

export const listarTodos = async (req, res) => {
    try {
        const filmes = await FilmesModels.findAll();

        if (!filmes || filmes.length === 0)  {
            return res.status(404).json ({
                total: filmes.length,
                mensagem: 'Não há filmes na lista.',
                filmes
            })
        }

        res.status(200).json ({
            total: filmes.length,
            messagem: 'Listar filmes.',
            filmes
        })

    } catch (error) {
        res.status(500).json ({
        erro: 'Erro interno de servidor.',
        detalhes: error.message,
        status: 500
        })
    }
}

export const listarUm = async (req,res) => {
    try {
        const id = req.params.id;
        const filme = await FilmesModels.findById(id);

        if (!filme) {
            return res.status(404).json({
                erro: 'Filme não encontrado!',
                message: 'Verifique se o id do filme existe',
                id: id
            })
        }

        res.status(200).json({
            message: 'Filme encontrado',
            filme
        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao buscar filme por id',
            detalhes: error.message
        })
    }
}

// CREATE (POST)
export const criar = async (req, res) => {
  try {
    const {
      titulo,
      diretor,
      subgenero,
      anoLancamento,
      classificacao,
      duracao,
      franquia,
      sequencia,
    } = req.body;

    const dados = req.body;

    // Validação de campos obrigatórios
    const camposObrigatorios = [
      "titulo",
      "diretor",
      "subgenero",
      "anoLancamento",
      "classificacao",
      "duracao",
    ];

    const faltando = camposObrigatorios.filter((campo) => !dados[campo]);

    if (faltando.length > 0) {
      return res.status(400).json({
        erro: `Os seguintes campos são obrigatórios: ${faltando.join(", ")}.`,
      });
    }

    // Criação do novo filme
    const novoFilme = await prisma.filmesTerror.create({
      data: {
        titulo,
        diretor,
        subgenero,
        anoLancamento: Number(anoLancamento),
        classificacao,
        duracao: Number(duracao),
        franquia: franquia ?? false, // padrão false se não vier
        sequencia: sequencia ? Number(sequencia) : null,
      },
    });

    res.status(201).json({
      mensagem: "Filme adicionado com sucesso!",
      filme: novoFilme,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro ao adicionar filme!",
      detalhes: error.message,
    });
  }
};

// DELETE

export const apagar = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    // Verifica se o filme existe
    const filmeExiste = await prisma.filmesTerror.findUnique({
      where: { id: id },
    });

    if (!filmeExiste) {
      return res.status(404).json({
        erro: "Filme não encontrado com esse ID",
        id: id,
      });
    }

    // Remove o filme
    await prisma.filmesTerror.delete({
      where: { id: id },
    });

    res.status(200).json({
      mensagem: "Filme removido com sucesso!",
      filmeRemovido: filmeExiste,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro ao apagar filme!",
      detalhes: error.message,
    });
  }
};

// UPDATE 
export const atualizar = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const dados = req.body;

    // Verifica se o filme existe
    const filmeExiste = await prisma.filmesTerror.findUnique({
      where: { id },
    });

    if (!filmeExiste) {
      return res.status(404).json({
        erro: "Filme não encontrado com esse ID",
        id: id,
      });
    }

    // Atualiza o filme
    const filmeAtualizado = await prisma.filmesTerror.update({
      where: { id },
      data: {
        ...(dados.titulo && { titulo: dados.titulo }),
        ...(dados.diretor && { diretor: dados.diretor }),
        ...(dados.subgenero && { subgenero: dados.subgenero }),
        ...(dados.anoLancamento && { anoLancamento: Number(dados.anoLancamento) }),
        ...(dados.classificacao && { classificacao: dados.classificacao }),
        ...(dados.duracao && { duracao: Number(dados.duracao) }),
        ...(dados.franquia !== undefined && { franquia: dados.franquia }),
        ...(dados.sequencia !== undefined && { sequencia: Number(dados.sequencia) }),
      },
    });

    res.status(200).json({
      mensagem: "Filme atualizado com sucesso!",
      filme: filmeAtualizado,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro ao atualizar filme!",
      detalhes: error.message,
    });
  }
};
