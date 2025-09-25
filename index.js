const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
app.use(express.json())

let books = [
  { id: 1, title: "The Hobbit", author: "J.R.R. Tolkien" },
  { id: 2, title: "1984", author: "George Orwell" },
  { id: 3, title: "Clean Code", author: "Robert C. Martin" }
]
let nextId = 4

app.get('/', (req, res) => {
  res.json({ message: "Books API running" })
})

app.get('/books', (req, res) => {
  res.json(books)
})

app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id)
  const book = books.find(b => b.id === id)
  if (!book) return res.status(404).json({ error: "Book not found" })
  res.json(book)
})

app.post('/books', (req, res) => {
  const { title, author } = req.body
  if (!title || !author) return res.status(400).json({ error: "title and author required" })
  const newBook = { id: nextId++, title, author }
  books.push(newBook)
  res.status(201).json(newBook)
})

app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id)
  const { title, author } = req.body
  const idx = books.findIndex(b => b.id === id)
  if (idx === -1) return res.status(404).json({ error: "Book not found" })
  if (!title && !author) return res.status(400).json({ error: "Provide title or author to update" })
  if (title) books[idx].title = title
  if (author) books[idx].author = author
  res.json(books[idx])
})

app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id)
  const idx = books.findIndex(b => b.id === id)
  if (idx === -1) return res.status(404).json({ error: "Book not found" })
  const removed = books.splice(idx, 1)[0]
  res.json(removed)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})