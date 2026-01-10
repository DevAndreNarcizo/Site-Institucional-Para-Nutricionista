import { motion } from 'framer-motion';
import { Heart, BookOpen, MessageCircle, TrendingUp } from 'lucide-react';
import { siteData } from '../data/content';

const iconMap = {
    Heart,
    BookOpen,
    MessageCircle,
    TrendingUp,
};

const Diferenciais = () => {
    const { diferenciais } = siteData;

    return (
        <section className="py-20 bg-white">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
                        Por que Escolher meu Atendimento?
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Uma abordagem única que combina ciência, empatia e resultados comprovados
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {diferenciais.map((diferencial, index) => {
                        const Icon = iconMap[diferencial.icone as keyof typeof iconMap];

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                className="group relative bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl hover:shadow-xl transition-all duration-300 border border-primary-100 hover:border-primary-300"
                            >
                                {/* Icon */}
                                <div className="mb-6 inline-block">
                                    <div className="bg-primary-600 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-display font-bold text-gray-900 mb-3">
                                    {diferencial.titulo}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {diferencial.descricao}
                                </p>

                                {/* Decorative Element */}
                                <div className="absolute top-0 right-0 w-20 h-20 bg-primary-200 rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-300" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Diferenciais;
