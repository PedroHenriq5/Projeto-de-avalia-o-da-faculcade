const express = require('express');
const app = express();
const cors = require('cors');

app.use(express.json());
app.use(cors());

const port = 3001;

const cursosRouter = require('./Routes/cursos');
const alunosRouter = require('./Routes/alunos');
const professoresRouter = require('./Routes/professores');

app.use('/cursos', cursosRouter);
app.use('/alunos', alunosRouter);
app.use('/professores', professoresRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


app.get('/', (req, res) => {
    res.send('Welcome to the API!');
})

