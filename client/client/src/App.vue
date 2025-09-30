<template>
  <div id="app">
    <!-- Título -->
    <h1 class="titulo">Formulario de Registro</h1>

    <!-- Formulario -->
    <form @submit.prevent="handleSubmit" class="formulario">
      <div class="form-group">
        <input v-model="dni" type="text" placeholder="DNI" required class="input" />
      </div>
      <div class="form-group">
        <input v-model="nombres" type="text" placeholder="Nombres" required class="input" />
      </div>
      <div class="form-group">
        <input v-model="apellidos" type="text" placeholder="Apellidos" required class="input" />
      </div>
      <div class="form-group">
        <input v-model="fechaNacimiento" type="date" required class="input" />
      </div>

      <div class="form-group genero">
        <label>Género:</label>
        <input type="radio" value="masculino" v-model="genero" /> Masculino
        <input type="radio" value="femenino" v-model="genero" /> Femenino
      </div>

      <div class="form-group">
        <select v-model="ciudad" required class="select">
          <option value="">Seleccionar ciudad</option>
          <option value="Quito">Quito</option>
          <option value="Guayaquil">Guayaquil</option>
          <option value="Cuenca">Cuenca</option>
        </select>
      </div>

      <button type="submit" class="button">Enviar</button>
    </form>

    <!-- Mensaje de éxito -->
    <div v-if="mensaje" class="mensaje">
      {{ mensaje }}
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      dni: '',
      nombres: '',
      apellidos: '',
      fechaNacimiento: '',
      genero: '',
      ciudad: '',
      mensaje: '' // Variable para mostrar el mensaje
    };
  },
  methods: {
    async handleSubmit() {
      // Crear un objeto con los datos del formulario
      const formData = {
        dni: this.dni,
        nombres: this.nombres,
        apellidos: this.apellidos,
        fechaNacimiento: this.fechaNacimiento,
        genero: this.genero,
        ciudad: this.ciudad
      };

      try {
        // Enviar los datos al backend
        const response = await fetch('http://localhost:5000/api/form', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (response.ok) {
          // Mostrar el mensaje de éxito
          this.mensaje = "¡Formulario enviado con éxito!";
          
          // Abrir una nueva ventana con los resultados
          this.openResultsWindow(formData);
        } else {
          // Si hay un error en el backend, mostrar el error
          this.mensaje = "Error al enviar el formulario: " + data.message;
        }
      } catch (error) {
        this.mensaje = "Error de conexión: " + error.message;
      }

      // Limpiar el formulario después de enviar
      this.dni = '';
      this.nombres = '';
      this.apellidos = '';
      this.fechaNacimiento = '';
      this.genero = '';
      this.ciudad = '';
    },

    openResultsWindow(formData) {
      // Abrir una nueva ventana con los resultados del formulario
      const newWindow = window.open("", "_blank", "width=600,height=400");
      
      newWindow.document.write(`
        <html>
          <head>
            <title>Resultados del Formulario</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              h1 { color: #333; }
              .result { margin-bottom: 15px; }
              .result strong { color: #007bff; }
            </style>
          </head>
          <body>
            <h1>Datos del Formulario</h1>
            <div class="result"><strong>DNI:</strong> ${formData.dni}</div>
            <div class="result"><strong>Nombres:</strong> ${formData.nombres}</div>
            <div class="result"><strong>Apellidos:</strong> ${formData.apellidos}</div>
            <div class="result"><strong>Fecha de Nacimiento:</strong> ${formData.fechaNacimiento}</div>
            <div class="result"><strong>Género:</strong> ${formData.genero}</div>
            <div class="result"><strong>Ciudad:</strong> ${formData.ciudad}</div>
          </body>
        </html>
      `);
    }
  }
};
</script>

<style scoped>
/* Contenedor principal */
#app {
  font-family: 'Arial', sans-serif;
  background-color: #f0f4f8;  /* Fondo exterior */
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  padding: 20px;
}

/* Título */
.titulo {
  text-align: center;
  color: #343a40;
  font-size: 2rem;
  margin-bottom: 2rem;
  font-weight: bold;
  text-transform: uppercase;
}

/* Estilos del formulario */
.formulario {
  background-color: #ffffff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 480px;
  border: 3px solid #007bff;  /* Borde azul */
}

/* Estilo de los inputs */
.input,
.select {
  width: 100%;
  padding: 0.8rem;
  margin: 0.8rem 0;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
  box-sizing: border-box;
}

/* Estilo de los radio buttons */
.genero {
  margin: 1rem 0;
  font-size: 1rem;
}

.genero input {
  margin-right: 0.5rem;
}

/* Estilo del botón */
.button {
  width: 100%;
  padding: 1rem;
  background-color: #007bff;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.button:hover {
  background-color: #0056b3;
}

/* Mensaje de éxito */
.mensaje {
  margin-top: 20px;
  padding: 1rem;
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
  border-radius: 6px;
  font-size: 1rem;
  text-align: center;
}

/* Responsive design */
@media (max-width: 600px) {
  .formulario {
    padding: 1.5rem;
  }

  .titulo {
    font-size: 1.5rem;
  }

  .button {
    padding: 0.8rem;
  }
}
</style>


