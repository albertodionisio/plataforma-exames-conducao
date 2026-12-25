"use strict";
const epay = require("../lib/epay");

const CATEGORIES = new Set(["problema", "sugestao", "elogio", "reclamacao", "outro"]);
module.exports = async function createFeedback(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    const user = await epay.authenticatedUser(req);
    const body = req.body || {};
    const category = String(body.category || "").trim().toLowerCase();
    const message = String(body.message || "").trim();
    const rating = body.rating == null || body.rating === "" ? null : Number(body.rating);
    if (!CATEGORIES.has(category)) return epay.json(res, 400, { error: "Escolhe uma categoria válida." });
    if (message.length < 20 || message.length > 2000) return epay.json(res, 400, { error: "A mensagem deve ter entre 20 e 2.000 caracteres." });
    if (rating !== null && (!Number.isInteger(rating) || rating < 1 || rating > 5))
      return epay.json(res, 400, { error: "A avaliação deve estar entre 1 e 5." });
    if (body.privacyAccepted !== true) return epay.json(res, 400, { error: "Confirma a informação de privacidade antes de enviar." });

    const db = epay.getDb();
    const admin = require("firebase-admin");
    const day = new Date().toISOString().slice(0, 10);
    const limitRef = db.collection("feedback_rate_limits").doc(user.uid);
    const feedbackRef = db.collection("user_feedback").doc();
    await db.runTransaction(async tx => {
      const limitSnap = await tx.get(limitRef);
      const saved = limitSnap.exists ? limitSnap.data() : {};
      const count = saved.day === day ? Number(saved.count) || 0 : 0;
      if (count >= 5) {
        const error = new Error("Atingiste o limite de cinco envios de feedback por dia. Tenta novamente amanhã.");
        error.status = 429;
        throw error;
      }
      const now = admin.firestore.FieldValue.serverTimestamp();
      tx.set(limitRef, { day, count: count + 1, updatedAt: now });
      tx.create(feedbackRef, {
        uid: user.uid, category, rating, message,
        status: "new", createdAt: now
      });
    });
    return epay.json(res, 201, { ok: true, id: feedbackRef.id, message: "O teu feedback foi recebido. Obrigado por ajudares a melhorar a ESTRADA-JB." });
  } catch (error) {
    console.error("Falha ao receber feedback:", error && error.message);
    return epay.json(res, epay.safeError(error), {
      error: error && [400,401,403,429,503].includes(error.status) ? error.message : "Não foi possível enviar o feedback. Tenta novamente mais tarde."
    });
  }
};
