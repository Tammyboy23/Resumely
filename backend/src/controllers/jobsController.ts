import type {Request, Response} from 'express';
export async function jobsListings(req: Request, res: Response){
        const response = await fetch("https://pullrow.dev/v1/apis/jobberman-jobs/run",
    {
        method: "POST",
        headers: {
        Authorization: `Bearer ${process.env.PULLROW_API_KEY}`,
        "Content-Type": "application/json"
        },
        body: JSON.stringify({
        input: { query: "software developer" },
        max_items: 50
        })
    }
    );

    const jobs = await response.json();
    res.status(200).json(jobs);
}