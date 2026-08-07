const fs = require('fs');
const path = require('path');

// Datos iniciales del currículo. Aquí se guarda la información que luego podrá consultarse o editarse.
const defaultData = {
  perfil: {
    nombre: 'Luis Carlos Rodríguez',
    ubicacion: 'Bogotá, Colombia',
    email: 'luoffice@protonmail.com',
    linkedin: 'https://www.linkedin.com/in/lucaro-1111-/',
    habilidades: 'Servicios Profesionales | Experiencia del Cliente | Back Office | Análisis de Datos | Desarrollo Software | IA Prompting | Metodologías Ágiles | Power BI - Excel'
  },
  educacion: [
    { id: 1, institucion: 'SENA', titulo: 'Tecnólogo en Análisis & Desarrollo Software', años: '2025 - 2027' },
    { id: 2, institucion: 'Universidad de San Buenaventura', titulo: 'Diplomado en Análisis de Datos', años: '2023' },
    { id: 3, institucion: 'SENA', titulo: 'Técnico Bilingüe en BPO', años: '2019 - 2021' }
  ],
  experiencia: [
    { id: 1, empresa: 'NERDTEAM', cargo: 'Tax Operations Specialist', descripcion: 'Gestión de incorporación de clientes, formularios fiscales (1065, 1120/5472), informes anuales y soporte técnico sobre IRS.' },
    { id: 2, empresa: 'CLARO INSURANCE', cargo: 'Contract Specialist', descripcion: 'Gestión de contratos en Salesforce, comunicación con aseguradoras y proyectos internos en Click-Up.' },
    { id: 3, empresa: 'ITERUM CONNECTIONS', cargo: 'Bilingual Back-Office', descripcion: 'Atención a clientes de Perry Ellis International, gestión de pedidos y uso de Shopify y Kustomer CRM.' },
    { id: 4, empresa: 'ATENTO', cargo: 'Bilingual Back-Office', descripcion: 'Soporte en Meta Business Suite y escalamiento de casos a soporte especializado.' },
    { id: 5, empresa: 'SONDA', cargo: 'Help-Desk Analyst', descripcion: 'Resolución de incidencias para Walmart Company usando Service Now y Jira.' },
    { id: 6, empresa: 'MOZZART BET', cargo: 'Soporte Mesa Ayuda', descripcion: 'Atención al cliente, supervisión de la web y gestión de tickets en Jira.' }
  ]
};

const dataFilePath = path.join(__dirname, '..', 'data', 'curriculum-data.json');

function loadDataFromDisk() {
  if (!fs.existsSync(dataFilePath)) {
    return structuredClone(defaultData);
  }

  try {
    const rawContent = fs.readFileSync(dataFilePath, 'utf8');
    const parsedData = JSON.parse(rawContent);
    return parsedData && typeof parsedData === 'object' ? parsedData : structuredClone(defaultData);
  } catch (error) {
    return structuredClone(defaultData);
  }
}

function persistDataToDisk() {
  fs.mkdirSync(path.dirname(dataFilePath), { recursive: true });
  fs.writeFileSync(dataFilePath, JSON.stringify(state.data, null, 2));
}

// state guarda el estado en memoria del proyecto durante la ejecución.
const state = {
  data: loadDataFromDisk()
};

// Error personalizado para devolver códigos HTTP claros cuando algo falla.
class CurriculumServiceError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Devuelve los nombres de los módulos disponibles.
function getAllowedModules() {
  return Object.keys(state.data);
}

// Obtiene los elementos de un módulo, verificando que realmente exista.
function getModuleItems(moduleName) {
  const items = state.data[moduleName];
  if (!Array.isArray(items)) {
    throw new CurriculumServiceError(404, 'Module not found');
  }
  return items;
}

// Respuesta simple para comprobar que el servicio está funcionando.
function getHealth() {
  return { status: 'ok', modules: getAllowedModules() };
}

// Retorna el objeto de perfil del curriculum.
function getProfile() {
  return { item: state.data.perfil };
}

// Actualiza el perfil combinando los datos existentes con los nuevos.
function updateProfile(payload) {
  state.data.perfil = { ...state.data.perfil, ...payload };
  persistDataToDisk();
  return { item: state.data.perfil, message: 'Perfil updated' };
}

// Lista los elementos de un módulo concreto.
function listModuleItems(moduleName) {
  return { items: getModuleItems(moduleName) };
}

// Busca un elemento por su id dentro de un módulo.
function getModuleItemById(moduleName, itemId) {
  const items = getModuleItems(moduleName);
  const item = items.find((entry) => entry.id === itemId);
  if (!item) {
    throw new CurriculumServiceError(404, 'Item not found');
  }
  return { item };
}

// Crea un nuevo elemento y le asigna un id automático.
function createModuleItem(moduleName, payload) {
  const items = getModuleItems(moduleName);
  const nextId = Math.max(...items.map((entry) => entry.id), 0) + 1;
  const item = { id: nextId, ...payload };
  items.push(item);
  persistDataToDisk();
  return { item, message: 'Item created' };
}

// Modifica un elemento existente manteniendo su id.
function updateModuleItem(moduleName, itemId, payload) {
  const items = getModuleItems(moduleName);
  const index = items.findIndex((entry) => entry.id === itemId);
  if (index === -1) {
    throw new CurriculumServiceError(404, 'Item not found');
  }

  items[index] = { ...items[index], ...payload, id: itemId };
  persistDataToDisk();
  return { item: items[index], message: 'Item updated' };
}

// Elimina un elemento de un módulo.
function deleteModuleItem(moduleName, itemId) {
  const items = getModuleItems(moduleName);
  const index = items.findIndex((entry) => entry.id === itemId);
  if (index === -1) {
    throw new CurriculumServiceError(404, 'Item not found');
  }

  const [removed] = items.splice(index, 1);
  persistDataToDisk();
  return { item: removed, message: 'Item deleted' };
}

module.exports = {
  getHealth,
  getProfile,
  updateProfile,
  listModuleItems,
  getModuleItemById,
  createModuleItem,
  updateModuleItem,
  deleteModuleItem,
  CurriculumServiceError,
  state
};
