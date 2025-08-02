import os
import re
import shutil
import fitz
from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List

from llama_index.core import Document, VectorStoreIndex
from llama_index.embeddings.openai import OpenAIEmbedding
from llama_index.core.node_parser import SentenceSplitter

load_dotenv()
openai_key = os.getenv("OPENAI_API_KEY")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploaded_pdfs"
os.makedirs(UPLOAD_DIR, exist_ok=True)

app.mount("/uploaded_pdfs", StaticFiles(directory=UPLOAD_DIR), name="uploaded_pdfs")

class AskRequest(BaseModel):
    question: str
    fileName: str

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    filename = re.sub(r'[^a-zA-Z0-9_.-]', '_', file.filename)
    file_path = os.path.join(UPLOAD_DIR, filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {"message": "File uploaded", "filename": filename}

@app.post("/ask")
async def ask_question(payload: AskRequest):
    file_path = os.path.join(UPLOAD_DIR, payload.fileName)

    if not os.path.exists(file_path):
        return {"error": "File not found", "file": payload.fileName}


    doc = fitz.open(file_path)
    pages = []
    for i in range(len(doc)):
        text = doc[i].get_text()
        pages.append(Document(text=text, metadata={"page": i + 1}))


    splitter = SentenceSplitter(chunk_size=300, chunk_overlap=30)
    nodes = splitter.get_nodes_from_documents(pages)


    index = VectorStoreIndex(nodes, embed_model=OpenAIEmbedding(api_key=openai_key))


    query_engine = index.as_query_engine()
    response = query_engine.query(payload.question)

    citations = []
    for source_node in response.source_nodes:
        page = source_node.node.metadata.get("page")
        if page and {"page": page} not in citations:
            citations.append({"page": page})

    return {
        "answer": str(response),
        "citations": citations
    }
