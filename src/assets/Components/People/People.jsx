import { motion } from 'framer-motion';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import Peoplecard from '../Peoplecard/Peoplecard';
import Ihzan from '../../images/Ihzan.jpeg'
import './People.css';
import Nithin from '../../images/Nithin.jpeg'
import Gregory from '../../images/Gregory.jpeg'
import Gayatri from '../../images/Gayatri.jpeg'
import Soniya from '../../images/Soniya.jpeg'
import Rosemary from '../../images/Rosemary.jpeg'
import Dia from '../../images/Dia.jpeg'
const People = () => {
  const peopleArray = [
    {
      id: 1,
      name: "Ahammed Ihzan",
      designation: "Chairperson",
      occupation: "3rd Year BSc Zoology, St Xavier's College Vaikom",
      email: "ahammedihzan79@gmail.com",
      img: Ihzan
    },
    {
      id: 3,
      name: "Georgy P Joseph",
      designation: "Vice Chairperson",
      occupation: "2nd Year MSc Zoology, Sacred Heart College Thevara",
      email: "georgypjoseph@gmail.com",
      img: Gregory
    },
    {
      id: 4,
      name: "Gayatri Suresh Nair",
      designation: "Executive director",
      occupation: "2nd Year BSc Zoology, NSS College Ottapalam",
      email: "igayatrisureshnair@gmail.com",
      img: Gayatri
    },
    {
      id: 2,
      name: "Nithin Nandakumar",
      designation: "Director of Operations",
      occupation: "MSc Botany Graduate, Maharajas College Ernakulam",
      email: "nthnnandakumar@gmail.com",
      img: Nithin
    },
    {
      id: 5,
      name: "K Soniya",
      designation: "Tresurer & Finance Officer",
      occupation: "MSc Zoology Graduate, Sree Narayana College Kannur",
      email: "soniyasuresh979@gmail.com",
      img: Soniya
    },
    {
      id: 7,
      name: "Dia H",
      designation: "Media and Creative Director",
      occupation: "3rd Year BSc Zoology, Mar Ivanios College Thiruvananthapuram",
      email: "diahydros@gmail.com",
      img: Dia
    },
    {
      id: 6,
      name: "Rosemary Raju",
      designation: "Program Director",
      occupation: "BSc Zoology Graduate, Kuriakose Elias College Mannanam",
      email: "rosemaryraju2005@gmail.com",
      img: Rosemary
    }
  ];
  return (
    <>
      <Navbar />
      <div className="people-page-container">
        <motion.div 
        className="people-banner"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="people-banner-title">Our Team</h1>
      </motion.div>
      <motion.div 
        className="people-grid"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.3 }
          }
        }}
      >
        {peopleArray.map(person => (
          <motion.div
            key={person.id}
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
            }}
          >
            <Peoplecard 
              name={person.name} 
              designation={person.designation} 
              img={person.img} 
              occupation={person.occupation}
              email={person.email}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
      <Footer />
    </>
  );
};

export default People;
