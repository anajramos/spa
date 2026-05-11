// src/pages/Contato.jsx
import styles from './Contato.module.css';

function Contato() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Mensagem enviada! (Simulação de envio)");
  };

  return (
    <div className={styles.container}>
      <h1>Contato</h1>
      <p>Dúvidas ou sugestões? Entre em contato conosco.</p>

      <div className={styles.content}>
        {/* Informações de Contato */}
        <div className={styles.info}>
          <h3>Nossos Canais</h3>
          <p><strong>📍 Endereço:</strong> Rua da Tecnologia, 404 - Hub Digital</p>
          <p><strong>📞 Telefone:</strong> (11) 98765-4321</p>
          <p><strong>✉️ E-mail:</strong> contato@techsolucoes.com</p>
          <p><strong>⏰ Horário:</strong> Seg a Sex, das 09h às 18h</p>
        </div>

        {/* Formulário de Contato */}
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="nome">Nome</label>
            <input type="text" id="nome" placeholder="Seu nome completo" required />
          </div>

          <div className={styles.field}>
            <label htmlFor="email">E-mail</label>
            <input type="email" id="email" placeholder="seu@email.com" required />
          </div>

          <div className={styles.field}>
            <label htmlFor="mensagem">Mensagem</label>
            <textarea id="mensagem" rows="5" placeholder="Como podemos ajudar?" required></textarea>
          </div>

          <button type="submit" className={styles.button}>Enviar Mensagem</button>
        </form>
      </div>
    </div>
  );
}

export default Contato;