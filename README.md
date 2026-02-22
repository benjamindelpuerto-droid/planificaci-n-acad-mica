# 📚 Planificación Académica Web

Una aplicación web interactiva para gestionar tu planificación académica de 1Q y 2Q con seguimiento detallado de materias, horarios y progreso de estudio.

## 🚀 Características

### ✨ Funcionalidades Principales
- **Gestión de Cuatrimestres**: Alterna fácilmente entre 1Q (Prope I, Conceptos) y 2Q (Prope II, Mundo Ant)
- **Horarios Dinámicos**: Visualiza horarios para días con y sin facultad
- **Calendario Semanal**: Planificación semanal por materia con horas de estudio
- **Tabla de Seguimiento Interactiva**: Edita directamente en la web todos los campos de seguimiento
- **Filtros Avanzados**: Filtra por materia y semana específica
- **Guardado Automático**: Todos los cambios se guardan automáticamente en el navegador
- **Exportación de Datos**: Descarga tus datos en formato JSON

### 📊 Sistema de Seguimiento
- **Escalas de Comprensión (0-3)**: Desde "lo leí pero no podría explicarlo" hasta "puedo explicarlo y compararlo"
- **Escalas de Conocimiento (0-3)**: Desde "título y autor me suenan" hasta "lo tengo a mano para escribir"
- **Estados P/E/H**: Pendiente, En curso, Hecho
- **Indicadores Visuales**: Colores que reflejan el progreso y nivel de comprensión

## 🎯 Cómo Usar

### 1. Navegación Básica
- **Cambiar Cuatrimestre**: Usa los botones "Primer Cuatrimestre" / "Segundo Cuatrimestre"
- **Ver Horarios**: Alterna entre "Días sin Facultad" y "Días de Facultad"
- **Filtrar Datos**: Selecciona materia específica o filtra por número de semana

### 2. Editar Información
- **Hacer Click**: Haz click en cualquier celda editable de la tabla de seguimiento
- **Editar en Modal**: Se abrirá una ventana para editar el campo
- **Autocompletado**: Los campos tienen sugerencias automáticas (P/E/H, S/N, 0-3)
- **Guardar**: Presiona "Guardar" o Enter para confirmar cambios

### 3. Gestión de Datos
- **Agregar Filas**: Selecciona una materia y usa "➕ Agregar Fila"
- **Exportar**: Usa "💾 Exportar Datos" para descargar un respaldo
- **Auto-guardado**: Los datos se guardan automáticamente cada 30 segundos
- **Guardado Manual**: Presiona Ctrl+S para guardar manualmente

## 🎨 Indicadores Visuales

### Colores de Estado
- **🟡 Amarillo**: Pendiente (P)
- **🔵 Azul**: En curso (E)  
- **🟢 Verde**: Hecho (H)

### Niveles de Comprensión
- **🔴 Rojo**: Nivel 0 - No podría explicarlo
- **🟡 Amarillo**: Nivel 1 - Puedo contar "de qué va"
- **🔵 Azul**: Nivel 2 - Puedo reconstruir el argumento
- **🟢 Verde**: Nivel 3 - Puedo explicarlo y compararlo

### Bordes de Conocimiento
- **Borde Rojo**: Nivel 0 - Solo título y autor
- **Borde Amarillo**: Nivel 1 - Tesis general y conceptos
- **Borde Azul**: Nivel 2 - Estructura y argumentación
- **Borde Verde**: Nivel 3 - Dominio completo

## ⚡ Atajos de Teclado
- **Ctrl+S**: Guardar datos manualmente
- **Enter**: Confirmar edición en modal
- **Escape**: Cancelar edición en modal

## 📱 Responsive Design
La aplicación está optimizada para:
- 💻 **Desktop**: Experiencia completa con todas las funcionalidades
- 📱 **Tablet**: Interfaz adaptada para pantallas medianas
- 📱 **Móvil**: Versión compacta para uso en smartphones

## 🔧 Tecnologías Utilizadas
- **HTML5**: Estructura semántica
- **CSS3**: Diseño moderno con gradientes y animaciones
- **JavaScript ES6+**: Funcionalidad interactiva
- **LocalStorage**: Persistencia de datos local
- **Responsive Design**: Compatible con todos los dispositivos

## 📋 Estructura de Datos

### Materias por Cuatrimestre
**1Q (Primer Cuatrimestre)**:
- Prope I
- Conceptos

**2Q (Segundo Cuatrimestre)**:
- Prope II
- Mundo Ant

### Campos de Seguimiento
- **Semana**: Número de semana (1-50)
- **Fechas**: Fechas específicas de estudio
- **Unidad/Tema**: Tema o unidad estudiada
- **Texto**: Autor y título del texto
- **Páginas**: Páginas estudiadas
- **Lectura**: Estado de lectura (P/E/H)
- **Análisis**: Estado de análisis (P/E/H)
- **Comprensión**: Nivel de comprensión (0-3)
- **Cuadro estudio**: Si se hizo cuadro (S/N)
- **Mapa mental**: Si se hizo mapa mental (S/N)
- **Conocimiento del texto**: Nivel de conocimiento (0-3)
- **Notas/dudas**: Si se tomaron notas (S/N)
- **Observaciones**: Comentarios adicionales
- **Status**: Estado general (P/E/H)

## 🚀 Instalación y Uso

1. **Descargar**: Descarga todos los archivos en una carpeta
2. **Abrir**: Abre `index.html` en tu navegador web
3. **Usar**: ¡Comienza a planificar y hacer seguimiento de tus estudios!

## 💾 Respaldo de Datos

### Exportar Datos
- Usa el botón "💾 Exportar Datos" para descargar un archivo JSON
- El archivo incluye toda tu información de seguimiento
- Guarda este archivo como respaldo regular

### Importar Datos
- Los datos se cargan automáticamente del navegador
- Para restaurar desde un respaldo, puedes modificar el código para incluir funcionalidad de importación

## 🎯 Consejos de Uso

1. **Consistencia**: Actualiza tu progreso regularmente para mantener un seguimiento preciso
2. **Honestidad**: Usa las escalas de comprensión y conocimiento de manera honesta para identificar áreas de mejora
3. **Planificación**: Usa los horarios y calendario semanal para organizar tu tiempo de estudio
4. **Respaldos**: Exporta tus datos regularmente como medida de seguridad
5. **Filtros**: Usa los filtros para enfocarte en materias o semanas específicas

## 🔄 Actualizaciones Futuras

Posibles mejoras a implementar:
- Gráficos de progreso
- Estadísticas de rendimiento
- Recordatorios y notificaciones
- Sincronización en la nube
- Modo oscuro
- Funcionalidad de importación de datos

---

¡Disfruta organizando tus estudios de manera más eficiente! 📚✨