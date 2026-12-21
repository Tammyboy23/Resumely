import type {Request, Response} from 'express';
import Groq from 'groq-sdk';
import {extractDocumentText} from '../service/document';

async function analyzeResume(text: string): Promise<string> {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
        throw new Error('GROQ_API_KEY is not configured');
    }

    const client = new Groq({apiKey});
    const response = await client.chat.completions.create({
        model: process.env.GROQ_MODEL || 'openai/gpt-oss-20b',
        messages: [
            {
                role: 'system',
                content: 'You are a practical resume coach. Review the resume and provide concise, actionable feedback on strengths, clarity, impact, and specific improvements. Do not invent experience or qualifications. return only a json response like {overall: the avergae of the scores in stats, stats:[{header: grade over 100 , skills: grade over 100 , experice: grade over 100, education: grade over 100, format: the format or he way the resume is arranged and formatted over 100} ], ATS: how well the resume can pass in an ats ai scanner and how well it will stand out to the system over 100, tips: some advice to improve the resume overall one sentence. }'
            },
            {
                role: 'user',
                content: `Review this resume:\n\n${text}`
            }
        ]
    });

    return response.choices[0]?.message?.content ?? '';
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
    const feedback = await analyzeResume(text);
    const cleaned = feedback.replace(/[\n\\]/g, "");
    const score = JSON.parse(feedback)
    res.json({Name: resume.originalname, Content: text, Feedback: score});

}