import express from "express";

const app = express()
const PORT = 3000
app.use(express.json())

let expenses = []
let nextId = 1

app.get('/expenses', (req,res)=>{
    res.json(expenses)
})
app.get('/expenses/:id', (req,res)=>{
    const {id} = req.params
    const expense = expenses.find(e=> e.id === Number(id))
    if(!expense) return res.status(404).json({error:`expense not found`})

    return res.status(200).json(expense)
})
app.delete('/expenses/:id', (req,res)=>{
    const {id} = req.params
    const index = expenses.findIndex(e=> e.id === Number(id))
    if(index ===-1){
        return res.status(404).json({error:'expense not found'})
    }
    expenses.splice(index, 1)
    return res.status(204).end()
})
app.put('/expenses/:id', (req,res)=>{
    const {id} = req.params
    const index = expenses.findIndex(e=> e.id === Number(id))
    if(index=== -1){
        return res.status(404).json({error:'expense not found'})
    }
    const updated = {...expenses[index], ...req.body, id: Number(id)}
    expenses[index] = updated
    return res.json(updated) 
})
app.post('/expenses', (req,res)=>{
    const {description, amount, category} = req.body

    if(!description || typeof amount !== 'number' || amount<=0) {
        return res.status(400).json({error:'Description and amount (bigger than 0) are required'})
    }
    const newExpense = {id: nextId++, description, amount, category: category ?? 'general'} 
    expenses.push(newExpense)
    res.status(201).json(newExpense)
})

app.listen(PORT, ()=>{
    console.log(`App running on http://localhost:${PORT}`)
})
