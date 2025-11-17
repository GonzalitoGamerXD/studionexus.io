// Script para interactividad de Studio Nexus

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll para los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Efecto hover en botones
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Evento de click para botones de CTA
    const ctaButtons = document.querySelectorAll('.btn-primary');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('CTA clicked');
            // Aquí puedes agregar lógica para abrir un modal o redirigir
        });
    });

    // Chatbot Nexus AI
    const chatbotWidget = document.getElementById('chatbotWidget');
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotPanel = document.getElementById('chatbotPanel');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotForm = document.getElementById('chatbotForm');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const suggestionButtons = document.querySelectorAll('.chatbot-pill[data-question]');
    let isChatOpen = false;
    let typingNode = null;

    if (chatbotWidget) {
        const knowledgeBase = [
            {
                keywords: ['costo', 'costos', 'precio', 'cuanto', 'valor', 'inversion', 'presupuesto'],
                answer: 'Creamos propuestas a medida según el alcance y la velocidad que necesites. Los proyectos completos arrancan en USD 1200 e incluyen UX, desarrollo, IA y automatizaciones listas para lanzar en 2 semanas.'
            },
            {
                keywords: ['abonar', 'pago', 'pagos', 'pagar', 'metodo', 'forma', 'financiar'],
                answer: 'Podés abonar con transferencia, tarjeta o USDT. Dividimos el proyecto en hitos (50% kickoff, 30% build y 20% go-live) para que siempre tengas claridad sobre qué se entrega.'
            },
            {
                keywords: ['beneficio', 'beneficios', 'diferencial', 'valor', 'servicio'],
                answer: 'Nos encargamos de la estrategia, diseño y desarrollo con IA generativa integrada. Recibís un panel para editar contenido, automatizaciones para leads y soporte en la optimización de métricas.'
            },
            {
                keywords: ['tiempo', 'plazo', 'entrega', 'lanzamiento', 'demora'],
                answer: 'Trabajamos en sprints bien definidos: inmersión y prototipo en la primer semana, build + QA en la segunda y lanzamiento con entrenamiento en tu panel inteligente.'
            },
            {
                keywords: ['soporte', 'mantenimiento', 'acompanamiento', 'seguimiento'],
                answer: 'Incluimos soporte posterior al lanzamiento, monitoreo de métricas clave y optimizaciones mensuales para que tu web siga convirtiendo.'
            },
            {
                keywords: ['ia', 'inteligencia artificial', 'automatizacion'],
                answer: 'Nexus AI te entrega prompts curados, bots para nutrir leads y contenido dinámico que se actualiza con tus datos. Todo queda documentado en tu panel.'
            }
        ];

        const fallbackResponses = [
            'Puedo ayudarte con costos, formas de pago, tiempos de entrega, beneficios y cómo integramos IA. Contame un poco más y te respondo.',
            'Si querés podemos coordinar una llamada express para revisar tu proyecto y darte un roadmap en minutos.',
            'Tenés dudas sobre integraciones, copy o automatizaciones? Estoy listo para ayudarte.'
        ];

        const updateAccessibility = () => {
            if (chatbotPanel) {
                chatbotPanel.setAttribute('aria-hidden', (!isChatOpen).toString());
            }
            if (chatbotToggle) {
                chatbotToggle.setAttribute('aria-expanded', isChatOpen.toString());
            }
        };

        const toggleChat = (forceState) => {
            if (typeof forceState === 'boolean') {
                isChatOpen = forceState;
            } else {
                isChatOpen = !isChatOpen;
            }
            chatbotWidget.classList.toggle('is-open', isChatOpen);
            updateAccessibility();

            if (isChatOpen && chatbotInput) {
                chatbotInput.focus();
            }
        };

        const appendMessage = (text, sender = 'bot') => {
            if (!chatbotMessages) return;
            const wrapper = document.createElement('div');
            wrapper.className = `chatbot-message ${sender}`;
            const bubble = document.createElement('p');
            bubble.textContent = text;
            wrapper.appendChild(bubble);
            chatbotMessages.appendChild(wrapper);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        };

        const showTypingIndicator = () => {
            if (!chatbotMessages) return;
            removeTypingIndicator();
            typingNode = document.createElement('div');
            typingNode.className = 'chatbot-message bot typing';
            typingNode.innerHTML = '<span></span><span></span><span></span>';
            chatbotMessages.appendChild(typingNode);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        };

        const removeTypingIndicator = () => {
            if (typingNode && typingNode.parentNode) {
                typingNode.parentNode.removeChild(typingNode);
            }
            typingNode = null;
        };

        const getAIResponse = (message) => {
            const normalized = message.toLowerCase();
            const match = knowledgeBase.find(item =>
                item.keywords.some(keyword => normalized.includes(keyword))
            );

            if (match) {
                return match.answer;
            }

            if (/(hola|buenas|buenos|saludo|hey)/.test(normalized)) {
                return '¡Hola! Soy Nexus AI. Puedo contarte sobre planes, pagos, beneficios y el proceso para lanzar tu web con IA.';
            }

            return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
        };

        const handleUserMessage = (text) => {
            if (!text) return;
            appendMessage(text, 'user');
            showTypingIndicator();

            const delay = 900 + Math.floor(Math.random() * 900);
            setTimeout(() => {
                const reply = getAIResponse(text);
                removeTypingIndicator();
                appendMessage(reply, 'bot');
            }, delay);
        };

        chatbotToggle?.addEventListener('click', () => toggleChat());
        chatbotClose?.addEventListener('click', () => toggleChat(false));

        chatbotForm?.addEventListener('submit', function(e) {
            e.preventDefault();
            const value = chatbotInput?.value.trim();
            if (!value) return;
            handleUserMessage(value);
            chatbotInput.value = '';
        });

        suggestionButtons.forEach(button => {
            button.addEventListener('click', () => {
                const question = button.getAttribute('data-question');
                if (!question) return;
                toggleChat(true);
                handleUserMessage(question);
            });
        });

        setTimeout(() => {
            appendMessage('Hola, soy Nexus AI. Preguntame sobre costos, formas de pago, beneficios o el proceso y te respondo al instante.');
        }, 500);
    }
});
