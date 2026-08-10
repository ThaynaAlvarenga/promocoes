import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "./ui/button";
import { FaTshirt, FaTag, FaShoePrints, FaMobileAlt, FaGift, FaCouch, FaWrench } from "react-icons/fa"; // Exemplo de ícones

const categoryIcons = {
    "Roupas": <FaTshirt />,
    "Acessórios": <FaTag />,
    "Calçados": <FaShoePrints />,
    "Eletrônicos": <FaMobileAlt />,
    "Produtos de beleza": <FaGift />,
    "Decoração": <FaCouch />,
    "Serviços locais": <FaWrench />   
};

export function CategoryCarousel() {
    const navigate = useNavigate();
    return (
        <Carousel className="w-full max-w-screen-lg mx-auto">
            <CarouselContent>
                {Object.entries(categoryIcons).map(([item, icon], index) => (
                    <CarouselItem key={index} className="flex justify-center items-center p-4 md:basis-1/2 lg:basis-1/4">
                        <Button
                            onClick={() => navigate(`/produtos`)} 
                            variant="outline"
                            className="flex items-center gap-2 rounded-full py-2 px-4 text-sm md:text-base font-semibold"
                        >
                            {icon}
                            <span>{item}</span>
                        </Button>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-0 top-1/2 transform -translate-y-1/2" />
            <CarouselNext className="absolute right-0 top-1/2 transform -translate-y-1/2" />
        </Carousel>
    );
}
