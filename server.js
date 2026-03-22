const express = require('express') // instead of using import, we are using 'require' to import the express libarey
const path = require('path') // a path is to connect pieces from different parts of the computer.
const bodyParser = require('body-parser') // this will create a new parsing for the POSt request.

const indexRouter = require('./routes/index.js') // bring in the contents from the index.
const app = express() // creates the web app server.

app.use(bodyParser.urlencoded({ extended: false })) // this will enable the POST request body.

// this will apply the stylesheets to the web page.
const staticFileLocation = path.join(__dirname, 'public') // this is a common name for the public file.
app.use(express.static(staticFileLocation)) // it will say to express the file location and use this location.

app.set('views', path.join(__dirname, 'views')) // is the current location of where this server is located on a computer. (HTML OR HBS)
app.set('view engine', 'hbs') // using the handlebars to generate views.

app.use('/', indexRouter) // all requests to the app will be passed to the indexRouter.

// start server running.

const server = app.listen(1303, function() {
    console.log('Server running on port') // this will begin the process of running the server after 3000 second timelimit.
})