// this will begin creating a router to look up a request and run any other code.

const express = require('express')
const messageSorter = require('../services/message_sorting.js')
const router = express.Router() // figures out what code to run in response to request. for example; GET, POST, and based on the URL.

router.get('/', function (req, res, next) {
    res.render('index', {
        title: 'Feedback Application',
        author: 'Said',
        timePageLoadedAt: new Date(),
    })
}) // name of the template w/ optional object with data for the template.

router.get('/feedback-forms', function (req, res, next) {
    res.render('student_feedback_form') // getting the form created from the router.
})
// this will submit the feedback form to a different page.

router.post('/submit-feedback', function (req, res, next) {
    //const formData = req.query // looking for the GET query request for the submit feedback button.
    const formData = req.body // for the POST request, it will not read the
    let message = formData.comments// using post will encrypted the information from the url.


// we should see the array for either departments or empty list.
    messageSorter(message).then(departmentList => {

        if (departmentList.length === 0) {
            departmentList = ['General college feedback']
        }

        console.log('Departments to contact', departmentList)
        return res.render('thank_you', {
            name: formData.names,
            email: formData.email,
            comments: formData.comments,
            currentStudent: formData["current-student"],
            departmentList: departmentList,
            // this will appear on the other page with its details and having the terminal read out the information below this code.
        })
    })

    // this will save into the database. it could also email someone that feedback was submitted. amongst other things.


    // this will appear on the other page with its details and having the terminal read out the information below this code.


})

module.exports = router // return this to any other required files. Also, this will need to tbe last line.
