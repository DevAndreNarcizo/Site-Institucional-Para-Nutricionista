import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { siteData } from '../data/content';

const WhatsAppButton = () => {
    const { profissional } = siteData;

    const mensagemPadrao = encodeURIComponent(
        `Olá! Gostaria de agendar uma consulta nutricional com a ${profissional.nome}.`
    );

    const whatsappLink = `https://wa.me/${profissional.whatsapp}?text=${mensagemPadrao}`;

    return (
        <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
            className="fixed bottom-6 right-6 z-50 group"
            aria-label="Fale conosco no WhatsApp"
        >
            <div className="relative">
                {/* Pulse Animation */}
                <div className="absolute inset-0 bg-green-500 rounded-full animate-pulse-slow opacity-75" />

                {/* Button */}
                <div className="relative bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform group-hover:scale-110">
                    <MessageCircle className="w-7 h-7" />
                </div>

                {/* Tooltip */}
                <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    Fale conosco no WhatsApp
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full border-8 border-transparent border-l-gray-900" />
                </div>
            </div>
        </motion.a>
    );
};

export default WhatsAppButton;
