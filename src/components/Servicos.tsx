import { motion } from 'framer-motion';
import { Stethoscope, Utensils, Dumbbell, Video, ArrowRight } from 'lucide-react';
import { siteData } from '../data/content';

const iconMap = {
    Stethoscope,
    Utensils,
    Dumbbell,
    Video,
};

const Servicos = () => {
    const { servicos } = siteData;

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-primary-50">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
                        Serviços Oferecidos
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Soluções personalizadas para cada etapa da sua jornada de saúde
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {servicos.map((servico, index) => {
                        const Icon = iconMap[servico.icone as keyof typeof iconMap];

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                className="group bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                            >
                                {/* Icon */}
                                <div className="mb-4">
                                    <div className="inline-flex p-3 bg-primary-100 rounded-xl group-hover:bg-primary-600 transition-colors duration-300">
                                        <Icon className="w-7 h-7 text-primary-600 group-hover:text-white transition-colors duration-300" />
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-display font-bold text-gray-900 mb-3">
                                    {servico.titulo}
                                </h3>
                                <p className="text-gray-600 mb-4 leading-relaxed">
                                    {servico.descricao}
                                </p>

                                {/* CTA Link */}
                                <button className="inline-flex items-center gap-2 text-primary-600 font-semibold group-hover:gap-3 transition-all duration-300">
                                    Saiba Mais
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Servicos;
