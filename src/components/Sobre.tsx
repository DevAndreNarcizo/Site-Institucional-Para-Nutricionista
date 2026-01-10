import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { siteData } from '../data/content';

const Sobre = () => {
    const { sobre, profissional } = siteData;

    return (
        <section className="py-20 bg-white">
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="/rayssa-profile.jpg"
                                alt="Rayssa Narcizo - Nutricionista"
                                className="w-full h-full object-cover aspect-[4/5]"
                            />
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent-500 rounded-full opacity-30 blur-3xl" />
                        <div className="absolute -top-6 -left-6 w-40 h-40 bg-primary-400 rounded-full opacity-20 blur-3xl" />
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block mb-4 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                            Sobre Mim
                        </div>

                        <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
                            {profissional.nome}
                        </h2>

                        <div className="prose prose-lg max-w-none mb-8">
                            {sobre.texto.split('\n\n').map((paragrafo, index) => (
                                <p key={index} className="text-gray-600 leading-relaxed mb-4">
                                    {paragrafo}
                                </p>
                            ))}
                        </div>

                        {/* Formação */}
                        <div className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-2xl border border-primary-100">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-primary-600 p-2 rounded-lg">
                                    <GraduationCap className="w-5 h-5 text-white" />
                                </div>
                                <h3 className="text-xl font-display font-bold text-gray-900">
                                    Formação e Certificações
                                </h3>
                            </div>

                            <ul className="space-y-3">
                                {sobre.formacao.map((item, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <Award className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                                        <span className="text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Sobre;
