import swaggerUi from "swagger-ui-express"
import {readFileSync} from "fs";
const openaiSpec=JSON.parse(readFileSync('./openapi.json','utf-8'))

let tasks = [
  { id: 1, title: "Do DSA/CP", done: false },
  { id: 2, title: "Learn DEv", done: false },
  { id: 3, title: "Learn ML/DL", done: true },
];

let nextid=4;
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
app.post('/tasks',(req,res)=>{
    const {title}=req.body;
    if(!title || title.trim()===''){
        return res.status(400).json({error:"title is required"});
    }
    const t={id:nextid++,title,done:false};
    tasks.push(t);
    res.status(201).json(t);
})


app.put('/tasks/:id',(req,res)=>{
    const t=t.find(p=>p.id===Number(req.params.id));
    if(!t){
        return res.status(404).json({error:`task ${req.params.id} not found`});
    }
    const {title,done}=req.body;
    if(title!==undefined){
        if(title.trim()===''){
            return res.status(400).json({error:"title cannot be empty"});
        }
        t.title=title;
    }
    if(done!==undefined)t.done=done;
    res.json(t);
})


app.delete('/tasks/:id', (req, res) => {
  const i = tasks.findIndex(t => t.id === Number(req.params.id));
  if (i === -1) {
    return res.status(404).json({ error: `task ${req.params.id} not found` });
  }
  tasks.splice(i, 1);
  res.status(204).send();
});

app.use('/docs',swaggerUi.serve,swaggerUi.setup(openaiSpec));

app.listen(3000, () => console.log('Listening on http://localhost:3000'));