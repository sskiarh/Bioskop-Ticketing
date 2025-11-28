// routes.js
import express from "express";
import * as ctrl from "./controller.js";

const router = express.Router();

/* STUDIO */
router.get("/studios", ctrl.getStudios);
router.post("/studios", ctrl.createStudio);
router.put("/studios/:id", ctrl.updateStudio);
router.delete("/studios/:id", ctrl.deleteStudio);

/* FILM */
router.get("/films", ctrl.getFilms);
router.get("/films/:id", ctrl.getFilmById);
router.post("/films", ctrl.createFilm);
router.put("/films/:id", ctrl.updateFilm);
router.delete("/films/:id", ctrl.deleteFilm);

/* PESANAN */
router.get("/orders", ctrl.getOrders);
router.post("/orders", ctrl.createOrder);
router.put("/orders/:id", ctrl.updateOrder);
router.delete("/orders/:id", ctrl.deleteOrder);

export default router;
