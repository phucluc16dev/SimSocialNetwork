import express, { Request, Response } from 'express'

const port = process.env.PORT || 9114; 
const app = express(); 
app.get('/', (req: Request, res: Response) => {
     res.send('hiiiiiiiii'); 
}); 
app.listen(port, () => { 
     console.log(`[SERVER] running on ${port}`)
}); 

app.get("/", (req: Request, res: Response) => {
    console.log("Đã nhận GET /");
    res.send("hiiiiiiiii");
});