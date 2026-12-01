const express = require('express');
const router = express.Router();

let proximoIdProfessor = 1;

const professores = [];

router.get("/", (req, res)=>{
    res.json(professores);
})

router.get("/:id", (req, res) =>{
    const id = Number(req.params.id);
    res.json(professores.find(professor => professor.id == id));
})

router.post("/", (req, res)=>{
    try{
        const { nome, area } = req.body;
        const professor = {
            id: proximoIdProfessor,
            nome,
            area
        };

        proximoIdProfessor++;

        professores.push(professor);
        console.log(professor);
        res.status(201).json(professor);
    }
    catch (error) {
        res.status(400).json({ mensagem: 'Erro ao cadastrar professor', error: error.message });
    }
})

router.put("/:id", (req, res)=>{
    const id = Number(req.params.id);

    try{
        const professor = professores.find(professor => professor.id == id);
        if(!professor){
            return res.status(404).json({ mensagem: 'Professor não encontrado' });
        }

        const professorAtualizado = {
            id,
            nome: req.body.nome ?? professor.nome,
            area: req.body.area ?? professor.area
        }

        professores[professores.findIndex(professor => professor.id == id)] = professorAtualizado;

        res.send({ mensagem: 'Professor Atualizado com Sucesso' });
    }
    catch (error) {
        res.status(400).json({ mensagem: 'Erro ao atualizar professor', error: error.message });
    }
});

router.delete("/:id", (req, res)=>{
    try{
        const id = Number(req.params.id);
        const indice = professores.findIndex(professor => professor.id === id);
        if(indice === -1){
            return res.status(404).json({ mensagem: 'Professor não encontrado' });
        }

        professores.splice(indice, 1);
        res.send({ mensagem: 'Professor Deletado com Sucesso' });
    }
    catch (error) {
        res.status(400).json({ mensagem: 'Erro ao deletar professor', error: error.message });
    }
});


module.exports = router;