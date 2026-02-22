// Variables globales
let currentQuarter = '1Q';
let currentScheduleTab = 'sin-facu';
let currentEditingCell = null;
let filteredData = [];

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadDataFromStorage();
    renderCurrentView();
    setupEventListeners();
});

// Configurar event listeners
function setupEventListeners() {
    // Botones de cuatrimestre
    document.querySelectorAll('.quarter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchQuarter(this.dataset.quarter);
        });
    });

    // Tabs de horarios
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchScheduleTab(this.dataset.tab);
        });
    });

    // Filtros
    document.getElementById('subject-filter').addEventListener('change', applyFilters);
    document.getElementById('week-filter').addEventListener('input', applyFilters);

    // Botones de control
    document.getElementById('add-row-btn').addEventListener('click', addNewRow);
    document.getElementById('export-btn').addEventListener('click', exportData);

    // Modal
    document.querySelector('.close').addEventListener('click', closeModal);
    document.getElementById('save-btn').addEventListener('click', saveEdit);
    document.getElementById('cancel-btn').addEventListener('click', closeModal);

    // Cerrar modal al hacer click fuera
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('edit-modal');
        if (event.target === modal) {
            closeModal();
        }
    });

    // Tecla Escape para cerrar modal
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}

// Inicializar la aplicación
function initializeApp() {
    // Cargar datos del localStorage si existen
    const savedData = localStorage.getItem('academicPlanningData');
    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);
            // Fusionar con datos por defecto
            Object.assign(academicData, parsedData);
        } catch (e) {
            console.warn('Error loading saved data:', e);
        }
    }

    // Inicializar filtros
    updateSubjectFilter();
}

// Cargar datos del almacenamiento local
function loadDataFromStorage() {
    const savedData = localStorage.getItem('academicPlanningData');
    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);
            Object.assign(academicData, parsedData);
        } catch (e) {
            console.warn('Error cargando datos guardados:', e);
        }
    }
}

// Guardar datos en almacenamiento local
function saveDataToStorage() {
    try {
        localStorage.setItem('academicPlanningData', JSON.stringify(academicData));
        showNotification('Datos guardados automáticamente', 'success');
    } catch (e) {
        showNotification('Error al guardar datos', 'error');
        console.error('Error saving data:', e);
    }
}

// Cambiar cuatrimestre
function switchQuarter(quarter) {
    currentQuarter = quarter;
    
    // Actualizar botones activos
    document.querySelectorAll('.quarter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-quarter="${quarter}"]`).classList.add('active');
    
    // Actualizar filtros y vista
    updateSubjectFilter();
    renderCurrentView();
}

// Cambiar tab de horarios
function switchScheduleTab(tab) {
    currentScheduleTab = tab;
    
    // Actualizar botones activos
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    
    // Renderizar horarios
    renderSchedule();
}

// Renderizar vista actual
function renderCurrentView() {
    renderSchedule();
    renderWeeklySchedule();
    renderTrackingTable();
}

// Renderizar horarios
function renderSchedule() {
    const scheduleTable = document.getElementById('schedule-table');
    const quarterData = academicData.quarters[currentQuarter];
    const scheduleKey = currentScheduleTab === 'sin-facu' ? 'Días sin Facu' : 'Días de Facu';
    const schedule = quarterData.schedule[scheduleKey];
    
    let html = '<thead><tr><th>Actividad</th><th>Horario</th></tr></thead><tbody>';
    
    Object.entries(schedule).forEach(([activity, time]) => {
        html += `
            <tr>
                <td><strong>${activity}</strong></td>
                <td>${time || 'No especificado'}</td>
            </tr>
        `;
    });
    
    html += '</tbody>';
    scheduleTable.innerHTML = html;
}

// Renderizar calendario semanal
function renderWeeklySchedule() {
    const weeklyTable = document.getElementById('weekly-table');
    const quarterData = academicData.quarters[currentQuarter];
    const weeklySchedule = quarterData.weeklySchedule;
    const subjects = quarterData.subjects;
    
    let html = '<thead><tr><th>Materia</th>';
    
    // Días de la semana
    Object.keys(weeklySchedule).forEach(day => {
        html += `<th>${day}</th>`;
    });
    html += '</tr></thead><tbody>';
    
    // Filas por materia
    subjects.forEach(subject => {
        html += `<tr><td><strong>${subject}</strong></td>`;
        Object.keys(weeklySchedule).forEach(day => {
            const hours = weeklySchedule[day][subject] || '';
            html += `<td>${hours}</td>`;
        });
        html += '</tr>';
    });
    
    html += '</tbody>';
    weeklyTable.innerHTML = html;
}

// Actualizar filtro de materias
function updateSubjectFilter() {
    const subjectFilter = document.getElementById('subject-filter');
    const quarterData = academicData.quarters[currentQuarter];
    
    // Limpiar opciones existentes (excepto "Todas las materias")
    subjectFilter.innerHTML = '<option value="all">Todas las materias</option>';
    
    // Agregar materias del cuatrimestre actual
    quarterData.subjects.forEach(subject => {
        const option = document.createElement('option');
        option.value = subject;
        option.textContent = subject;
        subjectFilter.appendChild(option);
    });
}

// Aplicar filtros
function applyFilters() {
    const subjectFilter = document.getElementById('subject-filter').value;
    const weekFilter = document.getElementById('week-filter').value;
    
    renderTrackingTable(subjectFilter, weekFilter);
}

// Renderizar tabla de seguimiento
function renderTrackingTable(subjectFilter = 'all', weekFilter = '') {
    const trackingTable = document.getElementById('tracking-table');
    const quarterData = academicData.quarters[currentQuarter];
    const headers = quarterData.trackingTable.headers;
    const subjects = quarterData.trackingTable.subjects;
    
    // Crear encabezados
    let html = '<thead><tr>';
    headers.forEach(header => {
        html += `<th>${header}</th>`;
    });
    html += '</tr></thead><tbody>';
    
    // Filtrar y mostrar datos
    Object.entries(subjects).forEach(([subject, rows]) => {
        if (subjectFilter !== 'all' && subject !== subjectFilter) return;
        
        rows.forEach((row, index) => {
            if (weekFilter && row.semana.toString() !== weekFilter) return;
            
            html += `<tr data-subject="${subject}" data-week="${row.semana}">`;
            html += `<td>${subject}</td>`;
            html += `<td>${row.semana}</td>`;
            
            // Campos editables
            const editableFields = ['fechas', 'unidad', 'texto', 'paginas', 'lectura', 'analisis', 'comprension', 'cuadro', 'mapa', 'conocimiento', 'notas', 'observaciones', 'status'];
            
            editableFields.forEach(field => {
                const value = row[field] || '';
                const cellClass = getCellClass(field, value);
                html += `<td class="editable ${cellClass}" data-field="${field}" data-subject="${subject}" data-week="${row.semana}" onclick="editCell(this)">${value}</td>`;
            });
            
            html += '</tr>';
        });
    });
    
    html += '</tbody>';
    trackingTable.innerHTML = html;
}

// Obtener clase CSS para la celda según el campo y valor
function getCellClass(field, value) {
    let classes = [];
    
    // Clases para estado (P/E/H)
    if (['lectura', 'analisis', 'status'].includes(field)) {
        switch (value) {
            case 'P': classes.push('cell-pending'); break;
            case 'E': classes.push('cell-in-progress'); break;
            case 'H': classes.push('cell-completed'); break;
        }
    }
    
    // Clases para comprensión (0-3)
    if (field === 'comprension' && value) {
        classes.push(`comprehension-${value}`);
    }
    
    // Clases para conocimiento (0-3)
    if (field === 'conocimiento' && value) {
        classes.push(`knowledge-${value}`);
    }
    
    return classes.join(' ');
}

// Editar celda
function editCell(cell) {
    const field = cell.dataset.field;
    const subject = cell.dataset.subject;
    const week = cell.dataset.week;
    const currentValue = cell.textContent;
    
    currentEditingCell = { cell, field, subject, week };
    
    // Configurar modal
    const modal = document.getElementById('edit-modal');
    const modalLabel = document.getElementById('modal-label');
    const modalInput = document.getElementById('modal-input');
    
    modalLabel.textContent = `${field.charAt(0).toUpperCase() + field.slice(1)} - ${subject} (Semana ${week}):`;
    modalInput.value = currentValue;
    
    // Configurar input según el tipo de campo
    setupModalInput(field, modalInput);
    
    modal.style.display = 'block';
    modalInput.focus();
    modalInput.select();
}

// Configurar input del modal según el tipo de campo
function setupModalInput(field, input) {
    // Limpiar atributos previos
    input.removeAttribute('list');
    input.type = 'text';
    
    // Crear datalist si es necesario
    let datalist = document.getElementById('field-options');
    if (datalist) {
        datalist.remove();
    }
    
    // Configurar según el campo
    if (['lectura', 'analisis', 'status'].includes(field)) {
        datalist = document.createElement('datalist');
        datalist.id = 'field-options';
        academicData.statusOptions.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option;
            datalist.appendChild(optionElement);
        });
        input.setAttribute('list', 'field-options');
        document.body.appendChild(datalist);
    } else if (['cuadro', 'mapa', 'notas'].includes(field)) {
        datalist = document.createElement('datalist');
        datalist.id = 'field-options';
        academicData.yesNoOptions.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option;
            datalist.appendChild(optionElement);
        });
        input.setAttribute('list', 'field-options');
        document.body.appendChild(datalist);
    } else if (['comprension', 'conocimiento'].includes(field)) {
        datalist = document.createElement('datalist');
        datalist.id = 'field-options';
        ['0', '1', '2', '3'].forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option;
            datalist.appendChild(optionElement);
        });
        input.setAttribute('list', 'field-options');
        document.body.appendChild(datalist);
    }
}

// Guardar edición
function saveEdit() {
    if (!currentEditingCell) return;
    
    const { cell, field, subject, week } = currentEditingCell;
    const newValue = document.getElementById('modal-input').value.trim();
    
    // Actualizar datos
    const quarterData = academicData.quarters[currentQuarter];
    const subjectData = quarterData.trackingTable.subjects[subject];
    const rowIndex = subjectData.findIndex(row => row.semana.toString() === week);
    
    if (rowIndex !== -1) {
        subjectData[rowIndex][field] = newValue;
        
        // Actualizar celda visual
        cell.textContent = newValue;
        cell.className = `editable ${getCellClass(field, newValue)}`;
        
        // Guardar en localStorage
        saveDataToStorage();
        
        showNotification('Campo actualizado correctamente', 'success');
    }
    
    closeModal();
}

// Cerrar modal
function closeModal() {
    document.getElementById('edit-modal').style.display = 'none';
    currentEditingCell = null;
    
    // Limpiar datalist temporal
    const datalist = document.getElementById('field-options');
    if (datalist) {
        datalist.remove();
    }
}

// Agregar nueva fila
function addNewRow() {
    const subjectFilter = document.getElementById('subject-filter').value;
    
    if (subjectFilter === 'all') {
        showNotification('Selecciona una materia específica para agregar una fila', 'warning');
        return;
    }
    
    const quarterData = academicData.quarters[currentQuarter];
    const subjectData = quarterData.trackingTable.subjects[subjectFilter];
    
    // Encontrar el siguiente número de semana
    const maxWeek = Math.max(...subjectData.map(row => row.semana));
    const newWeek = maxWeek + 1;
    
    // Crear nueva fila
    const newRow = {
        semana: newWeek,
        fechas: "",
        unidad: "",
        texto: "",
        paginas: "",
        lectura: "",
        analisis: "",
        comprension: "",
        cuadro: "",
        mapa: "",
        conocimiento: "",
        notas: "",
        observaciones: "",
        status: ""
    };
    
    subjectData.push(newRow);
    
    // Guardar y actualizar vista
    saveDataToStorage();
    renderTrackingTable(subjectFilter);
    
    showNotification(`Nueva fila agregada para ${subjectFilter} - Semana ${newWeek}`, 'success');
}

// Exportar datos
function exportData() {
    try {
        const dataStr = JSON.stringify(academicData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `planificacion-academica-${currentQuarter}-${new Date().toISOString().split('T')[0]}.json`;
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification('Datos exportados correctamente', 'success');
    } catch (e) {
        showNotification('Error al exportar datos', 'error');
        console.error('Export error:', e);
    }
}

// Mostrar notificación
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');
    
    notificationText.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Funciones de utilidad
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Auto-guardar cada 30 segundos
setInterval(() => {
    saveDataToStorage();
}, 30000);

// Guardar antes de cerrar la página
window.addEventListener('beforeunload', function() {
    saveDataToStorage();
});

// Funciones adicionales para mejorar la experiencia
document.addEventListener('keydown', function(event) {
    // Ctrl+S para guardar
    if (event.ctrlKey && event.key === 's') {
        event.preventDefault();
        saveDataToStorage();
        showNotification('Datos guardados manualmente', 'success');
    }
    
    // Enter en el modal para guardar
    if (event.key === 'Enter' && document.getElementById('edit-modal').style.display === 'block') {
        event.preventDefault();
        saveEdit();
    }
});

// Función para importar datos (opcional)
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedData = JSON.parse(e.target.result);
            Object.assign(academicData, importedData);
            saveDataToStorage();
            renderCurrentView();
            showNotification('Datos importados correctamente', 'success');
        } catch (error) {
            showNotification('Error al importar datos', 'error');
            console.error('Import error:', error);
        }
    };
    reader.readAsText(file);
}

// Función para resetear datos (opcional)
function resetData() {
    if (confirm('¿Estás seguro de que quieres resetear todos los datos? Esta acción no se puede deshacer.')) {
        localStorage.removeItem('academicPlanningData');
        location.reload();
    }
}