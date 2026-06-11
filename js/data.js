// ============================================
// MODULE: DATA - Gestión de datos y CRUD
// ============================================

class CurriculumData {
    constructor() {
        this.storageKey = 'curriculumData';
        this.initializeData();
    }

    // Inicializar datos por defecto
    initializeData() {
        if (!this.getData()) {
            const defaultData = {
                perfil: {
                    nombre: "Luis Carlos Rodríguez",
                    ubicacion: "Bogotá, Colombia",
                    email: "luoffice@protonmail.com",
                    linkedin: "https://www.linkedin.com/in/lucaro-1111-/",
                    habilidades: "Servicios Profesionales | Experiencia del Cliente | Back Office | Análisis de Datos | Desarrollo Software | IA Prompting | Metodologías Ágiles | Power BI - Excel"
                },
                educacion: [
                    { id: 1, institucion: "SENA", titulo: "Tecnólogo en Análisis & Desarrollo Software", años: "2025 - 2027" },
                    { id: 2, institucion: "Universidad de San Buenaventura", titulo: "Diplomado en Análisis de Datos", años: "2023" },
                    { id: 3, institucion: "SENA", titulo: "Técnico Bilingüe en BPO", años: "2019 - 2021" }
                ],
                experiencia: [
                    { id: 1, empresa: "NERDTEAM", cargo: "Tax Operations Specialist", descripcion: "Gestión de incorporación de clientes, formularios fiscales (1065, 1120/5472), informes anuales y soporte técnico sobre IRS." },
                    { id: 2, empresa: "CLARO INSURANCE", cargo: "Contract Specialist", descripcion: "Gestión de contratos en Salesforce, comunicación con aseguradoras y proyectos internos en Click-Up." },
                    { id: 3, empresa: "ITERUM CONNECTIONS", cargo: "Bilingual Back-Office", descripcion: "Atención a clientes de Perry Ellis International, gestión de pedidos y uso de Shopify y Kustomer CRM." },
                    { id: 4, empresa: "ATENTO", cargo: "Bilingual Back-Office", descripcion: "Soporte en Meta Business Suite y escalamiento de casos a soporte especializado." },
                    { id: 5, empresa: "SONDA", cargo: "Help-Desk Analyst", descripcion: "Resolución de incidencias para Walmart Company usando Service Now y Jira." },
                    { id: 6, empresa: "MOZZART BET", cargo: "Soporte Mesa Ayuda", descripcion: "Atención al cliente, supervisión de la web y gestión de tickets en Jira." }
                ]
            };
            this.saveData(defaultData);
        }
    }

    // READ - Obtener todos los datos
    getData() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : null;
    }

    // READ - Obtener perfil
    getPerfil() {
        const data = this.getData();
        return data ? data.perfil : null;
    }

    // READ - Obtener educación
    getEducacion() {
        const data = this.getData();
        return data ? data.educacion : [];
    }

    // READ - Obtener experiencia
    getExperiencia() {
        const data = this.getData();
        return data ? data.experiencia : [];
    }

    // CREATE - Agregar educación
    crearEducacion(institucion, titulo, años) {
        const data = this.getData();
        const newId = Math.max(...data.educacion.map(e => e.id), 0) + 1;
        data.educacion.push({ id: newId, institucion, titulo, años });
        this.saveData(data);
        return newId;
    }

    // CREATE - Agregar experiencia
    crearExperiencia(empresa, cargo, descripcion) {
        const data = this.getData();
        const newId = Math.max(...data.experiencia.map(e => e.id), 0) + 1;
        data.experiencia.push({ id: newId, empresa, cargo, descripcion });
        this.saveData(data);
        return newId;
    }

    // UPDATE - Actualizar perfil
    actualizarPerfil(perfil) {
        const data = this.getData();
        data.perfil = { ...data.perfil, ...perfil };
        this.saveData(data);
    }

    // UPDATE - Actualizar educación
    actualizarEducacion(id, institucion, titulo, años) {
        const data = this.getData();
        const item = data.educacion.find(e => e.id === id);
        if (item) {
            item.institucion = institucion;
            item.titulo = titulo;
            item.años = años;
            this.saveData(data);
        }
    }

    // UPDATE - Actualizar experiencia
    actualizarExperiencia(id, empresa, cargo, descripcion) {
        const data = this.getData();
        const item = data.experiencia.find(e => e.id === id);
        if (item) {
            item.empresa = empresa;
            item.cargo = cargo;
            item.descripcion = descripcion;
            this.saveData(data);
        }
    }

    // DELETE - Eliminar educación
    eliminarEducacion(id) {
        const data = this.getData();
        data.educacion = data.educacion.filter(e => e.id !== id);
        this.saveData(data);
    }

    // DELETE - Eliminar experiencia
    eliminarExperiencia(id) {
        const data = this.getData();
        data.experiencia = data.experiencia.filter(e => e.id !== id);
        this.saveData(data);
    }

    // SAVE - Guardar datos en localStorage
    saveData(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    // RESET - Reiniciar datos por defecto
    resetData() {
        localStorage.removeItem(this.storageKey);
        this.initializeData();
    }
}

// Exportar instancia única (Singleton)
const curriculumData = new CurriculumData();
