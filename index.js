import express from 'express'
const app = express()
const tarefas = [] 
let contador = 1

app.use(express.json())

app.get('/rota', (req, res) => {
    res.json({"mensagem": `API em Node.js funcionando!`})
})
app.get('/ola/:nome', (req, res) => {
    res.json({"mensagem": `Olá, ${req.params.nome}!`})
})
app.get('/tarefas', (req, res) => {
    return res.json(tarefas)
})
app.post('/tarefas', (req, res) => {
    const nova_tarefa = {id: contador++, titulo: req.body.titulo, concluida: false}
    tarefas.push(nova_tarefa)
    res.json(nova_tarefa)
})
app.put('/tarefas/:id', (req, res) => {
    const tarefa = tarefas.find(t => t.id === Number(req.params.id))
    if (!tarefa) return res.json({ erro: 'Tarefa não encontrada' })
    tarefa.titulo = req.body.titulo || tarefa.titulo
    tarefa.concluida = req.body.concluida ?? tarefa.concluida
    res.json(tarefa)
})
app.delete('/tarefas/:id', (req, res) => {
    const indice = tarefas.findIndex(t => t.id === Number(req.params.id))
    tarefas.splice(indice, 1)
    res.json({ mensagem: 'Tarefa deletada'})
})

app.listen(3000, () => console.log('Servidor rodando na porta 3000'))