const express = require('express');
const router = express.Router();

//Rotas de alunos
let proximoIdAluno = 1;

const alunos = [];

router.get('/', (req, res) => {
    res.json(alunos);
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);

    const aluno = alunos.find(aluno => aluno.id === id);
    if (!aluno) {
        return res.status(404).json({ mensagem: 'Aluno não encontrado' });
    }
    
    res.json(aluno);
});

router.post('/', (req, res) => {
    try{
        const { nome, curso } = req.body;
    const aluno = {
        id: proximoIdAluno,
        nome,
        curso
    };

    proximoIdAluno++;

    alunos.push(aluno);
    console.log(aluno);
    res.status(201).json(aluno);
    } catch (error) {
        res.status(400).json({ mensagem: 'Erro ao cadastrar aluno', error: error.message });
    }
});

router.put('/:id', (req, res)=>{
    const id = Number(req.params.id);

    try{
        const aluno  = alunos.find(aluno => aluno.id == id);
        if(!aluno){
            return res.status(404).json({ mensagem: 'Aluno não encontrado' });
        }

        const alunoAtualizado = {
            id,
            nome: req.body.nome ?? aluno.nome,
            curso: req.body.curso ?? aluno.curso
        }

        alunos[alunos.findIndex(aluno => aluno.id == id)] = alunoAtualizado;    
        
        res.send({ mensagem: 'Aluno Atualizado com Sucesso' });
    }
    catch (error) {
        res.status(400).json({ mensagem: 'Erro ao atualizar aluno', error: error.message });
    }   

})

router.delete('/:id', (req, res)=>{
    try{
        const id = Number(req.params.id);

        const indice = alunos.findIndex(aluno => aluno.id === id);

        if (indice === -1) {
            return res.status(404).json({ mensagem: 'Aluno não encontrado' });
        }

        alunos.splice(indice, 1);
        res.send({ mensagem: 'Aluno Deletado com Sucesso' });
    }
    catch (error) {
        res.status(400).json({ mensagem: 'Erro ao deletar aluno', error: error.message });
    }
})


module.exports = router;