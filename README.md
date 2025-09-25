Books REST API (Node + Express)

Run:
1. npm install
2. npm start    # or npm run dev if you want nodemon

Endpoints:
GET    /books         -> returns all books
GET    /books/:id     -> return book by id
POST   /books         -> add new book (JSON body: { "title": "...", "author": "..." })
PUT    /books/:id     -> update a book (JSON body: { "title": "...", "author": "..." })
DELETE /books/:id     -> delete a book

Data is stored in memory (no DB). Server port defaults to 3000.