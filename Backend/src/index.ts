import Express, { type Request, type Response }  from "express";
import { prisma } from "./lib/prisma";
import cors from 'cors'

const app = Express()
const PORT = 3000

app.use(
	cors({
		origin: 'http://localhost:5173',
	}),
)

app.get('/text', async (req: Request, res: Response) => {
    try{
        const result = await prisma.user.findMany({
            select: {
                id: true,
                title: true,
                content: true
            }
        })
        return res.json(result)
    } catch(err){
        console.log(err)

    }
})

app.listen(PORT, () => { console.log("Work") })