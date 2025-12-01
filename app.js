require('dotenv').config();

const express = require('express');
const twilio = require('twilio');

const app = express();
app.use(express.json());

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// AQUÍ pegas / reemplazas ESTA RUTA:
app.post('/api/notificar-whatsapp', async (req, res) => {
  try {
    const message = await client.messages.create({
      from: 'whatsapp:+14155238886',
      to: `whatsapp:tunumerodewhatsapp`,    // ej: whatsapp:+573208320239
      body: req.body.mensaje
    });

    res.json({
      exito: true,
      sid: message.sid,
      estado: message.status
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// (aquí puedes dejar la ruta de SMS y el app.listen)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));

// En postman se ejecuta en la siguiente url http://localhost:3000/api/notificar-whatsapp y despues se ejecuta un codigo tal que asi en postman en metodo post {
//  "telefono": "(el numero telefonico)",
//  "mensaje": "(el mensaje que se quiera enviar)"
// }


