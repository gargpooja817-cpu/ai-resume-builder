import "./Stats.css";
import { motion } from "framer-motion";

function Stats() {

    const stats = [
        {
            number: "500K+",
            title: "Resumes Created"
        },
        {
            number: "98%",
            title: "ATS Success Rate"
        },
        {
            number: "50+",
            title: "Premium Templates"
        },
        {
            number: "24/7",
            title: "AI Assistance"
        }
    ];

    return (

        <section className="stats">

            {
                stats.map((item,index)=>(

                    <motion.div

                    className="stat-card"

                    key={index}

                    initial={{opacity:0,y:40}}

                    whileInView={{opacity:1,y:0}}

                    transition={{delay:index*.15}}

                    viewport={{once:true}}

                    >

                        <h1>{item.number}</h1>

                        <p>{item.title}</p>

                    </motion.div>

                ))
            }

        </section>

    );

}

export default Stats;