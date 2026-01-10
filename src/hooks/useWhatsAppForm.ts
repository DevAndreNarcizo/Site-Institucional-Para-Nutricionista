import { useState, type FormEvent } from 'react';
import { siteData } from '../data/content';

interface FormData {
    name: string;
    email: string;
    phone: string;
    message: string;
}

interface FormStatus {
    type: 'idle' | 'success';
    message: string;
}

export const useWhatsAppForm = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        message: '',
    });

    const [status, setStatus] = useState<FormStatus>({
        type: 'idle',
        message: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        // Formatar mensagem para WhatsApp
        const mensagemWhatsApp = `🩺 *AGENDAMENTO DE CONSULTA*

👤 *Nome:* ${formData.name}
📧 *E-mail:* ${formData.email}
📱 *Telefone:* ${formData.phone}

💬 *Mensagem:*
${formData.message || 'Gostaria de agendar uma consulta'}`;

        // Construir link do WhatsApp
        const mensagemEncoded = encodeURIComponent(mensagemWhatsApp);
        const whatsappLink = `https://wa.me/${siteData.profissional.whatsapp}?text=${mensagemEncoded}`;

        // Abrir WhatsApp em nova aba
        window.open(whatsappLink, '_blank', 'noopener,noreferrer');

        // Feedback de sucesso
        setStatus({
            type: 'success',
            message: 'Redirecionando para o WhatsApp...',
        });

        // Reset form após 2 segundos
        setTimeout(() => {
            setFormData({
                name: '',
                email: '',
                phone: '',
                message: '',
            });
            setStatus({ type: 'idle', message: '' });
        }, 2000);
    };

    const resetStatus = () => {
        setStatus({ type: 'idle', message: '' });
    };

    return {
        formData,
        status,
        handleChange,
        handleSubmit,
        resetStatus,
    };
};
