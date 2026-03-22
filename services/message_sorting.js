let { GoogleGenAI, Type } = require('@google/genai')

let departments = require ('./departments.json')

let genAI = new GoogleGenAI( {} )

// starting up with the function for selected departments.
function selectDepartments(message) {
    let departmentString = JSON.stringify(departments)

    let prompt = `Return a list of the most likely departments to handle the following feedback message. 
    Only include departments that seem to be a good fit for the message previously. 
    if there does not seem to be a good fit, return a empty list. 
    message: ${message}
    departments: ${departmentString}
    ` // it will return to the model AI.
    return genAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.STRING
                }
            }
        } // the .then will provide the information from the JSON to the terminal.
    }).then(response => {
        console.log(response.text)
        let departmentList = JSON.parse(response.text)
        console.log(departmentList)
        return departmentList
    })
}
// displaying on the webpage.
module.exports = selectDepartments