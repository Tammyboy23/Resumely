import type {Request, Response} from 'express';
import {extractDocumentText} from '../service/document';
import OpenAI from "openai";

async function AI_resposne(){
    const client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});
const response = await client.responses.create({
    model: "openai/gpt-oss-20b",
    input: "Explain the importance of fast language models",
});
return(response.output_text);
}

export async function upload(req: Request, res: Response){
    const resume = req.file;

    if(!resume){
        res.status(400).json({
            message:"No File Was Attached"
        });
        return;
    }
    console.log(resume.originalname);

    const text = await extractDocumentText(resume.buffer,resume.mimetype)
    res.json({Name: resume.originalname, Content: text, Text: AI_resposne()});

}