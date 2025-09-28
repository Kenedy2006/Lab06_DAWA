import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();


// Mostrar formulario para crear un nuevo post
router.get("/new", (req, res) => {
  res.render("newPost");
});

// Crear un nuevo post
router.post("/", async (req, res) => {
  await postController.create(req, res);
});

// Eliminar un post
router.post("/:id/delete", async (req, res) => {
  await postController.delete(req, res);
});

// Listar posts
router.get("/", postController.getAll);

export default router;
