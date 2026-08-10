import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t border-t-gray-200 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-gray-600 mt-1">© 2024 Promoções Avaré. Todos os direitos reservados.</p>
          </div>

          <div className="mt-4 md:mt-0">
            <p className="text-sm text-gray-600">Desenvolvido por Thayna Nunes</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
