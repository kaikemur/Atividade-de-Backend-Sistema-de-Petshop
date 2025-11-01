import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient ();

export const findAll = async () => {
    return await prisma.pet.findMany({
      orderBy: { nome: 'asc' }
    });
  };

  //cria a variavel finbyid e já exporto
  export const findByid = async (id) =>{
    //select *from bruxos where id =1,
    return await prisma.pet.findUnique({
        where: {id: Number(id) }
    });
  }
  export const createPet = async (dados) => {
    return await prisma.pet.create({
        data: {
            nome: dados.nome,
            especie: dados.especie,
            idade: dados.idade,
            dono: dados.dono
        }
    });
  }
  export const updatePet = async (id, dados) => {
    return await prisma.pet.update({
        where: { id: Number (id) },
        data: {
          ...(dados.nome && { nome: dados.nome }),
          ...(dados.especie && { especie: dados.especie }),
          ...(dados.idade && { idade: dados.idade }),
          ...(dados.dono && { dono: dados.dono }),
        }
    });
  }
  export const deletePet = async (id) => {
    return await prisma.pet.delete({
        where: { id: Number (id) }
    });
  }