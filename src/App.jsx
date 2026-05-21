import React, { useState, useEffect } from 'react';
import './index.css'; // Asegurando que tome los estilos principales

function App() {
  const [mpLinks, setMpLinks] = useState({
    cachorro: "#",
    fan: "#",
    premium: "#"
  });
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    fetch('/api/plans')
      .then(res => res.json())
      .then(data => {
        setMpLinks({
          cachorro: data.cachorro || "#",
          fan: data.adulto || data.fan || "#", // fallback for old setup
          premium: data.premium || "#"
        });
      })
      .catch(err => console.error("Error fetching plans:", err));
  }, []);

  const handleSubscribeClick = (e, link, planName) => {
    if (link === "#") {
      e.preventDefault();
      setSelectedPlan(planName);
    }
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  if (selectedPlan) {
    return (
      <div style={{ padding: '80px 20px', textAlign: 'center', minHeight: '100vh', backgroundColor: '#fff5f2' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', background: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}>
          <img src="https://perrito-feliz-caja.lovable.app/assets/petflix-logo-C6ZaoWld.png" alt="Petflix Logo" style={{ height: '60px', marginBottom: '20px' }} />
          <h1 style={{ color: '#f76c31', marginBottom: '20px' }}>Checkout Seguro con Mercado Pago</h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>
            Estás a un paso de suscribirte al <strong>{selectedPlan}</strong>.
          </p>
          <div className="mp-info-box" style={{ background: '#f0fdf4', padding: '20px', borderRadius: '12px', marginBottom: '30px', border: '1px solid #bbf7d0' }}>
            <p style={{ color: '#166534', fontWeight: 'bold', marginBottom: '10px' }}>🔒 Tu pago está protegido</p>
            <p style={{ color: '#15803d', fontSize: '0.9rem' }}>Aceptamos todas las tarjetas de crédito, débito y dinero en cuenta de Mercado Pago. La suscripción se debitará automáticamente cada mes.</p>
          </div>
          <p style={{ color: '#666', marginBottom: '40px', fontSize: '0.9rem' }}>
            (Modo prueba: Cuando el Access Token esté configurado en el backend, serás redirigido a la pasarela real).
          </p>
          <button 
            className="btn btn-primary" 
            onClick={() => setSelectedPlan(null)}
            style={{ width: '100%' }}
          >
            Volver a la página principal
          </button>
        </div>
      </div>
    );
  }

  const faqs = [
    { q: "¿Qué trae la caja?", a: "Cada mes seleccionamos entre 4 y 6 productos diferentes: snacks naturales y saludables, juguetes interactivos o de mordida, y alguna sorpresa extra. ¡Nunca repetimos la misma caja!" },
    { q: "¿Puedo elegir el tamaño de mi perro?", a: "¡Sí! Al suscribirte te pedimos que nos cuentes el tamaño de tu perro para adaptar los juguetes y las porciones de los snacks." },
    { q: "¿Los snacks son aptos para todos los perros?", a: "Trabajamos con snacks de primera calidad, sin conservantes artificiales. Si tu perro tiene alergias, avisanos al momento de suscribirte y lo tendremos en cuenta." },
    { q: "¿Puedo pausar o cancelar la suscripción?", a: "Totalmente. Podés cancelar o pausar tu suscripción mensual en cualquier momento, sin letras chicas ni compromisos a largo plazo." },
    { q: "¿Cuándo llega la caja?", a: "Despachamos las cajas entre el 10 y el 15 de cada mes. Te avisamos por mail cuando tu caja Petflix esté en camino." },
    { q: "¿Cómo pago con Mercado Pago?", a: "La suscripción se debita automáticamente cada mes a través de Mercado Pago. Podés usar tu tarjeta de crédito, débito o dinero en cuenta con total seguridad." },
    { q: "¿Hacen envíos a todo el país?", a: "Por el momento hacemos envíos a CABA y AMBA. ¡Estamos trabajando para llegar pronto a más perritos de toda Argentina!" }
  ];

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <div className="logo-container">
            <img src="https://perrito-feliz-caja.lovable.app/assets/petflix-logo-C6ZaoWld.png" alt="Petflix Logo" className="logo-image" />
          </div>
          <div className="nav-links">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#planes">Planes</a>
            <a href="#comunidad">Comunidad</a>
            <a href="#faq">FAQ</a>
            <a href="#planes" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '1rem' }}>Suscribirme</a>
          </div>
        </div>
      </nav>

      {/* 1. Hero principal */}
      <header className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1>Un mimo sorpresa todos los meses para tu mejor amigo</h1>
            <p>Snacks, juguetes y amor directo a tu casa. Elegís el plan, nos contás sobre tu perro y nosotros nos encargamos de que cada mes mueva la cola de emoción.</p>
            <a href="#planes" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '18px 40px' }}>Quiero mi caja mensual</a>
            <div className="hero-trust">
              <span className="mp-badge">💳 Pagá seguro con Mercado Pago</span>
            </div>
          </div>
          <div className="hero-image">
             <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800" alt="Perros felices corriendo con sus dueños" />
          </div>
        </div>
      </header>

      {/* 4. Sección emocional de marca */}
      <section className="section emotional-section">
        <div className="container text-center">
          <h2 className="section-title text-primary" style={{ marginBottom: '30px' }}>Porque tu perro también merece recibir regalos</h2>
          <p className="emotional-text">
            Sabemos que tu perro no es solo una mascota, es familia. Es quien te espera moviendo la cola, quien te acompaña en las buenas y en las malas. Por eso, en Petflix creamos una experiencia única para devolverles un poquito de todo ese amor incondicional que nos dan todos los días.
          </p>
        </div>
      </section>

      {/* 2. Explicación del servicio */}
      <section id="como-funciona" className="section bg-light">
        <div className="container">
          <h2 className="section-title">¿Cómo funciona Petflix?</h2>
          <div className="how-it-works-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Elegís un plan</h3>
              <p>Seleccioná la opción que mejor se adapte a tu presupuesto y a lo que tu perro necesita.</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Nos contás de él</h3>
              <p>Completás su perfil: tamaño, edad y alergias, para que la caja sea perfecta para él.</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Recibís tu caja</h3>
              <p>Te enviamos una caja sorpresa todos los meses directo a la puerta de tu casa.</p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>¡A disfrutar!</h3>
              <p>Abran la caja juntos y descubran nuevos snacks, juguetes y sorpresas exclusivas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Beneficios principales */}
      <section className="section benefits-section">
        <div className="container">
          <h2 className="section-title">¿Por qué elegir Petflix?</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-icon">🎁</div>
              <h4>Sorpresa todos los meses</h4>
              <p>Cajas temáticas con productos nuevos para que nunca se aburra.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">⭐</div>
              <h4>Productos seleccionados</h4>
              <p>Marcas premium, snacks saludables y juguetes testeados por expertos.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">⏱️</div>
              <h4>Ahorro de tiempo</h4>
              <p>Nosotros buscamos lo mejor. Vos solo recibís y disfrutás con tu perro.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">🛵</div>
              <h4>Envío a domicilio</h4>
              <p>Llega a tu casa en CABA y AMBA de forma segura y confiable.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Planes de suscripción */}
      <section id="planes" className="section plans">
        <div className="container">
          <h2 className="section-title">Elegí la mejor caja para tu mejor amigo</h2>
          <p className="text-center" style={{ marginBottom: '40px', color: '#666', fontSize: '1.1rem' }}>Suscripción mensual recurrente. Pagá seguro y fácil con tu cuenta o tarjeta a través de Mercado Pago.</p>
          <div className="plans-grid">
            
            <div className="plan-card">
              <h3 className="plan-title">Plan Cachorro / Básico</h3>
              <p className="plan-subtitle">Ideal para empezar la aventura.</p>
              <div className="plan-price">$18.000 <span>/mes</span></div>
              <ul className="plan-features">
                <li>3-4 productos por caja</li>
                <li>Snacks saludables básicos</li>
                <li>1 Juguete divertido</li>
                <li>Envío estándar</li>
              </ul>
              <a href={mpLinks.cachorro} onClick={(e) => handleSubscribeClick(e, mpLinks.cachorro, "Plan Cachorro")} className="btn btn-primary plan-btn">Suscribirme con Mercado Pago</a>
            </div>

            <div className="plan-card premium">
              <div className="plan-badge">El más vendido</div>
              <h3 className="plan-title">Plan Fan / Intermedio</h3>
              <p className="plan-subtitle">Para perros que merecen todo.</p>
              <div className="plan-price">$25.000 <span>/mes</span></div>
              <ul className="plan-features">
                <li>4-5 productos por caja</li>
                <li>Snacks premium y funcionales</li>
                <li>2 Juguetes (uno interactivo)</li>
                <li>Accesorio sorpresa</li>
              </ul>
              <a href={mpLinks.fan} onClick={(e) => handleSubscribeClick(e, mpLinks.fan, "Plan Fan")} className="btn btn-primary plan-btn">Suscribirme con Mercado Pago</a>
            </div>

            <div className="plan-card">
              <h3 className="plan-title">Plan Premium / Full</h3>
              <p className="plan-subtitle">La experiencia definitiva.</p>
              <div className="plan-price">$35.000 <span>/mes</span></div>
              <ul className="plan-features">
                <li>6+ productos por caja</li>
                <li>Snacks gourmet alta calidad</li>
                <li>Juguetes ultra resistentes</li>
                <li>Regalos para el perro y para el dueño</li>
              </ul>
              <a href={mpLinks.premium} onClick={(e) => handleSubscribeClick(e, mpLinks.premium, "Plan Premium")} className="btn btn-primary plan-btn">Suscribirme con Mercado Pago</a>
            </div>

          </div>
          <div className="mercadopago-info text-center" style={{ marginTop: '40px' }}>
            <img src="https://logospng.org/download/mercado-pago/logo-mercado-pago-icono-1024.png" alt="Mercado Pago" style={{ height: '40px', margin: '0 auto 15px', display: 'block' }} />
            <p style={{ color: '#666', fontWeight: '500' }}>Pago seguro mensual. Aceptamos tarjetas de crédito, débito y dinero en cuenta.</p>
          </div>
        </div>
      </section>

      {/* 5. Galería visual */}
      <section className="section gallery-section bg-light">
        <div className="container">
          <h2 className="section-title">Momentos Petflix</h2>
          <div className="gallery-grid">
            <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400" alt="Perro feliz" className="gallery-img" />
            <img src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=400" alt="Dueño abrazando a su perro" className="gallery-img" />
            <img src="https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=400" alt="Perro jugando" className="gallery-img" />
            <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400" alt="Caja sorpresa" className="gallery-img" />
          </div>
        </div>
      </section>

      {/* 10. Testimonios */}
      <section className="section testimonials-section">
        <div className="container">
          <h2 className="section-title">Lo que dicen las familias</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"A Simón le encantaron los snacks de hígado de este mes. Y a mí me solucionó tener que ir a la forrajería a comprarle cosas nuevas. ¡Súper recomendable!"</p>
              <h4>Micaela y Simón</h4>
              <span>CABA, Palermo</span>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Cada vez que llega la caja de Petflix, Toto ya sabe que es para él. Empieza a saltar y mover la cola. Es una alegría hermosa que compartimos juntos."</p>
              <h4>Nacho y Toto</h4>
              <span>Zona Norte, Vicente López</span>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Muy buenos los juguetes del Plan Fan. Luna es de romper todo rápido y el juguete de soga de este mes le duró un montón. El envío llegó perfecto."</p>
              <h4>Flor y Luna</h4>
              <span>Zona Sur, Lomas de Zamora</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Consejos para cuidar y bañar a tu perro */}
      <section id="comunidad" className="section tips-section bg-light">
        <div className="container">
          <h2 className="section-title">Manual de un Perro Feliz</h2>
          <p className="text-center" style={{ marginBottom: '50px', fontSize: '1.1rem', color: '#666' }}>Consejos simples para el día a día. Recordá siempre consultar con tu veterinario de confianza.</p>
          <div className="tips-grid">
            <div className="tip-card">
              <h4>🛁 La hora del baño</h4>
              <p>Bañalo cada 20 a 30 días o cuando esté realmente sucio. Usá siempre un shampoo específico para perros acorde a su tipo de piel y pelo. ¡El agua siempre tibia!</p>
            </div>
            <div className="tip-card">
              <h4>🪮 Cepillado frecuente</h4>
              <p>Cepillá su pelo 2 o 3 veces por semana para eliminar pelo muerto, evitar nudos y estimular los aceites naturales de su piel.</p>
            </div>
            <div className="tip-card">
              <h4>👂 Cuidado de orejas</h4>
              <p>Limpiá sus orejas suavemente con una gasa (nunca hisopos) y una loción específica. Revisalas semanalmente para prevenir otitis.</p>
            </div>
            <div className="tip-card">
              <h4>🥩 Alimentación e Hidratación</h4>
              <p>Asegurate de que siempre tenga agua fresca y limpia a disposición. Dale raciones adecuadas a su peso y edad para mantenerlo sano.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8 & 9. Centros de Adopción y Castración/Vacunación */}
      <section className="section community-section">
        <div className="container">
          <h2 className="section-title text-primary">Comunidad Responsable</h2>
          
          <div className="community-blocks">
            <div className="community-block">
              <h3>🏡 Centros de Adopción en AMBA</h3>
              <p>Si estás pensando en agrandar la familia, ¡adoptá! Hay miles de perros esperando una segunda oportunidad.</p>
              <ul className="directory-list">
                <li>
                  <strong>El Campito Refugio</strong> (Esteban Echeverría)<br/>
                  <a href="https://elcampitorefugio.org" target="_blank" rel="noreferrer">elcampitorefugio.org</a>
                </li>
                <li>
                  <strong>Proyecto 4 Patas</strong> (CABA y GBA)<br/>
                  <a href="https://proyecto4patas.org" target="_blank" rel="noreferrer">proyecto4patas.org</a>
                </li>
                <li>
                  <strong>Puppis - Plan de Adopciones</strong> (Plataforma online)<br/>
                  <a href="https://puppis.com.ar" target="_blank" rel="noreferrer">puppis.com.ar</a>
                </li>
              </ul>
              <small>Verificá los requisitos de adopción en sus sitios web oficiales antes de asistir.</small>
            </div>

            <div className="community-block">
              <h3>🩺 Vacunación y Castración Gratuita</h3>
              <p>La tenencia responsable incluye castrar y vacunar a tu mascota anualmente.</p>
              <ul className="directory-list">
                <li>
                  <strong>Animales BA (CABA)</strong><br/>
                  Móviles en comunas, Parque Indoamericano y Costanera Sur. Vacunación sin turno, castración con turno previo vía portal "miBA".<br/>
                  <a href="https://buenosaires.gob.ar/jefaturadegabinete/atencion-ciudadana-y-gestion-comunal/animales-ba" target="_blank" rel="noreferrer">Consultar cronograma CABA</a>
                </li>
                <li>
                  <strong>Zoonosis Municipales (PBA)</strong><br/>
                  Buscá el Centro de Zoonosis de tu municipio (ej. La Matanza, San Martín, Vte. López). Suelen requerir turno online o atención por orden de llegada.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Preguntas frecuentes */}
      <section id="faq" className="section faq-section bg-light">
        <div className="container">
          <h2 className="section-title">Preguntas Frecuentes</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className={`faq-item ${openFaq === index ? 'active' : ''}`} onClick={() => toggleFaq(index)}>
                <div className="faq-question">
                  <h4>{faq.q}</h4>
                  <span className="faq-icon">{openFaq === index ? '−' : '+'}</span>
                </div>
                {openFaq === index && (
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <img src="https://perrito-feliz-caja.lovable.app/assets/petflix-logo-C6ZaoWld.png" alt="Petflix Logo" style={{ height: '50px', marginBottom: '20px', filter: 'brightness(0) invert(1)' }} />
              <p>Cada mes, una nueva emoción para mover la cola. Hecho con ❤️ para los perros de Argentina.</p>
            </div>
            <div className="footer-col">
              <h4>Navegación</h4>
              <ul>
                <li><a href="#como-funciona">Cómo funciona</a></li>
                <li><a href="#planes">Planes</a></li>
                <li><a href="#comunidad">Comunidad y Tips</a></li>
                <li><a href="#faq">Preguntas frecuentes</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Legales</h4>
              <ul>
                <li><a href="#">Términos y condiciones</a></li>
                <li><a href="#">Política de privacidad</a></li>
                <li><a href="#">Políticas de envío</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contacto</h4>
              <ul>
                <li><a href="https://instagram.com/petflix_arg" target="_blank" rel="noreferrer">Instagram: @petflix_arg</a></li>
                <li><a href="https://wa.me/5491100000000" target="_blank" rel="noreferrer">WhatsApp: +54 9 11 0000-0000</a></li>
                <li><a href="mailto:hola@petflix.com.ar">hola@petflix.com.ar</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Petflix Argentina. Todos los derechos reservados.</p>
            <div className="payment-methods">
              <img src="https://logospng.org/download/mercado-pago/logo-mercado-pago-icono-1024.png" alt="Mercado Pago" style={{ height: '24px' }} />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
