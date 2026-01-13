const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
//unique  uuid
const { v4: uuidv4 } = require ( 'uuid' ); //'1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed'
//method override
const methodOverride = require("method-override");


app.use(express.urlencoded({extended : true }));
app.use(methodOverride('_method'));

app.set("view engine" , "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

//Index Route
let posts = [
    {
        id : uuidv4(),
        username : "apnacollege",
        content : "I Love Coding",
    },
    {
        id : uuidv4(),
        username : "samruddhilagad",
        content : "I got selected for my 1st internship",
    },
    {
        id : uuidv4(),
        username : "Sam",
        content : "Hard work is important to achive success",
    },
];

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});



// app.get("/posts", (req, res) => {
//     res.render("index.ejs", {posts});
// })

//Create Route
app.get("/posts/new", (req,res) => {
    res.render("new.ejs");
})

app.post("/posts", (req, res) => {
    let {username, content} = req.body;
    let id =  uuidv4();
    posts.push({ id, username, content});
    res.redirect("/posts");
})

//Show Route

app.get("/posts/:id", (req, res) => {
    let {id} = req.params;
    let post = posts.find( (p) => id ===p.id);
    res.render("show.ejs", {post});
});

//Patch Route
app.patch("/posts/:id", (req, res) => {
   let { id } = req.params;
   let newContent = req.body.content;
   let post= posts.find((p) => id === p.id);
   post.content = newContent;
   console.log(post);
   res.redirect("/posts");
});


// app.patch("/posts/:id", (req, res) => {
//     let { id } = req.params;

//     // ⚡ Check your data: is id a string or number?
//     // If numbers, use parseInt
//     let post = posts.find((p) => p.id === id); 
//     // or => p.id === parseInt(id)

//     if (!post) {
//         return res.status(404).send("Post not found");
//     }

//     res.render("show.ejs", {post});
// });

//Edit Route

app.get("/posts/:Id/edit", (req, res) => {
    let post = posts.find( p => p.id === req.params.id);
    res.render("edit.ejs", { post });
})

// app.get("/posts/:Id/edit", (req, res) => {
//     let {id} = req.params;
//     let post = posts.find((p) => id === p.id);
//     res.render("edit.ejs");
// })

//delete route

app.delete("/posts/:id",(req,res) => {
    let { id } = req.params;
    posts = posts.filter( p => id !== p.id);
    res.redirect("/posts");
});


// app.delete("/posts/:id",(req,res) => {
//     let { id } = req.params;
//     posts = posts.filter((p) => id === p.id);
//     res.redirect("/posts");
// });


app.listen(port, () => {
    console.log("listening to port : 8080");
})
