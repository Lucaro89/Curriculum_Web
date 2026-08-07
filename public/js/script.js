/*FUNCIONES PARA MODIFICAR EL CONTENIDO DE LAS ETIQUETAS Y COMPONENTES DE LA PÁGINA WEB*/



/* Función para modificar el contenedor del Contacto */
function modificarContacto() {
    const header = document.createElement('header');
    header.id = "Contacto";
    
    const h1 = document.createElement('h1');
    h1.textContent = "Luis Carlos Rodríguez";
    
    const p1 = document.createElement('p');
    p1.textContent = "📍Bogotá, Colombia | 📧Email: luoffice@protonmail.com |";
    
    const p2 = document.createElement('p');
    const link = document.createElement('a');
    link.href = "https://www.linkedin.com/in/lucaro-1111-/";
    link.target = "_blank";
    link.style.color = "white";
    link.style.fontWeight = "bold";
    link.textContent = "➡️LinkedIn⬅️";
    p2.appendChild(link);
    
    header.appendChild(h1);
    header.appendChild(p1);
    header.appendChild(p2);
    
    return header;
}

/* Función para modificar el contenedor del Perfil */
function modificarPerfil() {
    const section = document.createElement('section');
    section.id = "Perfil";
    
    const h2 = document.createElement('h2');
    h2.textContent = "Perfil";
    
    const p = document.createElement('p');
    p.innerHTML = "Servicios Profesionales | Experiencia del Cliente | Back Office | Análisis de Datos | Desarrollo Software | IA Prompting | Metodologías Ágiles | Power BI - Excel";
    
    section.appendChild(h2);
    section.appendChild(p);
    
    return section;
}

/* Función para modificar el contenedor de Educación */
function modificarEducacion() {
    const section = document.createElement('section');
    section.id = "Educación";
    
    const h2 = document.createElement('h2');
    h2.textContent = "Educación";
    
    const ul = document.createElement('ul');
    ul.className = "info";
    
    const items = [
        "SENA: Tecnólogo en Análisis & Desarrollo Software (2025 - 2027)",
        "Universidad de San Buenaventura: Diplomado en Análisis de Datos (2023)",
        "SENA: Técnico Bilingüe en BPO (2019 - 2021)"
    ];
    
    items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
    });
    
    section.appendChild(h2);
    section.appendChild(ul);
    
    return section;
}

/* Función para modificar el contenedor de Experiencia Laboral*/
function modificarExperienciaLaboral() {
    const section = document.createElement('section');
    section.id = "Experiencia Laboral";
    
    const h2 = document.createElement('h2');
    h2.textContent = "Experiencia Laboral";
    
    const summaryP = document.createElement('p');
    summaryP.innerHTML = "Servicio al Cliente - 3 años | Back Office - 2 años | Análisis de Datos - 1 año | Desarrollo de Software - 6 meses";
    
    section.appendChild(h2);
    section.appendChild(summaryP);
    
    const jobs = [
        { company: "NERDTEAM", position: "Tax Operations Specialist", desc: "Gestión de incorporación de clientes, formularios fiscales (1065, 1120/5472), informes anuales y soporte técnico sobre IRS." },
        { company: "CLARO INSURANCE", position: "Contract Specialist", desc: "Gestión de contratos en Salesforce, comunicación con aseguradoras y proyectos internos en Click-Up." },
        { company: "ITERUM CONNECTIONS", position: "Bilingual Back-Office", desc: "Atención a clientes de Perry Ellis International, gestión de pedidos y uso de Shopify y Kustomer CRM." },
        { company: "ATENTO", position: "Bilingual Back-Office", desc: "Soporte en Meta Business Suite y escalamiento de casos a soporte especializado." },
        { company: "SONDA", position: "Help-Desk Analyst", desc: "Resolución de incidencias para Walmart Company usando Service Now y Jira." },
        { company: "MOZZART BET", position: "Soporte Mesa Ayuda", desc: "Atención al cliente, supervisión de la web y gestión de tickets en Jira." }
    ];
    
    jobs.forEach(job => {
        const jobDiv = document.createElement('div');
        jobDiv.className = "job";
        
        const h3 = document.createElement('h3');
        h3.textContent = `${job.company} - ${job.position}`;
        
        const p = document.createElement('p');
        p.textContent = job.desc;
        
        jobDiv.appendChild(h3);
        jobDiv.appendChild(p);
        section.appendChild(jobDiv);
    });
    
    return section;
}

/* Función principal para renderizar todo el contenido */
function renderizarContenido() {
    const app = document.getElementById('app');
    
    if (!app) {
        console.error('Contenedor #app no encontrado');
        return;
    }
    
    // Limpiar contenido existente
    app.innerHTML = '';
    
    // Renderizar todas las secciones
    app.appendChild(modificarContacto());
    app.appendChild(modificarPerfil());
    app.appendChild(modificarEducacion());
    app.appendChild(modificarExperienciaLaboral());
}

// Exportar funciones para uso externo
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        modificarContacto,
        modificarPerfil,
        modificarEducacion,
        modificarExperienciaLaboral,
        renderizarContenido
    };
}
