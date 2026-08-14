import Lottie from "lottie-react";
import mealsAnimation from "../../../assets/meals-animation.json";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";

const AboutUs = () => {
    return (
        <section className="bg-[#f5eedf]">
            <div className="container mx-auto py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                    <div className="flex justify-center" data-aos="zoom-in" data-aos-delay="100">
                        <Lottie animationData={mealsAnimation} className="w-[50%]" loop={true} />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="300">
                        <SectionTitle subtitle={'About Us'} title={"Culinary excellence, served with intention."} desc={"Nestled in the heart of the city, Meal Lounge is built around one idea: a memorable meal shouldn't require a memorable effort. Every dish is cooked to order by our kitchen and finished the way a good restaurant would — warm plates, honest ingredients, and a menu that changes with the season."} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutUs