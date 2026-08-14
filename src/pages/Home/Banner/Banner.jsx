// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// import required modules
import { Pagination, Navigation } from 'swiper/modules';

//css


///lottie react
import Lottie from "lottie-react";
import useAuth from '../../../hooks/useAuth';
import { NavLink } from 'react-router-dom';
import { MdArrowRightAlt } from 'react-icons/md';
import { GoHorizontalRule } from "react-icons/go";

import food from '../../../assets/images/food.jpeg'



const Banner = () => {

    const { theme } = useAuth();


    return (
        // <div className="">
        //     <Swiper
        //         slidesPerView={1}
        //         spaceBetween={30}
        //         loop={true}
        //         pagination={{
        //             clickable: true,
        //         }}
        //         navigation={true}
        //         modules={[Pagination, Navigation]}
        //         className="mySwiper"
        //     >
        //         <SwiperSlide>
        //             <div className={`hero min-h-screen ${theme == "synthwave" ? "bg-[#08142e]" : "bg-[#031848]"} hero-grid`}>
        //                 <div className="hero-content flex-col lg:flex-row-reverse items-center">
        //                     <div className='' data-aos="fade-left">
        //                         <Lottie animationData={laptopAnimation} loop={true} className='banner-pic' />
        //                     </div>
        //                     <div data-aos="fade-right">
        //                         <p className=".tags">Mirpur Cantonment · Est. 2022</p>
        //                         <h1 className="text-4xl md:text-5xl font-bold text-white">Discover New Events And Blogs From Here!</h1>
        //                         <p data-aos="fade-down" className="py-6 text-white">The homepage prominently displays featured events, trending activities, and new announcements, ensuring you never miss out on important updates.</p>
        //                         <button data-aos="fade-in" className="btn glass bg-[#4B70F5] hover:bg-transparent text-white"><a href="#about">Learn More</a></button>
        //                     </div>
        //                 </div>
        //             </div>

        //         </SwiperSlide>

        //     </Swiper>
        // </div>

        <div className='lg:min-h-screen hero-grid pt-5 lg:pt-10 hero-grid pb-0 md:pb-5 lg:pb-5 bg-[#f5eedf]'>
            <div className='container mx-auto'>
                <div>
                    <div className='grid md:grid-cols-12 gap-3'>
                        <div className='flex-1 col-span-5'>
                            <p className="tags text-[11px] pt-16 text-[#b58c36] flex items-center uppercase gap-2 px-8 md:px-10 lg:px-0" data-aos="fade-in" data-aos-duration="500"><GoHorizontalRule className='scale-x-150' /> Meal Lounge — Since 2026</p>

                            <div className='pt-6 leading-none pl-8 md:pl-10 lg:pl-0'>
                                {/* <h1 className='text-6xl md:text-[4rem] lg:text-[3rem] text-white leading-none' data-aos="slide-up" data-aos-duration="500">An evening menu,</h1>
                                <h1 className='text-6xl md:text-[4rem] lg:text-[3rem] text-[#30c3b6] leading-none' data-aos="slide-up" data-aos-duration="800">plated for the way you</h1>
                                <h1 className='text-6xl md:text-[4rem] lg:text-[3rem] text-[#30c3b6] leading-none bg-gradient-to-r from-[#0f82c0] to-[#cc00b8] bg-clip-text text-transparent' data-aos="slide-up" data-aos-duration="1100">actually eat..</h1> */}
                                <h1 className='text-4xl md:text-[3rem] lg:text-[4rem] leading-none'>
                                    An evening menu, <span className='italic text-[#c79a3b]'>plated</span> for the way you actually eat.
                                </h1>
                            </div>

                            <p className='pt-6 px-8 md:px-10 lg:px-0' data-aos="fade-up" data-aos-duration="1200">MCPIC is dedicated to fostering a community of innovative thinkers, tech enthusiasts, and future leaders in information technology and computer science.</p>


                            <div className='pt-6 pl-8 md:pl-10 lg:pl-0'>
                                <NavLink to={""} className="btn rounded-full text-sm font-semibold md:mr-5 px-5  bg-[#c79a3b] text-[#080f0e] text-[0.75rem] hover:bg-yellow-400 hover: transition-all ease-in-out duration-500" data-aos="slide-up" data-aos-duration="1400">View Tonight's Menu <MdArrowRightAlt className='text-lg cursor-pointer' /> </NavLink>

                                <NavLink to={""} className="btn rounded-full text-sm font-semibold md:mr-5 px-5  bg-[#f5eedf] text-[#080f0e] text-[0.75rem] hover:bg-yellow-400 hover: transition-all ease-in-out duration-500" data-aos="slide-up" data-aos-duration="1400">Request Catering <MdArrowRightAlt className='text-lg cursor-pointer' /> </NavLink>
                            </div>
                        </div>

                        <div className='col-span-2'></div>

                        {/* second div */}
                        <div className='flex col-span-5 justify-center items-center pt-10 md:pt-0 lg:pt-0 pr-0 md:pr-8 lg:pr-0'>
                            <div>
                                <img src={food} className="w-full shadow-xl rounded-xl" alt="" />


                                {/* <div class="hero-tag">
                                    <div class="num">4.9</div>
                                    <div>
                                        <div class="stars">★★★★★</div>
                                        <div class="label">2,300+ ORDERS</div>
                                    </div>
                                </div> */}

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banner