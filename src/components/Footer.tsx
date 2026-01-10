import { MapPin, Phone, Mail, Clock, Instagram, Heart } from 'lucide-react';
import { siteData } from '../data/content';

const Footer = () => {
    const { profissional, horarioAtendimento } = siteData;

    return (
        <footer className="bg-gray-900 text-white">
            <div className="container-custom py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-display font-bold mb-4">
                            {profissional.nome}
                        </h3>
                        <p className="text-gray-400 mb-4">
                            {profissional.titulo} especializada em transformar vidas através da nutrição personalizada.
                        </p>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                            <Heart className="w-4 h-4 text-primary-500" />
                            <span>{profissional.crn}</span>
                        </div>
                    </div>

                    {/* Contato */}
                    <div>
                        <h4 className="text-lg font-display font-bold mb-4">Contato</h4>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href={`tel:${profissional.whatsapp}`}
                                    className="flex items-center gap-3 text-gray-400 hover:text-primary-400 transition-colors"
                                >
                                    <Phone className="w-5 h-5" />
                                    <span>{profissional.whatsappFormatado}</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`mailto:${profissional.email}`}
                                    className="flex items-center gap-3 text-gray-400 hover:text-primary-400 transition-colors"
                                >
                                    <Mail className="w-5 h-5" />
                                    <span>{profissional.email}</span>
                                </a>
                            </li>
                            <li>
                                <div className="flex items-center gap-3 text-gray-400">
                                    <MapPin className="w-5 h-5" />
                                    <span>{profissional.endereco}</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Horário de Atendimento */}
                    <div>
                        <h4 className="text-lg font-display font-bold mb-4 flex items-center gap-2">
                            <Clock className="w-5 h-5" />
                            Horário de Atendimento
                        </h4>
                        <ul className="space-y-2 text-sm">
                            <li className="flex justify-between text-gray-400">
                                <span>Terça a Sábado:</span>
                                <span className="font-semibold text-primary-400">{horarioAtendimento.terca}</span>
                            </li>
                            <li className="flex justify-between text-gray-400">
                                <span>Segunda e Domingo:</span>
                                <span className="font-semibold text-white">Fechado</span>
                            </li>
                        </ul>
                    </div>

                    {/* Redes Sociais */}
                    <div>
                        <h4 className="text-lg font-display font-bold mb-4">Redes Sociais</h4>
                        <div className="space-y-3">
                            <a
                                href={profissional.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-gray-400 hover:text-primary-400 transition-colors group"
                            >
                                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-primary-600 transition-colors">
                                    <Instagram className="w-5 h-5" />
                                </div>
                                <span>@nutrirayssanarcizo</span>
                            </a>
                        </div>

                        <div className="mt-6 p-4 bg-gray-800 rounded-xl">
                            <p className="text-sm text-gray-400 mb-2">Especialidades:</p>
                            <div className="flex flex-wrap gap-2">
                                {profissional.especialidades.map((esp, index) => (
                                    <span
                                        key={index}
                                        className="text-xs bg-primary-600 text-white px-2 py-1 rounded-full"
                                    >
                                        {esp}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="container-custom py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                        <p>
                            © {new Date().getFullYear()} {profissional.nome}. Todos os direitos reservados.
                        </p>
                        <p>
                            Desenvolvido por{' '}
                            <a
                                href="https://dev-andrenarcizo.netlify.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary-400 hover:text-primary-300 transition-colors"
                            >
                                André Narcizo
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
