import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

export async function extractDocumentText(
    buffer: Buffer,
    mimetype: String
): Promise<string> {
    if(mimetype === "application/pdf"){
        const result = await pdfParse(buffer);
        return result.text
    }
    if(mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"){
        const result = await mammoth.extractRawText({ buffer });
        return result.value;
    }
    throw new Error("Unsupported document format");
}