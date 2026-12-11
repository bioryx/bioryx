import { useEffect } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import style from "./Contact.module.css";
import Contactus from "../../Components/Contactus/Contactus";
import Footer from "../../Components/Footer/Footer";

export default function Contact() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Navbar />
            <main className={style.pageMain}>
                <Contactus />
                <div className={style.devs}>
                    <span className={style.title}>
                        FOR WEBSITE RELATED ISSUES / ENQUIRIES :
                    </span>
                    <div className={style.contact}>
                        <a
                            href="https://www.linkedin.com/in/alin-sridhar-a35420328"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={style.devLink}
                        >
                            Alin Sridhar
                        </a>
                        <span className={style.separator} aria-hidden="true">||</span>
                        <a
                            href="https://www.linkedin.com/in/albert-joy-62a90a2ab"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={style.devLink}
                        >
                            Albert Joy
                        </a>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
