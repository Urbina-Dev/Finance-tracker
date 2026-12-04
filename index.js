import express from "express";
import cors from "cors";
import 'dotenv/config'
import mongoose from "mongoose";

const app = express()
const PORT = 3000
app.use(cors())
app.use(express.json())

// Temporary seed data. Remove it when MongoDB is connected.
let expenses = [
  { id: 1, description: 'Tacos', amount: 85, category: 'food' },
  { id: 2, description: 'Metro card', amount: 200, category: 'transport' },
  { id: 3, description: 'Electricity', amount: 540, category: 'home' },
];
let nextId = 4; 

app.get('/expenses', (req,res)=>{
    //res.status(400).json({error:'ERROOOOOR AAAA'})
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
    console.log(req.body)
    if(!description || typeof amount !== 'number' || amount<=0) {
        return res.status(400).json({error:'Description and amount (bigger than 0) are required'})
    }
    const newExpense = {id: nextId++, description, amount, category: category ?? 'general'} 
    expenses.push(newExpense)
    res.status(201).json(newExpense)
})

/* app.listen(PORT, ()=>{
    console.log(`App running on http://localhost:${PORT}`)
})
  */

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log(`MongoDB connected`)
    app.listen(PORT, ()=>{
        console.log(`App running on http://localhost:${PORT}`);
    })
}).catch(err=>{
    console.log(`MongoDB connection failed`, err.message)
    process.exit(1)
})