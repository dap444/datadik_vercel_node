// api/datadik.js
import fetch from "node-fetch";
import * as cheerio from "cheerio";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const { id } = req.query;
  if (!id) return res.status(400).json({ error: "Parameter 'id' wajib diisi" });

  return res.json({ message: "Cek datadik sukses", id });
}
