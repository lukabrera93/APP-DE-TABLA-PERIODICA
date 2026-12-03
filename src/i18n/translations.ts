import { ElementBlock, ElementCategory, Language, MatterState, QuizScope, QuizTopic } from '../types/chemistry';

export const LANGUAGE_LABELS: Record<Language, string> = {
  es: 'ES',
  en: 'EN',
  fr: 'FR',
  pt: 'PT',
};

export const LANGUAGE_FULL_NAMES: Record<Language, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
  pt: 'Português',
};

export interface Translations {
  nav: {
    table: string;
    molecules: string;
    charts: string;
    study: string;
    progress: string;
    reminders: string;
    mobileTable: string;
    mobileMolecules: string;
    mobileCharts: string;
    mobileStudy: string;
    mobileProgress: string;
  };
  toolbar: {
    offlineReady: string;
    offlineActive: string;
    installApp: string;
    installIOS: string;
    lightMode: string;
    darkMode: string;
  };
  table: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategories: string;
    groupLabel: string;
    allGroups: string;
    blockLabel: string;
    allBlocks: string;
    blocks: Record<ElementBlock, string>;
    stateLabel: string;
    allStates: string;
    temperatureLabel: string;
    resetTemp: string;
    electronegativityRange: string;
    includeNoEn: string;
    colorBy: string;
    colorModes: {
      category: string;
      block: string;
      electronegativity: string;
      'atomic-radius': string;
      ionization: string;
    };
    resetFilters: string;
    showingCount: string;
    lanthanides: string;
    actinides: string;
    noResults: string;
    filtersButton: string;
    applyFilters: string;
    viewCards: string;
    viewGrid: string;
  };
  detail: {
    atomicNumber: string;
    atomicMass: string;
    block: string;
    electronegativity: string;
    stateAtTemp: string;
    stateAtSTP: string;
    electronConfig: string;
    shells: string;
    meltingPoint: string;
    boilingPoint: string;
    density: string;
    ionizationEnergy: string;
    atomicRadius: string;
    oxidationStates: string;
    discoveredBy: string;
    year: string;
    markMastered: string;
    mastered: string;
    viewBohr3D: string;
    close: string;
    notAvailable: string;
    summaryTemplate: (name: string, number: number, category: string, state: string, group: number, period: number) => string;
  };
  categories: Record<ElementCategory, string>;
  states: Record<MatterState, string>;
  molecules: {
    title: string;
    subtitle: string;
    renderMode: string;
    ballAndStick: string;
    spaceFilling: string;
    bohrAtom: string;
    selectMolecule: string;
    selectElementAtom: string;
    autoRotate: string;
    labels: string;
    resetCamera: string;
    hideControls: string;
    showControls: string;
    formula: string;
    molarMass: string;
    geometry: string;
    bondAngle: string;
    polarity: string;
    polar: string;
    nonpolar: string;
    clickedAtom: string;
    openInTable: string;
    categories: {
      inorganic: string;
      organic: string;
      biomolecule: string;
      crystal: string;
    };
  };
  charts: {
    title: string;
    subtitle: string;
    trendChartTitle: string;
    radarChartTitle: string;
    metricLabel: string;
    periodFilter: string;
    allPeriods: string;
    metrics: {
      electronegativity: string;
      ionizationEnergyEV: string;
      atomicRadiusPm: string;
      meltingPointK: string;
      boilingPointK: string;
      density: string;
    };
    units: {
      electronegativity: string;
      ionizationEnergyEV: string;
      atomicRadiusPm: string;
      meltingPointK: string;
      boilingPointK: string;
      density: string;
    };
    compareElements: string;
    elementA: string;
    elementB: string;
    elementC: string;
    noneOption: string;
    hoverPrompt: string;
  };
  study: {
    title: string;
    subtitle: string;
    modeLabel: string;
    quizMode: string;
    flashcardMode: string;
    topicLabel: string;
    scopeLabel: string;
    countLabel: string;
    startSession: string;
    topics: Record<QuizTopic, string>;
    scopes: Record<QuizScope, string>;
    questionOf: string;
    streak: string;
    score: string;
    nextQuestion: string;
    finishSession: string;
    revealAnswer: string;
    knewIt: string;
    needsReview: string;
    sessionComplete: string;
    accuracy: string;
    bestStreak: string;
    duration: string;
    tryAgain: string;
    backToSetup: string;
    correctLabel: string;
    incorrectLabel: string;
    prompts: {
      symbolFor: (name: string) => string;
      nameForSymbol: (symbol: string) => string;
      numberFor: (name: string, symbol: string) => string;
      categoryFor: (name: string, symbol: string) => string;
      higherEn: (nameA: string, nameB: string) => string;
      stateFor: (name: string, symbol: string) => string;
    };
    explanations: {
      symbol: (name: string, symbol: string, num: number) => string;
      number: (name: string, symbol: string, num: number) => string;
      category: (name: string, cat: string, group: number) => string;
      en: (nameA: string, enA: number, nameB: string, enB: number) => string;
      state: (name: string, state: string) => string;
    };
  };
  progress: {
    title: string;
    subtitle: string;
    elementsMastered: string;
    quizzesCompleted: string;
    avgAccuracy: string;
    studyStreak: string;
    daysUnit: string;
    categoryMastery: string;
    recentTrends: string;
    historyTableTitle: string;
    noHistory: string;
    dateCol: string;
    modeCol: string;
    topicCol: string;
    scoreCol: string;
    streakCol: string;
    durationCol: string;
    exportJson: string;
    clearProgress: string;
    confirmClear: string;
    recommendationTitle: string;
    recommendationBody: (cat: string) => string;
  };
  reminders: {
    title: string;
    subtitle: string;
    permissionStatus: string;
    granted: string;
    denied: string;
    defaultStatus: string;
    unsupported: string;
    requestPermission: string;
    enableLabel: string;
    scheduleType: string;
    dailyAt: string;
    everyMinutes: string;
    timeLabel: string;
    intervalLabel: string;
    messageLabel: string;
    defaultMessage: string;
    saveBtn: string;
    testBtn: string;
    savedToast: string;
    testSent: string;
    close: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  es: {
    nav: {
      table: 'Tabla Periódica',
      molecules: 'Modelos 3D',
      charts: 'Gráficos',
      study: 'Modo Estudio',
      progress: 'Progreso',
      reminders: 'Recordatorios',
      mobileTable: 'Tabla',
      mobileMolecules: '3D',
      mobileCharts: 'Gráficos',
      mobileStudy: 'Estudio',
      mobileProgress: 'Progreso',
    },
    toolbar: {
      offlineReady: 'Disponible offline',
      offlineActive: 'Modo offline activo — Datos locales',
      installApp: 'Instalar App',
      installIOS: 'Instalar en iOS',
      lightMode: 'Tema claro',
      darkMode: 'Tema oscuro',
    },
    table: {
      title: 'Tabla Periódica Interactiva',
      subtitle: 'Explora los 118 elementos químicos con propiedades térmicas, electrónicas y filtros en tiempo real.',
      searchPlaceholder: 'Buscar elemento, símbolo o Z...',
      categoryLabel: 'Familia química',
      allCategories: 'Todas las familias',
      groupLabel: 'Grupo IUPAC',
      allGroups: 'Todos (1–18)',
      blockLabel: 'Bloque',
      allBlocks: 'Todos',
      blocks: {
        s: 'Bloque s',
        p: 'Bloque p',
        d: 'Bloque d',
        f: 'Bloque f',
      },
      stateLabel: 'Estado físico',
      allStates: 'Todos',
      temperatureLabel: 'Temperatura simulada',
      resetTemp: '298 K (STP)',
      electronegativityRange: 'Electronegatividad (Pauling)',
      includeNoEn: 'Incluir sin valor EN',
      colorBy: 'Colorear por',
      colorModes: {
        category: 'Categoría',
        block: 'Bloque (s, p, d, f)',
        electronegativity: 'Electronegatividad',
        'atomic-radius': 'Radio atómico',
        ionization: 'Energía de ionización',
      },
      resetFilters: 'Limpiar filtros',
      showingCount: 'Mostrando',
      lanthanides: 'Lantánidos (57–71)',
      actinides: 'Actínidos (89–103)',
      noResults: 'Ningún elemento coincide con los filtros actuales.',
      filtersButton: 'Filtros',
      applyFilters: 'Ver resultados',
      viewCards: 'Tarjetas',
      viewGrid: 'Tabla 18×10',
    },
    detail: {
      atomicNumber: 'Número atómico',
      atomicMass: 'Masa atómica',
      block: 'Bloque electrónico',
      electronegativity: 'Electronegatividad',
      stateAtTemp: 'Estado a temp. simulada',
      stateAtSTP: 'Estado estándar (STP)',
      electronConfig: 'Configuración electrónica',
      shells: 'Capas electrónicas',
      meltingPoint: 'Punto de fusión',
      boilingPoint: 'Punto de ebullición',
      density: 'Densidad',
      ionizationEnergy: '1.ª Energía de ionización',
      atomicRadius: 'Radio atómico',
      oxidationStates: 'Estados de oxidación',
      discoveredBy: 'Descubierto por',
      year: 'Año',
      markMastered: 'Marcar como dominado',
      mastered: 'Dominado',
      viewBohr3D: 'Ver átomo Bohr en 3D',
      close: 'Cerrar',
      notAvailable: 'N/D',
      summaryTemplate: (name, number, category, state, group, period) =>
        `${name} (Z = ${number}) pertenece a la familia de ${category.toLowerCase()}, ubicado en el grupo ${group} y periodo ${period}. En condiciones estándar se presenta en estado ${state.toLowerCase()}.`,
    },
    categories: {
      'alkali-metal': 'Metales alcalinos',
      'alkaline-earth': 'Alcalinotérreos',
      'transition-metal': 'Metales de transición',
      'post-transition': 'Otros metales',
      metalloid: 'Metaloides',
      'reactive-nonmetal': 'No metales reactivos',
      'noble-gas': 'Gases nobles',
      lanthanide: 'Lantánidos',
      actinide: 'Actínidos',
      unknown: 'Propiedades desconocidas',
    },
    states: {
      solid: 'Sólido',
      liquid: 'Líquido',
      gas: 'Gas',
    },
    molecules: {
      title: 'Visor Molecular y Atómico 3D',
      subtitle: 'Modelos tridimensionales offline con geometría real, enlaces y selección interactiva de átomos.',
      renderMode: 'Modelo',
      ballAndStick: 'Bolas y varillas',
      spaceFilling: 'Espacio lleno (VdW)',
      bohrAtom: 'Átomo Bohr 3D',
      selectMolecule: 'Molécula',
      selectElementAtom: 'Elemento 3D',
      autoRotate: 'Rotar',
      labels: 'Etiquetas',
      resetCamera: 'Centrar',
      hideControls: 'Ocultar controles',
      showControls: 'Mostrar controles',
      formula: 'Fórmula',
      molarMass: 'Masa molar',
      geometry: 'Geometría',
      bondAngle: 'Ángulo de enlace',
      polarity: 'Polaridad',
      polar: 'Polar',
      nonpolar: 'Apolar',
      clickedAtom: 'Átomo seleccionado',
      openInTable: 'Ver en tabla',
      categories: {
        inorganic: 'Inorgánica',
        organic: 'Orgánica',
        biomolecule: 'Biomolécula',
        crystal: 'Red cristalina',
      },
    },
    charts: {
      title: 'Tendencias Periódicas Interactivas',
      subtitle: 'Analiza la variación periódica por número atómico y compara propiedades químicas entre elementos.',
      trendChartTitle: 'Tendencia por Número Atómico (Z)',
      radarChartTitle: 'Comparativa Multivariable',
      metricLabel: 'Propiedad en eje Y',
      periodFilter: 'Periodo',
      allPeriods: 'Todos los periodos',
      metrics: {
        electronegativity: 'Electronegatividad (Pauling)',
        ionizationEnergyEV: '1.ª Energía de ionización',
        atomicRadiusPm: 'Radio atómico',
        meltingPointK: 'Punto de fusión',
        boilingPointK: 'Punto de ebullición',
        density: 'Densidad',
      },
      units: {
        electronegativity: 'χ',
        ionizationEnergyEV: 'eV',
        atomicRadiusPm: 'pm',
        meltingPointK: 'K',
        boilingPointK: 'K',
        density: 'g/cm³',
      },
      compareElements: 'Comparar elementos',
      elementA: 'Elemento A',
      elementB: 'Elemento B',
      elementC: 'Elemento C (opcional)',
      noneOption: 'Ninguno',
      hoverPrompt: 'Pasa el cursor o toca cualquier punto del gráfico para inspeccionar.',
    },
    study: {
      title: 'Modo de Estudio y Cuestionarios',
      subtitle: 'Configura sesiones de práctica o tarjetas de repaso completamente offline.',
      modeLabel: 'Formato',
      quizMode: 'Cuestionario',
      flashcardMode: 'Tarjetas de memoria',
      topicLabel: 'Tema de estudio',
      scopeLabel: 'Conjunto de elementos',
      countLabel: 'Cantidad de preguntas',
      startSession: 'Iniciar sesión',
      topics: {
        mixed: 'Mixto (todas las propiedades)',
        symbols: 'Símbolos y nombres',
        numbers: 'Números atómicos (Z)',
        categories: 'Familias químicas',
        electronegativity: 'Electronegatividad',
        states: 'Estados de la materia',
      },
      scopes: {
        all: 'Todos los 118 elementos',
        'first-36': 'Primeros 36 elementos (H–Kr)',
        metals: 'Metales',
        nonmetals: 'No metales y metaloides',
      },
      questionOf: 'Pregunta',
      streak: 'Racha',
      score: 'Aciertos',
      nextQuestion: 'Siguiente',
      finishSession: 'Finalizar',
      revealAnswer: 'Mostrar respuesta',
      knewIt: 'Lo sabía',
      needsReview: 'Repasar luego',
      sessionComplete: 'Sesión completada',
      accuracy: 'Precisión',
      bestStreak: 'Mejor racha',
      duration: 'Duración',
      tryAgain: 'Repetir sesión',
      backToSetup: 'Cambiar configuración',
      correctLabel: 'Correcto',
      incorrectLabel: 'Incorrecto',
      prompts: {
        symbolFor: (name) => `¿Cuál es el símbolo químico de ${name}?`,
        nameForSymbol: (symbol) => `¿A qué elemento corresponde el símbolo "${symbol}"?`,
        numberFor: (name, symbol) => `¿Cuál es el número atómico (Z) de ${name} (${symbol})?`,
        categoryFor: (name, symbol) => `¿A qué familia química pertenece ${name} (${symbol})?`,
        higherEn: (nameA, nameB) => `¿Cuál de estos elementos tiene mayor electronegatividad?`,
        stateFor: (name, symbol) => `¿En qué estado se encuentra ${name} (${symbol}) en condiciones estándar (298 K)?`,
      },
      explanations: {
        symbol: (name, symbol, num) => `${name} se representa con "${symbol}" y tiene número atómico Z = ${num}.`,
        number: (name, symbol, num) => `${name} (${symbol}) ocupa la posición Z = ${num} por tener ${num} protones en su núcleo.`,
        category: (name, cat, group) => `${name} pertenece a ${cat.toLowerCase()} (grupo ${group}).`,
        en: (nameA, enA, nameB, enB) => `${nameA} tiene χ = ${enA.toFixed(2)}, mayor que ${nameB} (χ = ${enB.toFixed(2)}) en la escala de Pauling.`,
        state: (name, state) => `A 298 K y 1 atm, ${name} se encuentra en estado ${state.toLowerCase()}.`,
      },
    },
    progress: {
      title: 'Historial y Progreso de Estudio',
      subtitle: 'Seguimiento local de elementos dominados, rachas y evolución de tus cuestionarios.',
      elementsMastered: 'Elementos dominados',
      quizzesCompleted: 'Sesiones completadas',
      avgAccuracy: 'Precisión media',
      studyStreak: 'Días de estudio',
      daysUnit: 'días',
      categoryMastery: 'Dominio por familia química',
      recentTrends: 'Evolución de precisión reciente',
      historyTableTitle: 'Historial de sesiones',
      noHistory: 'Aún no has completado sesiones de estudio. Inicia un cuestionario para registrar tu progreso.',
      dateCol: 'Fecha',
      modeCol: 'Modo',
      topicCol: 'Tema',
      scoreCol: 'Resultado',
      streakCol: 'Racha',
      durationCol: 'Tiempo',
      exportJson: 'Exportar JSON',
      clearProgress: 'Reiniciar historial',
      confirmClear: '¿Seguro que deseas borrar tu historial local de progreso?',
      recommendationTitle: 'Sugerencia de estudio',
      recommendationBody: (cat) => `Tu menor cobertura actual está en "${cat}". Explora esa familia o inicia un cuestionario enfocado.`,
    },
    reminders: {
      title: 'Recordatorios de Estudio',
      subtitle: 'Programa notificaciones locales para mantener tu hábito diario de química.',
      permissionStatus: 'Estado de permisos',
      granted: 'Concedido',
      denied: 'Bloqueado en navegador',
      defaultStatus: 'Pendiente de activar',
      unsupported: 'No soportado en este navegador (se usará alerta interna)',
      requestPermission: 'Activar notificaciones',
      enableLabel: 'Activar recordatorios automáticos',
      scheduleType: 'Frecuencia',
      dailyAt: 'Diario a una hora fija',
      everyMinutes: 'Intervalo periódico',
      timeLabel: 'Hora del recordatorio',
      intervalLabel: 'Repetir cada (minutos)',
      messageLabel: 'Mensaje del recordatorio',
      defaultMessage: 'Hora de repasar 10 elementos químicos en Atomia.',
      saveBtn: 'Guardar recordatorio',
      testBtn: 'Probar notificación ahora',
      savedToast: 'Recordatorio guardado correctamente.',
      testSent: 'Notificación de prueba enviada.',
      close: 'Cerrar',
    },
  },
  en: {
    nav: {
      table: 'Periodic Table',
      molecules: '3D Models',
      charts: 'Charts',
      study: 'Study Mode',
      progress: 'Progress',
      reminders: 'Reminders',
      mobileTable: 'Table',
      mobileMolecules: '3D',
      mobileCharts: 'Charts',
      mobileStudy: 'Study',
      mobileProgress: 'Progress',
    },
    toolbar: {
      offlineReady: 'Offline ready',
      offlineActive: 'Offline mode active — Local data',
      installApp: 'Install App',
      installIOS: 'Install on iOS',
      lightMode: 'Light theme',
      darkMode: 'Dark theme',
    },
    table: {
      title: 'Interactive Periodic Table',
      subtitle: 'Explore all 118 chemical elements with thermal, electronic properties, and real-time filters.',
      searchPlaceholder: 'Search element, symbol, or Z...',
      categoryLabel: 'Chemical family',
      allCategories: 'All families',
      groupLabel: 'IUPAC Group',
      allGroups: 'All (1–18)',
      blockLabel: 'Block',
      allBlocks: 'All',
      blocks: {
        s: 's-block',
        p: 'p-block',
        d: 'd-block',
        f: 'f-block',
      },
      stateLabel: 'Matter state',
      allStates: 'All',
      temperatureLabel: 'Simulated temperature',
      resetTemp: '298 K (STP)',
      electronegativityRange: 'Electronegativity (Pauling)',
      includeNoEn: 'Include unmeasured EN',
      colorBy: 'Color by',
      colorModes: {
        category: 'Category',
        block: 'Block (s, p, d, f)',
        electronegativity: 'Electronegativity',
        'atomic-radius': 'Atomic radius',
        ionization: 'Ionization energy',
      },
      resetFilters: 'Reset filters',
      showingCount: 'Showing',
      lanthanides: 'Lanthanides (57–71)',
      actinides: 'Actinides (89–103)',
      noResults: 'No elements match the active filters.',
      filtersButton: 'Filters',
      applyFilters: 'Show results',
      viewCards: 'Cards',
      viewGrid: '18×10 Grid',
    },
    detail: {
      atomicNumber: 'Atomic number',
      atomicMass: 'Atomic mass',
      block: 'Electron block',
      electronegativity: 'Electronegativity',
      stateAtTemp: 'State at simulated temp.',
      stateAtSTP: 'Standard state (STP)',
      electronConfig: 'Electron configuration',
      shells: 'Electron shells',
      meltingPoint: 'Melting point',
      boilingPoint: 'Boiling point',
      density: 'Density',
      ionizationEnergy: '1st Ionization energy',
      atomicRadius: 'Atomic radius',
      oxidationStates: 'Oxidation states',
      discoveredBy: 'Discovered by',
      year: 'Year',
      markMastered: 'Mark as mastered',
      mastered: 'Mastered',
      viewBohr3D: 'View 3D Bohr atom',
      close: 'Close',
      notAvailable: 'N/A',
      summaryTemplate: (name, number, category, state, group, period) =>
        `${name} (Z = ${number}) belongs to the ${category.toLowerCase()} family, located in group ${group} and period ${period}. At standard conditions it exists as a ${state.toLowerCase()}.`,
    },
    categories: {
      'alkali-metal': 'Alkali metals',
      'alkaline-earth': 'Alkaline earth metals',
      'transition-metal': 'Transition metals',
      'post-transition': 'Post-transition metals',
      metalloid: 'Metalloids',
      'reactive-nonmetal': 'Reactive nonmetals',
      'noble-gas': 'Noble gases',
      lanthanide: 'Lanthanides',
      actinide: 'Actinides',
      unknown: 'Unknown properties',
    },
    states: {
      solid: 'Solid',
      liquid: 'Liquid',
      gas: 'Gas',
    },
    molecules: {
      title: '3D Molecular & Atomic Viewer',
      subtitle: 'Offline three-dimensional models with real bond geometries and interactive atom picking.',
      renderMode: 'Model',
      ballAndStick: 'Ball & Stick',
      spaceFilling: 'Space-Filling (VdW)',
      bohrAtom: '3D Bohr Atom',
      selectMolecule: 'Molecule',
      selectElementAtom: '3D Element',
      autoRotate: 'Rotate',
      labels: 'Labels',
      resetCamera: 'Center',
      hideControls: 'Hide controls',
      showControls: 'Show controls',
      formula: 'Formula',
      molarMass: 'Molar mass',
      geometry: 'Geometry',
      bondAngle: 'Bond angle',
      polarity: 'Polarity',
      polar: 'Polar',
      nonpolar: 'Nonpolar',
      clickedAtom: 'Selected atom',
      openInTable: 'Open in table',
      categories: {
        inorganic: 'Inorganic',
        organic: 'Organic',
        biomolecule: 'Biomolecule',
        crystal: 'Crystal lattice',
      },
    },
    charts: {
      title: 'Interactive Periodic Trends',
      subtitle: 'Analyze periodic trends by atomic number and compare chemical metrics across elements.',
      trendChartTitle: 'Trend by Atomic Number (Z)',
      radarChartTitle: 'Multi-Property Comparison',
      metricLabel: 'Y-axis property',
      periodFilter: 'Period',
      allPeriods: 'All periods',
      metrics: {
        electronegativity: 'Electronegativity (Pauling)',
        ionizationEnergyEV: '1st Ionization energy',
        atomicRadiusPm: 'Atomic radius',
        meltingPointK: 'Melting point',
        boilingPointK: 'Boiling point',
        density: 'Density',
      },
      units: {
        electronegativity: 'χ',
        ionizationEnergyEV: 'eV',
        atomicRadiusPm: 'pm',
        meltingPointK: 'K',
        boilingPointK: 'K',
        density: 'g/cm³',
      },
      compareElements: 'Compare elements',
      elementA: 'Element A',
      elementB: 'Element B',
      elementC: 'Element C (optional)',
      noneOption: 'None',
      hoverPrompt: 'Hover or tap any data point to inspect exact values.',
    },
    study: {
      title: 'Study Mode & Quizzes',
      subtitle: 'Configure custom practice quizzes or active-recall flashcards completely offline.',
      modeLabel: 'Format',
      quizMode: 'Multiple choice quiz',
      flashcardMode: 'Flashcards',
      topicLabel: 'Study topic',
      scopeLabel: 'Element scope',
      countLabel: 'Question count',
      startSession: 'Start session',
      topics: {
        mixed: 'Mixed (all properties)',
        symbols: 'Symbols & names',
        numbers: 'Atomic numbers (Z)',
        categories: 'Chemical families',
        electronegativity: 'Electronegativity',
        states: 'States of matter',
      },
      scopes: {
        all: 'All 118 elements',
        'first-36': 'First 36 elements (H–Kr)',
        metals: 'Metals',
        nonmetals: 'Nonmetals & metalloids',
      },
      questionOf: 'Question',
      streak: 'Streak',
      score: 'Score',
      nextQuestion: 'Next',
      finishSession: 'Finish',
      revealAnswer: 'Reveal answer',
      knewIt: 'I knew it',
      needsReview: 'Review later',
      sessionComplete: 'Session complete',
      accuracy: 'Accuracy',
      bestStreak: 'Best streak',
      duration: 'Duration',
      tryAgain: 'Play again',
      backToSetup: 'Change settings',
      correctLabel: 'Correct',
      incorrectLabel: 'Incorrect',
      prompts: {
        symbolFor: (name) => `What is the chemical symbol for ${name}?`,
        nameForSymbol: (symbol) => `Which element has the symbol "${symbol}"?`,
        numberFor: (name, symbol) => `What is the atomic number (Z) of ${name} (${symbol})?`,
        categoryFor: (name, symbol) => `Which chemical family does ${name} (${symbol}) belong to?`,
        higherEn: () => `Which of these elements has the higher electronegativity?`,
        stateFor: (name, symbol) => `What state of matter is ${name} (${symbol}) at standard conditions (298 K)?`,
      },
      explanations: {
        symbol: (name, symbol, num) => `${name} is represented by "${symbol}" and has atomic number Z = ${num}.`,
        number: (name, symbol, num) => `${name} (${symbol}) has Z = ${num} because it contains ${num} protons.`,
        category: (name, cat, group) => `${name} belongs to ${cat.toLowerCase()} (group ${group}).`,
        en: (nameA, enA, nameB, enB) => `${nameA} has χ = ${enA.toFixed(2)}, higher than ${nameB} (χ = ${enB.toFixed(2)}) on the Pauling scale.`,
        state: (name, state) => `At 298 K and 1 atm, ${name} is a ${state.toLowerCase()}.`,
      },
    },
    progress: {
      title: 'Study History & Progress',
      subtitle: 'Local tracking of mastered elements, study streaks, and quiz accuracy over time.',
      elementsMastered: 'Elements mastered',
      quizzesCompleted: 'Sessions completed',
      avgAccuracy: 'Average accuracy',
      studyStreak: 'Study days',
      daysUnit: 'days',
      categoryMastery: 'Mastery by chemical family',
      recentTrends: 'Recent accuracy trend',
      historyTableTitle: 'Session history',
      noHistory: 'No study sessions recorded yet. Start a quiz to track your progress.',
      dateCol: 'Date',
      modeCol: 'Mode',
      topicCol: 'Topic',
      scoreCol: 'Result',
      streakCol: 'Streak',
      durationCol: 'Time',
      exportJson: 'Export JSON',
      clearProgress: 'Reset history',
      confirmClear: 'Are you sure you want to clear your local study progress?',
      recommendationTitle: 'Study suggestion',
      recommendationBody: (cat) => `Your lowest coverage is in "${cat}". Explore that family or launch a focused quiz.`,
    },
    reminders: {
      title: 'Study Reminders',
      subtitle: 'Schedule local notifications to keep a consistent daily chemistry habit.',
      permissionStatus: 'Permission status',
      granted: 'Granted',
      denied: 'Blocked by browser',
      defaultStatus: 'Not yet enabled',
      unsupported: 'Not supported here (in-app alert will be used)',
      requestPermission: 'Enable notifications',
      enableLabel: 'Enable scheduled reminders',
      scheduleType: 'Schedule',
      dailyAt: 'Daily at fixed time',
      everyMinutes: 'Recurring interval',
      timeLabel: 'Reminder time',
      intervalLabel: 'Repeat every (minutes)',
      messageLabel: 'Reminder message',
      defaultMessage: 'Time to review 10 chemical elements in Atomia.',
      saveBtn: 'Save reminder',
      testBtn: 'Send test notification',
      savedToast: 'Reminder settings saved.',
      testSent: 'Test notification triggered.',
      close: 'Close',
    },
  },
  fr: {
    nav: {
      table: 'Tableau Périodique',
      molecules: 'Modèles 3D',
      charts: 'Graphiques',
      study: 'Mode Étude',
      progress: 'Progrès',
      reminders: 'Rappels',
      mobileTable: 'Tableau',
      mobileMolecules: '3D',
      mobileCharts: 'Graphes',
      mobileStudy: 'Étude',
      mobileProgress: 'Progrès',
    },
    toolbar: {
      offlineReady: 'Disponible hors ligne',
      offlineActive: 'Mode hors ligne — Données locales',
      installApp: 'Installer',
      installIOS: 'Installer sur iOS',
      lightMode: 'Thème clair',
      darkMode: 'Thème sombre',
    },
    table: {
      title: 'Tableau Périodique Interactif',
      subtitle: 'Explorez les 118 éléments chimiques avec propriétés thermiques, électroniques et filtres en direct.',
      searchPlaceholder: 'Rechercher élément, symbole ou Z...',
      categoryLabel: 'Famille chimique',
      allCategories: 'Toutes les familles',
      groupLabel: 'Groupe IUPAC',
      allGroups: 'Tous (1–18)',
      blockLabel: 'Bloc',
      allBlocks: 'Tous',
      blocks: {
        s: 'Bloc s',
        p: 'Bloc p',
        d: 'Bloc d',
        f: 'Bloc f',
      },
      stateLabel: 'État physique',
      allStates: 'Tous',
      temperatureLabel: 'Température simulée',
      resetTemp: '298 K (CNTP)',
      electronegativityRange: 'Électronégativité (Pauling)',
      includeNoEn: 'Inclure sans valeur EN',
      colorBy: 'Colorer par',
      colorModes: {
        category: 'Catégorie',
        block: 'Bloc (s, p, d, f)',
        electronegativity: 'Électronégativité',
        'atomic-radius': 'Rayon atomique',
        ionization: "Énergie d'ionisation",
      },
      resetFilters: 'Réinitialiser',
      showingCount: 'Affichage',
      lanthanides: 'Lanthanides (57–71)',
      actinides: 'Actinides (89–103)',
      noResults: 'Aucun élément ne correspond aux filtres actifs.',
      filtersButton: 'Filtres',
      applyFilters: 'Appliquer',
      viewCards: 'Cartes',
      viewGrid: 'Grille 18×10',
    },
    detail: {
      atomicNumber: 'Numéro atomique',
      atomicMass: 'Masse atomique',
      block: 'Bloc électronique',
      electronegativity: 'Électronégativité',
      stateAtTemp: 'État à temp. simulée',
      stateAtSTP: 'État standard (CNTP)',
      electronConfig: 'Configuration électronique',
      shells: 'Couches électroniques',
      meltingPoint: 'Point de fusion',
      boilingPoint: "Point d'ébullition",
      density: 'Densité',
      ionizationEnergy: "1re Énergie d'ionisation",
      atomicRadius: 'Rayon atomique',
      oxidationStates: "États d'oxydation",
      discoveredBy: 'Découvert par',
      year: 'Année',
      markMastered: 'Marquer comme maîtrisé',
      mastered: 'Maîtrisé',
      viewBohr3D: 'Voir atome de Bohr 3D',
      close: 'Fermer',
      notAvailable: 'N/D',
      summaryTemplate: (name, number, category, state, group, period) =>
        `${name} (Z = ${number}) appartient à la famille des ${category.toLowerCase()}, groupe ${group}, période ${period}. À température ambiante, il est à l'état ${state.toLowerCase()}.`,
    },
    categories: {
      'alkali-metal': 'Métaux alcalins',
      'alkaline-earth': 'Alcalino-terreux',
      'transition-metal': 'Métaux de transition',
      'post-transition': 'Métaux pauvres',
      metalloid: 'Métalloïdes',
      'reactive-nonmetal': 'Non-métaux réactifs',
      'noble-gas': 'Gaz nobles',
      lanthanide: 'Lanthanides',
      actinide: 'Actinides',
      unknown: 'Propriétés inconnues',
    },
    states: {
      solid: 'Solide',
      liquid: 'Liquide',
      gas: 'Gaz',
    },
    molecules: {
      title: 'Visionneuse Moléculaire & Atomique 3D',
      subtitle: 'Modèles 3D hors ligne avec géométrie moléculaire réelle et sélection interactive des atomes.',
      renderMode: 'Modèle',
      ballAndStick: 'Boules et bâtonnets',
      spaceFilling: 'Compact (VdW)',
      bohrAtom: 'Atome Bohr 3D',
      selectMolecule: 'Molécule',
      selectElementAtom: 'Élément 3D',
      autoRotate: 'Rotation',
      labels: 'Étiquettes',
      resetCamera: 'Centrer',
      hideControls: 'Masquer contrôles',
      showControls: 'Afficher contrôles',
      formula: 'Formule',
      molarMass: 'Masse molaire',
      geometry: 'Géométrie',
      bondAngle: 'Angle de liaison',
      polarity: 'Polarité',
      polar: 'Polaire',
      nonpolar: 'Apolaire',
      clickedAtom: 'Atome sélectionné',
      openInTable: 'Voir dans le tableau',
      categories: {
        inorganic: 'Inorganique',
        organic: 'Organique',
        biomolecule: 'Biomolécule',
        crystal: 'Réseau cristallin',
      },
    },
    charts: {
      title: 'Tendances Périodiques Interactives',
      subtitle: 'Analysez les variations périodiques et comparez plusieurs éléments.',
      trendChartTitle: 'Tendance par Numéro Atomique (Z)',
      radarChartTitle: 'Comparaison Multivariée',
      metricLabel: 'Propriété axe Y',
      periodFilter: 'Période',
      allPeriods: 'Toutes les périodes',
      metrics: {
        electronegativity: 'Électronégativité (Pauling)',
        ionizationEnergyEV: "1re Énergie d'ionisation",
        atomicRadiusPm: 'Rayon atomique',
        meltingPointK: 'Point de fusion',
        boilingPointK: "Point d'ébullition",
        density: 'Densité',
      },
      units: {
        electronegativity: 'χ',
        ionizationEnergyEV: 'eV',
        atomicRadiusPm: 'pm',
        meltingPointK: 'K',
        boilingPointK: 'K',
        density: 'g/cm³',
      },
      compareElements: 'Comparer des éléments',
      elementA: 'Élément A',
      elementB: 'Élément B',
      elementC: 'Élément C (optionnel)',
      noneOption: 'Aucun',
      hoverPrompt: 'Survolez ou touchez un point du graphique pour voir les valeurs.',
    },
    study: {
      title: "Mode Étude & Quiz",
      subtitle: 'Configurez des quiz ou cartes mémoire personnalisés entièrement hors ligne.',
      modeLabel: 'Format',
      quizMode: 'Quiz à choix multiples',
      flashcardMode: 'Cartes mémoire',
      topicLabel: "Sujet d'étude",
      scopeLabel: "Ensemble d'éléments",
      countLabel: 'Nombre de questions',
      startSession: 'Démarrer',
      topics: {
        mixed: 'Mixte (toutes propriétés)',
        symbols: 'Symboles et noms',
        numbers: 'Numéros atomiques (Z)',
        categories: 'Familles chimiques',
        electronegativity: 'Électronégativité',
        states: 'États de la matière',
      },
      scopes: {
        all: 'Tous les 118 éléments',
        'first-36': '36 premiers éléments (H–Kr)',
        metals: 'Métaux',
        nonmetals: 'Non-métaux et métalloïdes',
      },
      questionOf: 'Question',
      streak: 'Série',
      score: 'Score',
      nextQuestion: 'Suivant',
      finishSession: 'Terminer',
      revealAnswer: 'Voir la réponse',
      knewIt: 'Je savais',
      needsReview: 'À revoir',
      sessionComplete: 'Session terminée',
      accuracy: 'Précision',
      bestStreak: 'Meilleure série',
      duration: 'Durée',
      tryAgain: 'Recommencer',
      backToSetup: 'Modifier les options',
      correctLabel: 'Correct',
      incorrectLabel: 'Incorrect',
      prompts: {
        symbolFor: (name) => `Quel est le symbole chimique de ${name} ?`,
        nameForSymbol: (symbol) => `Quel élément correspond au symbole « ${symbol} » ?`,
        numberFor: (name, symbol) => `Quel est le numéro atomique (Z) de ${name} (${symbol}) ?`,
        categoryFor: (name, symbol) => `À quelle famille appartient ${name} (${symbol}) ?`,
        higherEn: () => `Lequel de ces éléments a la plus grande électronégativité ?`,
        stateFor: (name, symbol) => `Quel est l'état de ${name} (${symbol}) à 298 K ?`,
      },
      explanations: {
        symbol: (name, symbol, num) => `${name} a pour symbole « ${symbol} » et numéro atomique Z = ${num}.`,
        number: (name, symbol, num) => `${name} (${symbol}) possède ${num} protons (Z = ${num}).`,
        category: (name, cat, group) => `${name} appartient aux ${cat.toLowerCase()} (groupe ${group}).`,
        en: (nameA, enA, nameB, enB) => `${nameA} a χ = ${enA.toFixed(2)}, supérieur à ${nameB} (χ = ${enB.toFixed(2)}).`,
        state: (name, state) => `À 298 K et 1 atm, ${name} est à l'état ${state.toLowerCase()}.`,
      },
    },
    progress: {
      title: 'Historique et Progrès',
      subtitle: 'Suivi local des éléments maîtrisés et de votre progression aux quiz.',
      elementsMastered: 'Éléments maîtrisés',
      quizzesCompleted: 'Sessions terminées',
      avgAccuracy: 'Précision moyenne',
      studyStreak: "Jours d'étude",
      daysUnit: 'jours',
      categoryMastery: 'Maîtrise par famille chimique',
      recentTrends: 'Évolution récente',
      historyTableTitle: 'Historique des sessions',
      noHistory: 'Aucune session enregistrée. Lancez un quiz pour suivre vos progrès.',
      dateCol: 'Date',
      modeCol: 'Mode',
      topicCol: 'Sujet',
      scoreCol: 'Résultat',
      streakCol: 'Série',
      durationCol: 'Durée',
      exportJson: 'Exporter JSON',
      clearProgress: 'Réinitialiser',
      confirmClear: 'Voulez-vous vraiment effacer votre historique local ?',
      recommendationTitle: 'Conseil de révision',
      recommendationBody: (cat) => `Votre couverture la plus faible concerne « ${cat} ». Explorez cette famille ou lancez un quiz ciblé.`,
    },
    reminders: {
      title: "Rappels d'Étude",
      subtitle: 'Programmez des notifications locales pour réviser chaque jour.',
      permissionStatus: 'Statut des permissions',
      granted: 'Accordé',
      denied: 'Bloqué par le navigateur',
      defaultStatus: 'En attente',
      unsupported: 'Non supporté (alerte interne utilisée)',
      requestPermission: 'Activer les notifications',
      enableLabel: 'Activer les rappels automatiques',
      scheduleType: 'Fréquence',
      dailyAt: 'Quotidien à heure fixe',
      everyMinutes: 'Intervalle régulier',
      timeLabel: 'Heure du rappel',
      intervalLabel: 'Répéter toutes les (minutes)',
      messageLabel: 'Message du rappel',
      defaultMessage: 'Il est temps de réviser 10 éléments dans Atomia.',
      saveBtn: 'Enregistrer',
      testBtn: 'Tester maintenant',
      savedToast: 'Rappel enregistré.',
      testSent: 'Notification de test envoyée.',
      close: 'Fermer',
    },
  },
  pt: {
    nav: {
      table: 'Tabela Periódica',
      molecules: 'Modelos 3D',
      charts: 'Gráficos',
      study: 'Modo Estudo',
      progress: 'Progresso',
      reminders: 'Lembretes',
      mobileTable: 'Tabela',
      mobileMolecules: '3D',
      mobileCharts: 'Gráficos',
      mobileStudy: 'Estudo',
      mobileProgress: 'Progresso',
    },
    toolbar: {
      offlineReady: 'Disponível offline',
      offlineActive: 'Modo offline ativo — Dados locais',
      installApp: 'Instalar App',
      installIOS: 'Instalar no iOS',
      lightMode: 'Tema claro',
      darkMode: 'Tema escuro',
    },
    table: {
      title: 'Tabela Periódica Interativa',
      subtitle: 'Explore todos os 118 elementos químicos com propriedades térmicas, eletrônicas e filtros ao vivo.',
      searchPlaceholder: 'Buscar elemento, símbolo ou Z...',
      categoryLabel: 'Família química',
      allCategories: 'Todas as famílias',
      groupLabel: 'Grupo IUPAC',
      allGroups: 'Todos (1–18)',
      blockLabel: 'Bloco',
      allBlocks: 'Todos',
      blocks: {
        s: 'Bloco s',
        p: 'Bloco p',
        d: 'Bloco d',
        f: 'Bloco f',
      },
      stateLabel: 'Estado físico',
      allStates: 'Todos',
      temperatureLabel: 'Temperatura simulada',
      resetTemp: '298 K (CNTP)',
      electronegativityRange: 'Eletronegatividade (Pauling)',
      includeNoEn: 'Incluir sem valor EN',
      colorBy: 'Colorir por',
      colorModes: {
        category: 'Categoria',
        block: 'Bloco (s, p, d, f)',
        electronegativity: 'Eletronegatividade',
        'atomic-radius': 'Raio atômico',
        ionization: 'Energia de ionização',
      },
      resetFilters: 'Limpar filtros',
      showingCount: 'Mostrando',
      lanthanides: 'Lantanídeos (57–71)',
      actinides: 'Actinídeos (89–103)',
      noResults: 'Nenhum elemento corresponde aos filtros atuais.',
      filtersButton: 'Filtros',
      applyFilters: 'Ver resultados',
      viewCards: 'Cartões',
      viewGrid: 'Grade 18×10',
    },
    detail: {
      atomicNumber: 'Número atômico',
      atomicMass: 'Massa atômica',
      block: 'Bloco eletrônico',
      electronegativity: 'Eletronegatividade',
      stateAtTemp: 'Estado na temp. simulada',
      stateAtSTP: 'Estado padrão (CNTP)',
      electronConfig: 'Configuração eletrônica',
      shells: 'Camadas eletrônicas',
      meltingPoint: 'Ponto de fusão',
      boilingPoint: 'Ponto de ebulição',
      density: 'Densidade',
      ionizationEnergy: '1ª Energia de ionização',
      atomicRadius: 'Raio atômico',
      oxidationStates: 'Estados de oxidação',
      discoveredBy: 'Descoberto por',
      year: 'Ano',
      markMastered: 'Marcar como dominado',
      mastered: 'Dominado',
      viewBohr3D: 'Ver átomo de Bohr 3D',
      close: 'Fechar',
      notAvailable: 'N/D',
      summaryTemplate: (name, number, category, state, group, period) =>
        `${name} (Z = ${number}) pertence à família de ${category.toLowerCase()}, no grupo ${group} e período ${period}. Em condições padrão encontra-se no estado ${state.toLowerCase()}.`,
    },
    categories: {
      'alkali-metal': 'Metais alcalinos',
      'alkaline-earth': 'Alcalino-terrosos',
      'transition-metal': 'Metais de transição',
      'post-transition': 'Outros metais',
      metalloid: 'Semimetais',
      'reactive-nonmetal': 'Não metais reativos',
      'noble-gas': 'Gases nobres',
      lanthanide: 'Lantanídeos',
      actinide: 'Actinídeos',
      unknown: 'Propriedades desconhecidas',
    },
    states: {
      solid: 'Sólido',
      liquid: 'Líquido',
      gas: 'Gás',
    },
    molecules: {
      title: 'Visualizador Molecular e Atômico 3D',
      subtitle: 'Modelos tridimensionais offline com geometria real e seleção interativa de átomos.',
      renderMode: 'Modelo',
      ballAndStick: 'Bolas e varetas',
      spaceFilling: 'Espaço preenchido (VdW)',
      bohrAtom: 'Átomo Bohr 3D',
      selectMolecule: 'Molécula',
      selectElementAtom: 'Elemento 3D',
      autoRotate: 'Girar',
      labels: 'Rótulos',
      resetCamera: 'Centralizar',
      hideControls: 'Ocultar controles',
      showControls: 'Mostrar controles',
      formula: 'Fórmula',
      molarMass: 'Massa molar',
      geometry: 'Geometria',
      bondAngle: 'Ângulo de ligação',
      polarity: 'Polaridade',
      polar: 'Polar',
      nonpolar: 'Apolar',
      clickedAtom: 'Átomo selecionado',
      openInTable: 'Ver na tabela',
      categories: {
        inorganic: 'Inorgânica',
        organic: 'Orgânica',
        biomolecule: 'Biomolécula',
        crystal: 'Rede cristalina',
      },
    },
    charts: {
      title: 'Tendências Periódicas Interativas',
      subtitle: 'Analise tendências por número atômico e compare propriedades químicas entre elementos.',
      trendChartTitle: 'Tendência por Número Atômico (Z)',
      radarChartTitle: 'Comparação Multivariável',
      metricLabel: 'Propriedade no eixo Y',
      periodFilter: 'Período',
      allPeriods: 'Todos os períodos',
      metrics: {
        electronegativity: 'Eletronegatividade (Pauling)',
        ionizationEnergyEV: '1ª Energia de ionização',
        atomicRadiusPm: 'Raio atômico',
        meltingPointK: 'Ponto de fusão',
        boilingPointK: 'Ponto de ebulição',
        density: 'Densidade',
      },
      units: {
        electronegativity: 'χ',
        ionizationEnergyEV: 'eV',
        atomicRadiusPm: 'pm',
        meltingPointK: 'K',
        boilingPointK: 'K',
        density: 'g/cm³',
      },
      compareElements: 'Comparar elementos',
      elementA: 'Elemento A',
      elementB: 'Elemento B',
      elementC: 'Elemento C (opcional)',
      noneOption: 'Nenhum',
      hoverPrompt: 'Passe o mouse ou toque em qualquer ponto para inspecionar.',
    },
    study: {
      title: 'Modo de Estudo e Questionários',
      subtitle: 'Configure questionários ou flashcards personalizados totalmente offline.',
      modeLabel: 'Formato',
      quizMode: 'Questionário',
      flashcardMode: 'Cartões de memória',
      topicLabel: 'Tema de estudo',
      scopeLabel: 'Escopo de elementos',
      countLabel: 'Quantidade de perguntas',
      startSession: 'Iniciar sessão',
      topics: {
        mixed: 'Misto (todas as propriedades)',
        symbols: 'Símbolos e nomes',
        numbers: 'Números atômicos (Z)',
        categories: 'Famílias químicas',
        electronegativity: 'Eletronegatividade',
        states: 'Estados da matéria',
      },
      scopes: {
        all: 'Todos os 118 elementos',
        'first-36': 'Primeiros 36 elementos (H–Kr)',
        metals: 'Metais',
        nonmetals: 'Não metais e semimetais',
      },
      questionOf: 'Pergunta',
      streak: 'Sequência',
      score: 'Acertos',
      nextQuestion: 'Próxima',
      finishSession: 'Finalizar',
      revealAnswer: 'Mostrar resposta',
      knewIt: 'Eu sabia',
      needsReview: 'Revisar depois',
      sessionComplete: 'Sessão concluída',
      accuracy: 'Precisão',
      bestStreak: 'Melhor sequência',
      duration: 'Duração',
      tryAgain: 'Tentar novamente',
      backToSetup: 'Mudar configuração',
      correctLabel: 'Correto',
      incorrectLabel: 'Incorreto',
      prompts: {
        symbolFor: (name) => `Qual é o símbolo químico de ${name}?`,
        nameForSymbol: (symbol) => `Qual elemento corresponde ao símbolo "${symbol}"?`,
        numberFor: (name, symbol) => `Qual é o número atômico (Z) de ${name} (${symbol})?`,
        categoryFor: (name, symbol) => `A qual família química pertence ${name} (${symbol})?`,
        higherEn: () => `Qual destes elementos tem maior eletronegatividade?`,
        stateFor: (name, symbol) => `Em qual estado ${name} (${symbol}) se encontra a 298 K?`,
      },
      explanations: {
        symbol: (name, symbol, num) => `${name} é representado por "${symbol}" e tem número atômico Z = ${num}.`,
        number: (name, symbol, num) => `${name} (${symbol}) possui ${num} prótons (Z = ${num}).`,
        category: (name, cat, group) => `${name} pertence a ${cat.toLowerCase()} (grupo ${group}).`,
        en: (nameA, enA, nameB, enB) => `${nameA} tem χ = ${enA.toFixed(2)}, maior que ${nameB} (χ = ${enB.toFixed(2)}).`,
        state: (name, state) => `A 298 K e 1 atm, ${name} está no estado ${state.toLowerCase()}.`,
      },
    },
    progress: {
      title: 'Histórico e Progresso',
      subtitle: 'Acompanhamento local dos elementos dominados e evolução nos questionários.',
      elementsMastered: 'Elementos dominados',
      quizzesCompleted: 'Sessões concluídas',
      avgAccuracy: 'Precisão média',
      studyStreak: 'Dias de estudo',
      daysUnit: 'dias',
      categoryMastery: 'Domínio por família química',
      recentTrends: 'Evolução recente',
      historyTableTitle: 'Histórico de sessões',
      noHistory: 'Nenhuma sessão registrada ainda. Inicie um questionário para registrar seu progresso.',
      dateCol: 'Data',
      modeCol: 'Modo',
      topicCol: 'Tema',
      scoreCol: 'Resultado',
      streakCol: 'Sequência',
      durationCol: 'Tempo',
      exportJson: 'Exportar JSON',
      clearProgress: 'Reiniciar histórico',
      confirmClear: 'Deseja realmente apagar seu histórico local de progresso?',
      recommendationTitle: 'Sugestão de estudo',
      recommendationBody: (cat) => `Sua menor cobertura atual está em "${cat}". Explore essa família ou inicie um quiz focado.`,
    },
    reminders: {
      title: 'Lembretes de Estudo',
      subtitle: 'Agende notificações locais para manter sua rotina diária de química.',
      permissionStatus: 'Status da permissão',
      granted: 'Concedida',
      denied: 'Bloqueada pelo navegador',
      defaultStatus: 'Pendente',
      unsupported: 'Não suportado (alerta interno será usado)',
      requestPermission: 'Ativar notificações',
      enableLabel: 'Ativar lembretes automáticos',
      scheduleType: 'Frequência',
      dailyAt: 'Diário em horário fixo',
      everyMinutes: 'Intervalo recorrente',
      timeLabel: 'Horário do lembrete',
      intervalLabel: 'Repetir a cada (minutos)',
      messageLabel: 'Mensagem do lembrete',
      defaultMessage: 'Hora de revisar 10 elementos químicos no Atomia.',
      saveBtn: 'Salvar lembrete',
      testBtn: 'Testar notificação agora',
      savedToast: 'Lembrete salvo com sucesso.',
      testSent: 'Notificação de teste enviada.',
      close: 'Fechar',
    },
  },
};
