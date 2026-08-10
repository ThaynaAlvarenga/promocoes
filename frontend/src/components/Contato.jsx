import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import Navbar from './shared/Navbar';
import Footer from './shared/Footer';

const Contato = () => {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            <Navbar />
            <div className="flex-1 container mx-auto py-12 px-6 lg:px-20">
                <h1 className="text-3xl lg:text-5xl font-bold text-center text-gray-900 mb-12">
                    Entre em Contato Conosco
                </h1>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
                    <div className="flex-1 bg-white shadow-lg rounded-lg p-6 lg:p-12">
                        <h2 className="text-xl font-semibold text-gray-800 mb-6">
                            Deixe-nos uma mensagem
                        </h2>
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                    Nome
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    className="mt-1 p-3 block w-full rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    placeholder="Seu Nome"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="mt-1 p-3 block w-full rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    placeholder="Seu Email"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                                    Mensagem
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="4"
                                    className="mt-1 p-3 block w-full rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    placeholder="Sua Mensagem"
                                ></textarea>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="w-full bg-[#0D5C63] text-white py-3 px-6 rounded-full text-lg font-semibold hover:bg-[#44A1A0] transition duration-200"
                                >
                                    Enviar
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="flex-1 bg-white shadow-lg rounded-lg p-6 lg:p-12 space-y-8">
                        <h2 className="text-xl font-semibold text-gray-800 mb-6">Nossas Informações</h2>
                        <div className="space-y-4">
                            <div className="flex items-center">
                                <Mail className="h-6 w-6 text-gray-500 mr-4" />
                                <span className="text-lg text-gray-700">contato@empresa.com</span>
                            </div>
                            <div className="flex items-center">
                                <Phone className="h-6 w-6 text-gray-500 mr-4" />
                                <span className="text-lg text-gray-700">+55 (11) 1234-5678</span>
                            </div>
                            <div className="flex items-center">
                                <MapPin className="h-6 w-6 text-gray-500 mr-4" />
                                <span className="text-lg text-gray-700">Rua Exemplo, 123, São Paulo - SP</span>
                            </div>
                        </div>

                        <div className="w-full h-64 rounded-lg overflow-hidden">
                            <iframe
                                title="Localização da Empresa"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.5467418726784!2d-46.70395008502186!3d-23.588216584671775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce572755f3c171%3A0x19b227d8e0b7d8f6!2sAv.%20Paulista%2C%20157%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001311-000%2C%20Brazil!5e0!3m2!1sen!2sus!4v1618895589075!5m2!1sen!2sus"
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                allowFullScreen=""
                                aria-hidden="false"
                                tabIndex="0"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Contato;
