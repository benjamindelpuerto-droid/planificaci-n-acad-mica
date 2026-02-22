// Datos extraídos del Excel de planificación académica
const academicData = {
  quarters: {
    "1Q": {
      title: "Primer Cuatrimestre",
      schedule: {
        "Días sin Facu": {
          "Despertarse": "6:00",
          "Desayuno": "7:30 a 8:00",
          "Lectura C/D": "8:00 a 13:00",
          "Viaje": "N/A",
          "Almuerzo": "13:00 a 14:00",
          "Facultad": "N/A",
          "Lectura C/D": "14:00 a 17:00",
          "Viaje": "N/A",
          "Merienda": "17:00",
          "Repaso o temas": "",
          "Hs de Estudio C/D": "20:00"
        },
        "Días de Facu": {
          "Despertarse": "6:00",
          "Desayuno": "7:30 a 8:00",
          "Lectura C/D": "8:00 a 10:00",
          "Viaje": "10:30",
          "Almuerzo": "12:00 a 13:00",
          "Facultad": "13:00 a 17:00",
          "Lectura C/D": "N/A",
          "Viaje": "17:30",
          "Merienda": "18:00",
          "Repaso o temas": "18:30 a 20:00",
          "Hs de Estudio C/D": "20:30"
        }
      },
      subjects: ["Prope I", "Conceptos"],
      weeklySchedule: {
        "Lunes": {"Prope I": "2h", "Conceptos": ""},
        "Martes": {"Prope I": "Facu", "Conceptos": "2h"},
        "Miércoles": {"Prope I": "2h", "Conceptos": "Facu"},
        "Jueves": {"Prope I": "Facu", "Conceptos": "2h"},
        "Viernes": {"Prope I": "", "Conceptos": "2h"},
        "Sábado": {"Prope I": "4h", "Conceptos": ""},
        "Domingo": {"Prope I": "4h", "Conceptos": ""}
      },
      trackingTable: {
        headers: [
          "Materia", "Semana", "Fechas", "Unidad/Tema", "Texto (Autor – Título)", 
          "Páginas", "Lectura (P/E/H)", "Análisis (P/E/H)", "Comprensión (0–3)", 
          "Cuadro estudio (S/N)", "Mapa mental (S/N)", "Conocimiento del texto (0–3)", 
          "Notas / dudas (S/N)", "Observaciones", "Status"
        ],
        subjects: {
          "Prope I": Array.from({length: 50}, (_, i) => ({
            semana: i + 1,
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
          })),
          "Conceptos": Array.from({length: 50}, (_, i) => ({
            semana: i + 1,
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
          }))
        }
      }
    },
    "2Q": {
      title: "Segundo Cuatrimestre",
      schedule: {
        "Días sin Facu": {
          "Despertarse": "6:00",
          "Desayuno": "7:30 a 8:00",
          "Lectura C/D": "8:00 a 13:00",
          "Viaje": "N/A",
          "Almuerzo": "13:00 a 14:00",
          "Facultad": "N/A",
          "Lectura C/D": "14:00 a 17:00",
          "Viaje": "N/A",
          "Merienda": "17:00",
          "Repaso o temas": "",
          "Hs de Estudio C/D": "20:00"
        },
        "Días de Facu": {
          "Despertarse": "6:00",
          "Desayuno": "7:30 a 8:00",
          "Lectura C/D": "8:00 a 10:00",
          "Viaje": "10:30",
          "Almuerzo": "12:00 a 13:00",
          "Facultad": "13:00 a 17:00",
          "Lectura C/D": "N/A",
          "Viaje": "17:30",
          "Merienda": "18:00",
          "Repaso o temas": "18:30 a 20:00",
          "Hs de Estudio C/D": "20:30"
        }
      },
      subjects: ["Prope II", "Mundo Ant"],
      weeklySchedule: {
        "Lunes": {"Prope II": "2h", "Mundo Ant": "Facu"},
        "Martes": {"Prope II": "Facu", "Mundo Ant": "2h"},
        "Miércoles": {"Prope II": "2h", "Mundo Ant": ""},
        "Jueves": {"Prope II": "Facu", "Mundo Ant": "2h"},
        "Viernes": {"Prope II": "", "Mundo Ant": "2h"},
        "Sábado": {"Prope II": "4h", "Mundo Ant": ""},
        "Domingo": {"Prope II": "4h", "Mundo Ant": ""}
      },
      trackingTable: {
        headers: [
          "Materia", "Semana", "Fechas", "Unidad/Tema", "Texto (Autor – Título)", 
          "Páginas", "Lectura (P/E/H)", "Análisis (P/E/H)", "Comprensión (0–3)", 
          "Cuadro estudio (S/N)", "Mapa mental (S/N)", "Conocimiento del texto (0–3)", 
          "Notas / dudas (S/N)", "Observaciones", "Status"
        ],
        subjects: {
          "Prope II": Array.from({length: 50}, (_, i) => ({
            semana: i + 1,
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
          })),
          "Mundo Ant": Array.from({length: 50}, (_, i) => ({
            semana: i + 1,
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
          }))
        }
      }
    }
  },
  
  comprehensionScale: {
    "0": "Lo leí pero no podría explicarlo sin inventar.",
    "1": "Puedo contar 'de qué va' con agujeros grandes.",
    "2": "Puedo reconstruir el argumento con ejemplos y términos del autor.",
    "3": "Puedo explicarlo, compararlo con otros autores y responder preguntas de examen."
  },
  
  knowledgeScale: {
    "0": "Título y autor me suenan, hasta ahí.",
    "1": "Sé la tesis general y 2–3 conceptos.",
    "2": "Sé estructura + conceptos + cómo argumenta.",
    "3": "Lo tengo 'a mano': ideas, relaciones internas, límites, y lo puedo usar para escribir."
  },
  
  statusOptions: ["P", "E", "H"], // Pendiente, En curso, Hecho
  yesNoOptions: ["S", "N"] // Sí, No
};