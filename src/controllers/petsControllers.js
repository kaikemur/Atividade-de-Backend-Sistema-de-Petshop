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