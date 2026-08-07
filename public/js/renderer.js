// ============================================
// MODULE: RENDERER - Renderizado de componentes
// ============================================

class CurriculumRenderer {
    constructor(appContainerId = 'app') {
        this.appContainer = document.getElementById(appContainerId);
    }

    // Renderizar contacto/perfil
    renderContacto(perfil) {
        const header = document.createElement('header');
        header.id = "Contacto";
        
        const h1 = document.createElement('h1');
        h1.textContent = perfil.nombre;
        
        const p1 = document.createElement('p');
        p1.textContent = `📍${perfil.ubicacion} | 📧Email: ${perfil.email}`;
        
        const p2 = document.createElement('p');
        const link = document.createElement('a');
        link.href = perfil.linkedin;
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

    // Renderizar perfil/habilidades
    renderPerfil(perfil) {
        const section = document.createElement('section');
        section.id = "Perfil";
        
        const h2 = document.createElement('h2');
        h2.textContent = "Perfil Profesional";
        
        const p = document.createElement('p');
        p.innerHTML = perfil.habilidades;
        
        section.appendChild(h2);
        section.appendChild(p);
        
        return section;
    }

    // Renderizar educación
    renderEducacion(educacionArray) {
        const section = document.createElement('section');
        section.id = "Educacion";
        
        const h2 = document.createElement('h2');
        h2.textContent = "Educación";
        
        const ul = document.createElement('ul');
        ul.className = "info";
        
        educacionArray.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${item.institucion}:</strong> ${item.titulo} (${item.años})`;
            ul.appendChild(li);
        });
        
        section.appendChild(h2);
        section.appendChild(ul);
        
        return section;
    }

    // Renderizar experiencia laboral
    renderExperiencia(experienciaArray) {
        const section = document.createElement('section');
        section.id = "Experiencia";
        
        const h2 = document.createElement('h2');
        h2.textContent = "Experiencia Laboral";
        
        const summaryP = document.createElement('p');
        summaryP.innerHTML = `Total de ${experienciaArray.length} posiciones profesionales`;
        
        section.appendChild(h2);
        section.appendChild(summaryP);
        
        experienciaArray.forEach(job => {
            const jobDiv = document.createElement('div');
            jobDiv.className = "job";
            jobDiv.setAttribute('data-id', job.id);
            
            const h3 = document.createElement('h3');
            h3.textContent = `${job.empresa} - ${job.cargo}`;
            
            const p = document.createElement('p');
            p.textContent = job.descripcion;
            
            jobDiv.appendChild(h3);
            jobDiv.appendChild(p);
            section.appendChild(jobDiv);
        });
        
        return section;
    }

    // Renderizar contenido completo
    renderizar(perfil, educacion, experiencia) {
        if (!this.appContainer) {
            console.error('Contenedor #app no encontrado');
            return;
        }
        
        this.appContainer.innerHTML = '';
        
        this.appContainer.appendChild(this.renderContacto(perfil));
        this.appContainer.appendChild(this.renderPerfil(perfil));
        this.appContainer.appendChild(this.renderEducacion(educacion));
        this.appContainer.appendChild(this.renderExperiencia(experiencia));
    }

    // Renderizar solo educación
    renderizarEducacion(educacion) {
        return this.renderEducacion(educacion);
    }

    // Renderizar solo experiencia
    renderizarExperiencia(experiencia) {
        return this.renderExperiencia(experiencia);
    }

    // Limpiar contenedor
    limpiar() {
        if (this.appContainer) {
            this.appContainer.innerHTML = '';
        }
    }
}

// Exportar instancia única (Singleton)
const curriculumRenderer = new CurriculumRenderer();
