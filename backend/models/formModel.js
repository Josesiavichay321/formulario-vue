import mongoose from 'mongoose';

// Definir el esquema para el formulario
const formSchema = new mongoose.Schema({
  dni: { type: String, required: true },
  nombres: { type: String, required: true },
  apellidos: { type: String, required: true },
  fechaNacimiento: { type: Date, required: true },
  genero: { type: String, required: true },
  ciudad: { type: String, required: true },
});

// Crear y exportar el modelo basado en el esquema
const FormModel = mongoose.model('Form', formSchema);

export default FormModel;

