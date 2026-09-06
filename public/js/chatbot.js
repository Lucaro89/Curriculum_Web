(function () {
    const toggle = document.getElementById('chat-toggle');
    const chat = document.getElementById('project-chat');
    const close = document.getElementById('chat-close');
    const messages = document.getElementById('chat-messages');
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-input');
    const suggestions = document.querySelectorAll('[data-question]');

    if (!toggle || !chat || !close || !messages || !form || !input) return;

    const answers = [
        {
            keywords: ['objetivo', 'propósito'],
            answer: 'El objetivo es presentar un currículo web interactivo y practicar un flujo completo con HTML, CSS, JavaScript, Node.js, Express y React.'
        },
        {
            keywords: ['tecnología', 'tecnologias', 'tecnologías', 'stack'],
            answer: 'El frontend usa HTML, CSS y JavaScript, con React para componentes dinámicos. El backend está preparado con Node.js y Express.'
        },
        {
            keywords: ['login', 'iniciar', 'sesión', 'sesion', 'contraseña', 'contraseña'],
            answer: 'En la demo puedes iniciar con usuario@ejemplo.com y la contraseña 012345. El asistente está disponible desde esta pantalla.'
        },
        {
            keywords: ['funciones', 'crud', 'currículo', 'curriculo', 'perfil'],
            answer: 'Después de entrar puedes consultar el perfil, la educación, la experiencia y el contacto del currículo. El proyecto también incluye operaciones CRUD.'
        },
        {
            keywords: ['contacto', 'ayuda', 'soporte'],
            answer: 'Puedes revisar la sección Contacto después de iniciar sesión. Para volver a preguntar, escribe otra duda o usa uno de los botones rápidos.'
        }
    ];

    function normalize(text) {
        return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function getAnswer(question) {
        const normalizedQuestion = normalize(question);
        const match = answers.find((item) => item.keywords.some((keyword) => normalizedQuestion.includes(normalize(keyword))));
        return match ? match.answer : 'Todavía no tengo esa respuesta. Prueba con objetivo, tecnologías, login, funciones o contacto.';
    }

    function addMessage(text, type) {
        const message = document.createElement('p');
        message.className = `chat-message chat-message--${type}`;
        message.textContent = text;
        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    function openChat() {
        chat.classList.add('is-open');
        chat.setAttribute('aria-hidden', 'false');
        toggle.setAttribute('aria-expanded', 'true');
        input.focus();
    }

    function closeChat() {
        chat.classList.remove('is-open');
        chat.setAttribute('aria-hidden', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
    }

    function sendMessage(question) {
        const cleanQuestion = question.trim();
        if (!cleanQuestion) return;

        addMessage(cleanQuestion, 'user');
        input.value = '';
        window.setTimeout(() => addMessage(getAnswer(cleanQuestion), 'bot'), 250);
    }

    addMessage('Hola. Soy el asistente del proyecto. ¿Qué te gustaría conocer?', 'bot');
    toggle.addEventListener('click', openChat);
    close.addEventListener('click', closeChat);
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        sendMessage(input.value);
    });
    suggestions.forEach((button) => button.addEventListener('click', () => sendMessage(button.dataset.question)));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && chat.classList.contains('is-open')) closeChat();
    });

    window.projectChat = { getAnswer };
})();