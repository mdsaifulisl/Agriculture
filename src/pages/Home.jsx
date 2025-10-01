import Farming from "../components/Farming"
import Information from "../components/Information"
import Contact from "./Contact"
const Home = () => {
    return (
        <>
           <div className="hero ">
            <div className="container">
                <div className="hero_contant text-center">
                    <h1>Stop food loss and waste.</h1>
                    <p>Food loss and waste is a global challenge that affects millions of people and the planet. It is estimated that one-third of the world's food production is lost or wasted each year, which is equivalent to 1.3 billion tons of food. This loss and waste not only wastes resources, but also has a significant impact on the environment and the economy.</p>
                    <button>Read More</button>
                </div>
            </div>
           </div>
           {/* Farming Guides */}
           <div className="home_farming">
           <Farming />
           </div>
           {/* Farming Guides End */}
           {/* Information */}
           <div className="home_information">
           <Information />
           </div>
           {/* Information End */}

           <div className="home_contact">
           <Contact />
           </div>
        </>
    )
}

export default Home