const API_BASE = "http://127.0.0.1:5000";

export interface DocumentSummary {
  id: number;
  title: string;
  status: string;
  uploaded_by: string;
}

export interface CommentData {
  author: string;
  text: string;
}

export interface DocumentDetail {
  id: number;
  title: string;
  description: string;
  status: string;
  comments: CommentData[];
}

export interface LoginResponse {
  message: string;
  name: string;
  role: string;
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const res = await fetch(`${API_BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("Invalid credentials");
  return res.json();
}

export async function getDocuments(): Promise<DocumentSummary[]> {
  const res = await fetch(`${API_BASE}/documents`);
  return res.json();
}

export async function getDocument(id: number): Promise<DocumentDetail> {
  const res = await fetch(`${API_BASE}/document/${id}`);
  if (!res.ok) throw new Error("Document not found");
  return res.json();
}

export async function addComment(id: number, author: string, text: string) {
  const res = await fetch(`${API_BASE}/comment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, author, text }),
  });
  if (!res.ok) throw new Error("Failed to add comment");
}

export async function changeStatus(id: number, status: string) {
  const res = await fetch(`${API_BASE}/status`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, status }),
  });
  if (!res.ok) throw new Error("Failed to update status");
}

export async function uploadDocument(title: string, description: string, filename: string, author: string) {
  const res = await fetch(`${API_BASE}/upload`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, filename, author }),
  });
  if (!res.ok) throw new Error("Failed to upload");
}

export async function deleteDocument(id: number) {
  const res = await fetch(`${API_BASE}/delete/${id}`);
  if (!res.ok) throw new Error("Failed to delete");
}
