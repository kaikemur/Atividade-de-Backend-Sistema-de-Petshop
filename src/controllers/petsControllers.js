
import * as petsModel from './../models/petsModel.js'

export const listarTodos = async (req,res) => {
    try {
        const pets = await petsModel.findAll();

        if(!pets || pets.length === 0) {
            res.status(404).json({
                total:pets.length,
                mensagem:"não há pets na lista"

            })
    }

        res.status(200).json({
            total:pets.length,
            mensagem:'lista de pets',
            pets
        })

    } catch (error){
        res.status(500).json({
            erro:'erro interno de servidor',
            detalhes:error.message,
            status:500
        })
    }
}
export const listarUm = async (req, res) => {
    try{
        const {id} = req.params;
        const pet = await petsModel.findByid(id);

        if(!pet){
            return res.status(404).json({
                erro: ' pet não encontrado!',
                mensagem:'verifique se o id do pet existe',
                id: id,
            })
        }
        res.status(200).json({
            mensagem: 'pet encontrado',
            pet
        })

    } catch (error){
        res.status(500).json({
            erro: 'Erro ao buscar pet por id',
            detalhes: error.message
        })
    }
}
export const criarPet = async (req, res) => {
    try {
        const { nome, especie,idade, dono } = req.body;

        const dado = req.body;

        const camposObrigatorios = ['nome', 'especie', 'idade', 'dono'];

        const faltando = camposObrigatorios.filter(campo => !dado[campo]);

        if (faltando.length > 0) {
            return res.status(400).json({
                erro: `Os seguintes campos são obrigatórios: ${faltando.join(', ')}.`
            });
        }

        const especiesValidas = ['Cachorro', 'Gato', 'Pássaro', 'Réptil', 'Peixe'];
        if (!especiesValidas.includes(especie)) {
            return res.status(400).json({
                erro: `Espécie inválida.`,
                especiesValidas
            })
        }

        const novoPet = await petsModel.createPet(dado);

    res.status(201).json({
        mensagem: 'Novo pet criado com sucesso.',
        pet: novoPet
    })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao criar novo pet.',
            detalhes: error.message
        })
    }
}
export const apagarPet = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const petExiste = await petsModel.findByid(id);

        if (!petExiste) {
            return res.status(404).json({
                erro: 'Pet não encontrado.',
                mensagem: "Verifique se o ID do pet existe.",
                id: id,
            })
        }

        await petsModel.deletePet(id);

        res.status(200).json({
            mensagem: "Pet apagado com sucesso.",
            petRemovido: petExiste
        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao apagar o pet.',
            detalhes: error.message
        })
    }
}
export const atualizarPet = async (req, res) => {
    try {

        const id = parseInt(req.params.id);
        const dados = req.body;

        const petExiste = await petsModel.findByid(id);

        if (!petExiste) {
            return res.status(404).json({
                erro: 'Pet não encontrado.',
                mensagem: "Verifique se o ID do pet existe.",
                id: id,
            })
        }

        if (dados.especie) {
            const especiesValidas = ['Cachorro', 'Gato', 'Pássaro', 'Réptil', 'Peixe'];
            if (!especiesValidas.includes(dados.especie)) {
                return res.status(400).json({
                    erro: `Espécie inválida.`,
                    especiesValidas
            })
        }
    }

        const petAtualizado = await petsModel.updatePet(id, dados);

        res.status(200).json({
            mensagem: 'Pet atualizado com sucesso.',
            pet: petAtualizado
        })


    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao atualizar o pet.',
            detalhes: error.message
        })
        
    }
}