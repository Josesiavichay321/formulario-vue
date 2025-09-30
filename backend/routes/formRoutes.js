import express from 'express';
import FormModel from '../models/formModel.js';  // Asegúrate de que el modelo esté configurado
const router = express.Router();

// Ruta para guardar el formulario (POST)
router.post('/', async (req, res) => {
  const { dni, nombres, apellidos, fechaNacimiento, genero, ciudad } = req.body;

  const newForm = new FormModel({ dni, nombres, apellidos, fechaNacimiento, genero, ciudad });
  try {
    await newForm.save();  // Guardar en la base de datos
    res.status(201).json({
      message: "Formulario guardado con éxito", // Respuesta positiva
      data: newForm
    });
  } catch (err) {
    res.status(500).json({
      message: "Error al guardar el formulario", // Respuesta en caso de error
      error: err.message
    });
  }
});

// Ruta para obtener todos los formularios (GET)
router.get('/', async (req, res) => {
  try {
    const forms = await FormModel.find();
    res.status(200).json(forms);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener los formularios' });
  }
});

export default router;


