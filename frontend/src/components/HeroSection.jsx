import React from 'react';
import backgroundImage from '../assets/avare.jpg';
import { CategoryCarousel } from './CategoryCarousel';

const HeroSection = () => {
    return (
        <>
            <div className='relative text-center bg-white p-4 sm:p-6 md:p-8 lg:p-10 rounded-xl mx-4 md:mx-10 lg:mx-20 my-10'>
                <div className='flex flex-col gap-5 my-5 sm:my-8 md:my-10 relative'>
                    <div>
                        <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold'>
                            Descubra as melhores promoções de <br /> 
                            Avaré e aproveite <span className='text-[#0D5C63]'>Promoções incríveis!</span>
                        </h1>
                    </div>
                    <div>
                        <p className='text-sm sm:text-base md:text-lg text-gray-500'>
                            Economize e encontre ofertas exclusivas em nossa plataforma!
                        </p>
                    </div>
                </div>
                <CategoryCarousel />
            </div>

            <div
                className='absolute inset-0 z-[-1] h-screen mb-20'
                style={{
                    backgroundImage: `url(${backgroundImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center bottom',
                }}
            />
        </>
    );
}

export default HeroSection;
