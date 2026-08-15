import styles from './Footer.module.scss';

const Footer = () => {

    return (
        <>

            <div className={styles.containerFooter}>
                <p className={styles.disclaimer}>
  Este sitio web es un proyecto académico realizado únicamente con fines educativos. Toda la información es completamente ficticia.
</p>
                <p>Diseño y desarrollado por
                    <a
                    href="https://andreaguinder.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    > Andrea Guinder
                    </a>
                </p>
            </div>

        </>
    );
}

export default Footer;