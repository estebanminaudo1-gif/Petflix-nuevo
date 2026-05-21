export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const { email, plan } = req.body;

  if (!email || !plan) {
    return res.status(400).json({ error: 'Email y plan son requeridos' });
  }

  let precio;
  let reason;

  if (plan === 'basico') {
    precio = 10000;
    reason = 'Petflix Plan Básico';
  } else if (plan === 'premium') {
    precio = 18000;
    reason = 'Petflix Plan Premium';
  } else {
    return res.status(400).json({ error: 'Plan inválido' });
  }

  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) {
    return res.status(500).json({ error: 'Falta configurar MP_ACCESS_TOKEN en el servidor' });
  }

  const baseUrl = req.headers.origin || "https://tu-sitio.com";

  const payload = {
    reason: reason,
    payer_email: email,
    auto_recurring: {
      frequency: 1,
      frequency_type: "months",
      transaction_amount: precio,
      currency_id: "ARS"
    },
    back_url: `${baseUrl}/gracias`
  };

  try {
    const response = await fetch("https://api.mercadopago.com/preapproval", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Error de MP:", data);
      const mpErrorMessage = data.message || (data.cause && data.cause[0] ? data.cause[0].description : JSON.stringify(data));
      return res.status(response.status).json({ 
        error: `Detalle MP: ${mpErrorMessage}`, 
        details: data 
      });
    }

    return res.status(200).json({ init_point: data.init_point });
  } catch (error) {
    console.error("Error del servidor:", error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}
