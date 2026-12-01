const express = require('express');
const router = express.Router();

let proximoIdCurso = 1;

const cursos = [];

router.get("/", (req, res)=>{
    res.json(cursos);
})

router.get("/:id", (req, res)=>{
    const id = Number(req.params.id);
    res.json(cursos.find(curso => curso.id == id));
})

router.post("/", (req, res)=>{
    try{
        const { nome, duracao } = req.body;
        const curso = {
            id: proximoIdCurso,
            nome,
            duracao
        };

        proximoIdCurso++;

        cursos.push(curso);
        console.log(curso);
        res.status(201).json(curso);
    }
    catch (error) {
        res.status(400).json({ mensagem: 'Erro ao cadastrar curso', error: error.message });
    }
    
})

router.put("/:id", (req, res)=>{
    const id = Number(req.params.id);

    try{
        const curso = cursos.find(curso => curso.id == id);
        if(!curso){
            return res.status(404).json({ mensagem: 'Curso não encontrado' });
        }

        const cursoAtualizado = {
            id,
            nome: req.body.nome ?? curso.nome,
            duracao: req.body.duracao ?? curso.duracao
        }

        cursos[cursos.findIndex(curso => curso.id == id)] = cursoAtualizado;

        res.send({ mensagem: 'Curso Atualizado com Sucesso' });
    }
    catch (error) {
        res.status(400).json({ mensagem: 'Erro ao atualizar curso', error: error.message });
    }
});

router.delete("/:id", (req, res)=>{
    try{
        const id = Number(req.params.id);
        const indice = cursos.findIndex(curso => curso.id === id);
        
        const curso = cursos.find(curso => curso.id == id);
        if(curso === -1){
            return res.status(404).json({ mensagem: 'Curso não encontrado' });
        }

        cursos.splice(indice, 1);
        res.send({ mensagem: 'Curso Deletado com Sucesso' });
    }
    catch (error) {
        res.status(400).json({ mensagem: 'Erro ao deletar curso', error: error.message });
    }
});

module.exports = router;