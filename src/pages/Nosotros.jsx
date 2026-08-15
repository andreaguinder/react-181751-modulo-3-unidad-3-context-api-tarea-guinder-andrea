import styles from '../styles/Pages.module.scss';
import { FaInstagram, FaFacebook } from 'react-icons/fa';

const Nosotros = () => {
  return (
    <div className={styles.containerGeneral}>
      <h1>Nosotros</h1>

      <div className={styles.containerNosotros}>

        <section className={styles.sectionBlock}>
          <div className={styles.textContent}>
            <h2>Nuestra Historia</h2>
            <p>
              Nacimos con la pasión de ofrecer prendas únicas que resalten la autenticidad 
              y el estilo de cada mujer. Creemos que la moda es una forma de expresión personal, 
              por eso seleccionamos cuidadosamente cada diseño, combinando elegancia, comodidad 
              y las últimas tendencias.
            </p>
          </div>
          <div className={styles.imageContent}>
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800" 
              alt="Tienda de ropa femenina y moda" 
            />
          </div>
        </section>


        <section className={`${styles.sectionBlock} ${styles.reverseBlock}`}>
          <div className={styles.textContent}>
            <h2>Nuestra Filosofía</h2>
            <p>
              Nos enfocamos en la calidad de nuestras telas, en la confección responsable y en crear 
              colecciones versátiles que te acompañen tanto en tu día a día como en momentos especiales. 
              Queremos que cada prenda que elijas sea tu favorita.
            </p>
          </div>
          <div className={styles.imageContent}>
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800" 
              alt="Colección de prendas femeninas" 
            />
          </div>
        </section>

        <div className={styles.containerRedes}>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            Facebook <FaFacebook size={24} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            Instagram <FaInstagram size={24} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Nosotros;