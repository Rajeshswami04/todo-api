import express from "express"
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
  res.json({name:"task API",version:"1.0",endpoints:["/tasks"]});
});
app.get('/health',(req,res)=>{
    res.json({status:"ok"});
})
app.listen(3000, () => console.log('Listening on http://localhost:3000'));