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