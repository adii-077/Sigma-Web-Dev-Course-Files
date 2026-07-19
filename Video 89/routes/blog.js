const express = require('express')
const r = express.Router()

// define the home page route
r.get('/', (req, res) => {
  res.send('Blog home page')
})

// define the about route
r.get('/about', (req, res) => {
  res.send('About blog')
})

// define the about route
r.get('/blogpost/:slug', (req, res) => {
  res.send(`fetch the blogpost for ${req.params.slug}`)
})

module.exports = r