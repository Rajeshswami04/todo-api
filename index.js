let tasks = [
  { id: 1, title: "Do DSA/CP", done: false },
  { id: 2, title: "Learn DEv", done: false },
  { id: 3, title: "Learn ML/DL", done: true },
];



import express from "express"
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
  res.json({name:"task API",version:"1.0",endpoints:["/tasks"]});
});
app.get('/health',(req,res)=>{
    res.json({status:"ok"});
});

app.get('/tasks',(req,res)=>{res.json(tasks);});
app.get('/tasks/:id',(req,res)=>{
    const t=tasks.find(i=>i.id===Number(req.params.id));
    if(!t)return res.status(404).json({error:`task ${req.params.id} not found`});
    res.json(t);

})

app.listen(3000, () => console.log('Listening on http://localhost:3000'));