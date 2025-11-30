

// Import the Express library, set an object equal to an instance of the library, and set up middleware using our
// object so we can parse JSON object responses and serve static pages from our "public" folder
const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static("public"));


// API route definitions

app.get("/api/hello", (req, res) => {

    // res is our response variable that contains the object data we want to send back
    // in this instance, we are explicitly defining a JSON object to return: a key-value pair of "message" and a string
    // containing a greeting

    res.json({ message: "Hello from your Express server!" });
});


app.get("/api/items", (req, res) => {


    // in this instance, we are defining an array of JSON objects to return, with key-value pairs of "id/num" and "name/string"

    const items = [

        { id: 1, name: "Laptop" },
        { id: 2, name: "Mouse" },
        { id: 3, name: "Keyboard" }
    ]

    res.json(items);
});


app.get("/api/items/:id", (req, res) => {

    const id = parseInt(req.params.id);
    console.log(id);
    // in this instance, we are defining an array of JSON objects to return, with key-value pairs of "id/num" and "name/string"
    // we also have an "id" parameter in the query string for the user to enter; if they include a number, the code
    // above parses the URL for the parameter and sets it equal to our id object for use

    const items = [

        { id: 1, name: "Laptop" },
        { id: 2, name: "Mouse" },
        { id: 3, name: "Keyboard" }
    ]

    const item = items.find(i => i.id === id);

    res.json(item);
})



// in this instance, we are defining an array of JSON objects to return, with key-value pairs of "id/num" and "name/string"
// query string is everything after a ? in the URL
// in this case, search is the new API endpoint, and after the proceeding "?", we can
// search for a specific name of an object using syntax name=objectName

// we grab the searched value from the query string, then use it to parse through our data
// with the Array.filter() function, it returns an array that is filtered based on the tests
// provided by the function we pass in

// in this case, we just pass in an anonymous function, for each object in the list "i", downcase the object's
// name in the list, and downcase the name from the query string, and compare them; if they both match, add it
// to the returned filter array


// ERROR: using the endpoint /api/item/search doesn't work for whatever reason; It would only return an empty response
// and a NaN outputted to the terminal, so I renamed it and it works fine


app.get("/api/itemsearch", (req, res) => {
    const searchName = req.query.name;

    if (!searchName) {

        console.error("Missing search query: 'name'");
        return res.status(400).json({

            error: "Missing required query parameter: 'name' "
        })
    }

    const items = [
        { id: 1, name: "Laptop" },
        { id: 2, name: "Mouse" },
        { id: 3, name: "Keyboard" }
    ];

    const results = items.filter(i =>
        i.name.toLowerCase().includes(searchName.toLowerCase())
    );

    res.json(results);
});




// Set a port for the server to listen for requests on
const PORT = 3000;

app.listen(PORT, () => {

    console.log(`Server is running on http://localhost:${PORT}`);
});