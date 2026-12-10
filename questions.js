const TEMAS = [
  {
    "id": 1,
    "titulo": "Tema 1: Significado del Derecho del Trabajo"
  },
  {
    "id": 2,
    "titulo": "Tema 2: Fuentes del Derecho del Trabajo"
  },
  {
    "id": 3,
    "titulo": "Tema 3: La aplicación de la norma laboral"
  },
  {
    "id": 4,
    "titulo": "Tema 4: El contrato de trabajo: sujetos y nacimiento"
  },
  {
    "id": 5,
    "titulo": "Tema 5: Modalidades de contratación"
  },
  {
    "id": 6,
    "titulo": "Tema 6: El salario"
  },
  {
    "id": 7,
    "titulo": "Tema 7: Obligaciones de las partes"
  },
  {
    "id": 8,
    "titulo": "Tema 8: Derechos y poderes del empresario"
  },
  {
    "id": 9,
    "titulo": "Tema 9: El factor tiempo en el contrato de trabajo"
  },
  {
    "id": 10,
    "titulo": "Tema 10: Continuidad del contrato de trabajo"
  },
  {
    "id": 11,
    "titulo": "Tema 11: Extinción del contrato de trabajo"
  },
  {
    "id": 12,
    "titulo": "Tema 12: Participación colectiva y representación"
  },
  {
    "id": 13,
    "titulo": "Tema 13: El convenio colectivo"
  },
  {
    "id": 14,
    "titulo": "Tema 14: Conflicto colectivo y medidas de presión"
  },
  {
    "id": 15,
    "titulo": "Tema 15: La Seguridad Social"
  },
  {
    "id": 16,
    "titulo": "Tema 16: El Régimen General de la Seguridad Social"
  },
  {
    "id": 17,
    "titulo": "Tema 17: La acción protectora del Régimen General"
  }
];

const QUESTIONS = [
  {
    "id": 1,
    "tema": 1,
    "pregunta": "¿Cuál es el rasgo genuino que singulariza al Derecho del Trabajo frente a otras disciplinas jurídicas, con independencia del concepto amplio o estricto que se adopte?",
    "opciones": [
      "La regulación exclusiva del trabajo autónomo y las profesiones liberales.",
      "La equiparación absoluta de empresario y trabajador mediante el principio de autonomía civil.",
      "Su finalidad tuitiva y protectora de la parte débil de la relación laboral (la persona trabajadora).",
      "La prohibición de la negociación colectiva en favor de la intervención estatal."
    ],
    "correcta": 2,
    "justificacion": "El Derecho del Trabajo se singulariza por su función tuitiva o protectora de la persona trabajadora como parte débil de la relación laboral, concretada en una normativa mínima de orden público laboral (Tema 1, epígrafe 1)."
  },
  {
    "id": 2,
    "tema": 1,
    "pregunta": "Según el art. 1.1 del Estatuto de los Trabajadores (ET), ¿cómo operan las cinco notas definitorias de la relación laboral (personal, voluntario, retribuido, dependiente y por cuenta ajena)?",
    "opciones": [
      "Basta con que concurran la dependencia y la retribución.",
      "Son acumulativas y necesarias: la falta de cualquiera de ellas excluye la relación del ámbito laboral.",
      "Son alternativas: la ausencia de una se compensa con la mayor intensidad de las demás.",
      "Solo se exigen en contratos indefinidos, no en temporales ni formativos."
    ],
    "correcta": 1,
    "justificacion": "Las cinco notas extraídas del art. 1.1 ET (personal, voluntario, retribuido, dependiente y por cuenta ajena) son acumulativas y necesarias. Si falta una sola, la relación queda fuera del Derecho del Trabajo."
  },
  {
    "id": 3,
    "tema": 1,
    "pregunta": "El carácter personalísimo ('intuitu personae') de la prestación laboral implica que:",
    "opciones": [
      "El trabajador puede ser sustituido libremente por un familiar si avisa con 24 horas de antelación.",
      "El trabajador debe prestar el servicio en primera persona y no puede hacerse sustituir por un tercero.",
      "El empresario no puede delegar su poder de dirección en ningún directivo.",
      "Solo las personas jurídicas pueden ser contratadas como trabajadoras."
    ],
    "correcta": 1,
    "justificacion": "La nota de trabajo personal ('intuitu personae') exige que la prestación se realice por la propia persona trabajadora contratada, sin que pueda ser sustituida por un tercero para cumplir su obligación."
  },
  {
    "id": 4,
    "tema": 1,
    "pregunta": "¿En qué momentos de la relación laboral se manifiesta la nota de voluntariedad?",
    "opciones": [
      "Exclusivamente en el momento de la extinción del contrato.",
      "Solo en el nacimiento y durante el desarrollo, pues el trabajador no puede dimitir libremente.",
      "En el nacimiento (consentimiento), durante el desarrollo y en la extinción (dimisión del trabajador, art. 49.1.d ET).",
      "Únicamente en el momento de firmar el contrato inicial."
    ],
    "correcta": 2,
    "justificacion": "La voluntariedad (contraria al trabajo forzoso, art. 1.3.b ET y arts. 1.1, 25.2 y 35 CE) informa toda la relación laboral: en su nacimiento (consentimiento, art. 1.261 CC), durante su desarrollo y en su extinción (dimisión ex art. 49.1.d ET)."
  },
  {
    "id": 5,
    "tema": 1,
    "pregunta": "¿Qué manifestación de la ajenidad implica que los riesgos económicos de la actividad recaen sobre quien se apropia del producto y no sobre el trabajador?",
    "opciones": [
      "Ajenidad en los medios.",
      "Ajenidad en los frutos.",
      "Ajenidad en el mercado.",
      "Ajenidad en los riesgos."
    ],
    "correcta": 3,
    "justificacion": "La ajenidad presenta varios planos: en los frutos (la utilidad patrimonial pasa al empresario), en los riesgos (las pérdidas o riesgos económicos recaen sobre el empresario), en los medios (herramientas de la empresa) y en el mercado (el trabajador no contrata directamente con el consumidor final)."
  },
  {
    "id": 6,
    "tema": 1,
    "pregunta": "En los trabajos altamente cualificados o en entornos de descentralización productiva, ¿cómo debe interpretarse la nota de dependencia según la jurisprudencia?",
    "opciones": [
      "En sentido estricto: requiere fichaje rígido y órdenes minuciosas minuto a minuto.",
      "En sentido amplio: como inserción en el ámbito de organización y dirección del empresario y sujeción al poder directivo y disciplinario.",
      "Se sustituye exclusivamente por el criterio de exclusividad horaria.",
      "Desaparece por completo y convierte automáticamente al profesional en TRADE."
    ],
    "correcta": 1,
    "justificacion": "En trabajos altamente cualificados (médicos, ingenieros, abogados de empresa) o descentralizados, la dependencia se interpreta en sentido amplio como subordinación al poder directivo y disciplinario e inserción en la organización empresarial, apoyándose en indicios."
  },
  {
    "id": 7,
    "tema": 1,
    "pregunta": "Para distinguir una beca de formación (o práctica no laboral del RD 1543/2011) de un verdadero contrato de trabajo, ¿cuál es el elemento diferenciador decisivo según el Tribunal Supremo?",
    "opciones": [
      "La edad del becario, que debe ser siempre menor de 25 años.",
      "La existencia o no de una cuantía económica mensual.",
      "La causa del vínculo: facilitar la formación del becario frente al intercambio de trabajo por salario en tareas propias de una categoría profesional.",
      "El nombre que las partes hayan puesto en el documento ('convenio de beca')."
    ],
    "correcta": 2,
    "justificacion": "Según la doctrina del TS, el elemento clave en las becas es la causa: si la finalidad es formativa sin incorporar resultados productivos propios de una categoría profesional, es beca; si realiza funciones ordinarias de un puesto, la relación es laboral (principio de primacía de la realidad)."
  },
  {
    "id": 8,
    "tema": 1,
    "pregunta": "¿Qué significa el principio de realismo jurídico (o primacía de la realidad) al calificar una relación entre trabajo asalariado y autónomo?",
    "opciones": [
      "Que los contratos verbales siempre se presumen mercantiles.",
      "Que la calificación jurídica depende del contenido obligacional real y efectivo, no de la denominación dada por las partes.",
      "Que prevalece el 'nomen iuris' o denominación elegida por las partes en el contrato escrito.",
      "Que solo el Ministerio de Trabajo puede calificar un contrato como laboral."
    ],
    "correcta": 1,
    "justificacion": "Por el principio de realismo jurídico (primacía de la realidad), la naturaleza de la relación no depende del 'nomen iuris' elegido por las partes, sino de los hechos reales y de la concurrencia efectiva de las notas de laboralidad (dependencia y ajenidad)."
  },
  {
    "id": 9,
    "tema": 1,
    "pregunta": "¿Qué porcentaje mínimo de ingresos debe obtener un Trabajador Autónomo Económicamente Dependiente (TRADE) directamente de un solo cliente según el art. 11.1 de la LETA (Ley 20/2007)?",
    "opciones": [
      "El 100 % de sus ingresos obligatoriamente.",
      "Al menos el 60 % de sus ingresos.",
      "Al menos el 75 % de sus ingresos.",
      "Al menos el 50 % de sus ingresos."
    ],
    "correcta": 2,
    "justificacion": "El art. 11.1 de la Ley 20/2007 (LETA) define al TRADE como el trabajador autónomo que realiza una actividad económica o profesional a título lucrativo y de forma habitual, personal, directa y predominante para una persona física o jurídica, denominada cliente, del que depende económicamente por percibir de él, al menos, el 75 % de sus ingresos."
  },
  {
    "id": 10,
    "tema": 1,
    "pregunta": "Respecto al régimen jurídico del TRADE, ¿cuál de las siguientes afirmaciones es CORRECTA?",
    "opciones": [
      "Su contrato con el cliente puede ser verbal y los litigios los resuelve la jurisdicción civil.",
      "Puede tener hasta dos trabajadores asalariados a su cargo y subcontratar libremente.",
      "Debe formalizar su contrato por escrito, tiene derecho a al menos 18 días hábiles de interrupción anual y sus litigios van a la jurisdicción social.",
      "Está sometido al poder de dirección del empresario con dependencia jurídica plena y se rige por el ET."
    ],
    "correcta": 2,
    "justificacion": "El TRADE carece de dependencia jurídica (tiene subordinación económica, no laboral), no puede tener trabajadores a su cargo ni subcontratar, aporta medios propios, su contrato es obligatoriamente escrito (art. 12.1 LETA), tiene mínimo 18 días hábiles de descanso anual (art. 14 LETA) y sus litigios competen al orden jurisdiccional social (art. 17 LETA)."
  },
  {
    "id": 11,
    "tema": 1,
    "pregunta": "¿Cuál es la fuente negocial específica del TRADE prevista en la LETA y qué eficacia tiene?",
    "opciones": [
      "El acuerdo de interés profesional, que carece de la eficacia 'erga omnes' propia de los convenios colectivos estatutarios.",
      "El pacto de exclusividad del art. 21 ET.",
      "El reglamento interno del cliente, aprobado unilateralmente.",
      "El convenio colectivo estatutario, con eficacia 'erga omnes'."
    ],
    "correcta": 0,
    "justificacion": "Los acuerdos de interés profesional, celebrados entre asociaciones o sindicatos de TRADE y las empresas clientes, constituyen la fuente negocial específica del TRADE, pero carecen de la eficacia general ('erga omnes') de los convenios colectivos estatutarios."
  },
  {
    "id": 12,
    "tema": 2,
    "pregunta": "El art. 3.1 del Estatuto de los Trabajadores enumera las fuentes de la relación laboral. ¿Cuál de las siguientes afirmaciones es correcta respecto a dicha enumeración?",
    "opciones": [
      "Es exhaustiva e incluye expresamente la Constitución Española y los Reglamentos de la UE.",
      "Otorga carácter supletorio al convenio colectivo frente a la costumbre local.",
      "Incluye la voluntad de las partes (contrato), que es fuente de obligaciones pero no fuente del Derecho.",
      "Sitúa a los usos y costumbres por encima del convenio colectivo."
    ],
    "correcta": 2,
    "justificacion": "El art. 3.1 ET recoge: disposiciones legales y reglamentarias del Estado, convenios colectivos, voluntad de las partes (fuente de obligaciones, no de Derecho en sentido estricto) y usos y costumbres locales y profesionales. No es exhaustiva porque omite la CE y el Derecho internacional/UE."
  },
  {
    "id": 13,
    "tema": 2,
    "pregunta": "Según el art. 149.1.7.ª de la Constitución Española, la competencia sobre legislación laboral corresponde:",
    "opciones": [
      "A los Ayuntamientos y Diputaciones Provinciales.",
      "A los sindicatos más representativos por delegación constitucional.",
      "En exclusiva al Estado, sin perjuicio de su ejecución por los órganos de las Comunidades Autónomas.",
      "De forma exclusiva a las Comunidades Autónomas."
    ],
    "correcta": 2,
    "justificacion": "El art. 149.1.7.ª CE atribuye al Estado la competencia exclusiva sobre la legislación laboral, sin perjuicio de su ejecución por los órganos de las Comunidades Autónomas."
  },
  {
    "id": 14,
    "tema": 2,
    "pregunta": "¿Cuáles son los dos derechos laborales reconocidos como derechos fundamentales (Sección 1.ª, Cap. II, Título I CE) con protección reforzada mediante recurso de amparo y desarrollo por Ley Orgánica?",
    "opciones": [
      "El derecho a la Seguridad Social (art. 41 CE) y al pleno empleo (art. 40 CE).",
      "El derecho a adoptar medidas de conflicto colectivo (art. 37.2 CE) y la libertad de empresa (art. 38 CE).",
      "La libertad sindical (art. 28.1 CE) y el derecho de huelga (art. 28.2 CE).",
      "El derecho al trabajo (art. 35 CE) y el derecho a la negociación colectiva (art. 37.1 CE)."
    ],
    "correcta": 2,
    "justificacion": "En el ámbito laboral específico, la libertad sindical (art. 28.1 CE) y el derecho de huelga (art. 28.2 CE) son derechos fundamentales de la Sección 1.ª, Cap. II, Tít. I CE, protegidos por Ley Orgánica, procedimiento preferente y sumario y recurso de amparo ante el TC. Los arts. 35 y 37 no son derechos fundamentales de esa sección."
  },
  {
    "id": 15,
    "tema": 2,
    "pregunta": "¿Cuál es la relación entre una Ley Orgánica y una Ley Ordinaria en el ordenamiento jurídico español?",
    "opciones": [
      "La Ley Ordinaria es superior si es posterior en el tiempo.",
      "La Ley Orgánica solo regula reglamentos de la Seguridad Social.",
      "No rige el principio de jerarquía entre ellas, sino el principio de competencia por razón de la materia reservada por la CE.",
      "La Ley Orgánica es jerárquicamente superior a la Ley Ordinaria."
    ],
    "correcta": 2,
    "justificacion": "Entre Ley Orgánica y Ley Ordinaria no hay relación de jerarquía, sino de competencia material (materias reservadas por la CE, como los derechos fundamentales: p. ej. la LOLS de 1985 para el art. 28.1 CE, mientras que el ET es ley ordinaria)."
  },
  {
    "id": 16,
    "tema": 2,
    "pregunta": "El Estatuto de los Trabajadores (RDLeg 2/2015) y la Ley General de la Seguridad Social (RDLeg 8/2015) son formalmente:",
    "opciones": [
      "Decretos Legislativos (textos refundidos) dictados por el Gobierno previa delegación de las Cortes.",
      "Decretos-leyes convalidados por el Senado.",
      "Reales Decretos reglamentarios del Consejo de Ministros.",
      "Leyes Orgánicas aprobadas por mayoría absoluta."
    ],
    "correcta": 0,
    "justificacion": "Tanto el ET (RDLeg 2/2015) como la LGSS (RDLeg 8/2015) son Decretos Legislativos (en concreto, textos refundidos aprobados por el Gobierno mediante delegación expresa de las Cortes Generales)."
  },
  {
    "id": 17,
    "tema": 2,
    "pregunta": "Sobre el Decreto-ley en materia laboral, señale la afirmación correcta:",
    "opciones": [
      "Requiere autorización previa de las Cortes antes de su aprobación por el Gobierno.",
      "Se dicta por el Gobierno en caso de extraordinaria y urgente necesidad y debe ser convalidado por el Congreso en el plazo de 1 mes (30 días).",
      "Puede regular libremente los derechos fundamentales del Título I CE, como la libertad sindical.",
      "Tiene rango reglamentario inferior a la Orden Ministerial."
    ],
    "correcta": 1,
    "justificacion": "El Decreto-ley no requiere habilitación previa: lo aprueba el Gobierno ante extraordinaria y urgente necesidad, tiene fuerza de ley, no puede afectar a materias excluidas (entre ellas, derechos del Título I CE) y debe ser convalidado por el Congreso en el plazo de un mes."
  },
  {
    "id": 18,
    "tema": 2,
    "pregunta": "¿Cuál es la eficacia jurídica de un convenio colectivo extraestatutario frente a un convenio colectivo estatutario (Título III ET)?",
    "opciones": [
      "Ambos tienen eficacia normativa 'erga omnes' para todos los trabajadores del sector.",
      "El extraestatutario prevalece siempre sobre el estatutario.",
      "El extraestatutario carece de eficacia 'erga omnes': solo vincula a los afiliados a los sindicatos firmantes y a quienes se adhieran.",
      "El extraestatutario es ilegal y nulo de pleno derecho en España."
    ],
    "correcta": 2,
    "justificacion": "Conforme al art. 82.3 ET, el convenio estatutario tiene eficacia normativa general ('erga omnes'). El extraestatutario es lícito pero tiene eficacia contractual limitada: solo obliga a las empresas y trabajadores afiliados a las organizaciones firmantes (o adheridos), siendo nulas sus cláusulas de generalidad."
  },
  {
    "id": 19,
    "tema": 2,
    "pregunta": "¿Qué peculiaridad presenta la costumbre laboral (art. 3.4 ET) respecto a la voluntad de las partes en el contrato de trabajo?",
    "opciones": [
      "Tiene eficacia 'erga omnes' en todo el territorio nacional.",
      "Es la fuente principal del Derecho del Trabajo actual.",
      "Las partes pueden pactar en contrato ignorarla o apartarse de ella, y debe ser local, profesional y probada (salvo notoriedad).",
      "Es irrenunciable y prevalece sobre la ley estatal."
    ],
    "correcta": 2,
    "justificacion": "Según el art. 3.4 ET, los usos y costumbres solo se aplican en defecto de disposiciones legales, convencionales o contractuales (salvo recepción o remisión expresa). Deben ser locales y profesionales, probarse salvo notoriedad, y es el único caso en el que las partes pueden pactar excluir su aplicación."
  },
  {
    "id": 20,
    "tema": 2,
    "pregunta": "Respecto a la jurisprudencia del Tribunal Supremo y del TJUE y a los Códigos de Conducta empresariales (RSE):",
    "opciones": [
      "Solo los códigos de conducta son fuente formal del art. 3.1 ET.",
      "La jurisprudencia es formalmente fuente del Derecho y los códigos de conducta tienen fuerza de convenio colectivo.",
      "La jurisprudencia del TJUE carece de relevancia práctica en el Derecho laboral español.",
      "La jurisprudencia no es formalmente fuente del Derecho (aunque es clave para interpretar y aplicar el ordenamiento) y los códigos de conducta son compromisos voluntarios no vinculantes jurídicamente."
    ],
    "correcta": 3,
    "justificacion": "Formalmente ni la jurisprudencia (TS, TC, TJUE) ni la doctrina de los TSJ son fuentes del Derecho en el sentido del art. 1.1 CC/3.1 ET, aunque resultan esenciales para interpretarlo. Los códigos de conducta (RSE) son unilaterales, voluntarios y suponen un compromiso moral, no una norma vinculante."
  },
  {
    "id": 21,
    "tema": 2,
    "pregunta": "¿Cuál es el principio organizativo característico de la Organización Internacional del Trabajo (OIT) y qué valor tienen sus Convenios y Recomendaciones?",
    "opciones": [
      "Principio tripartito (Gobiernos, sindicatos y asociaciones empresariales); los Convenios tienen fuerza normativa una vez ratificados y publicados en el BOE, y las Recomendaciones no son vinculantes.",
      "Principio tripartito; las Recomendaciones prevalecen sobre la Constitución Española.",
      "Principio estatalista (solo Gobiernos); los Convenios nunca tienen eficacia en el Derecho interno.",
      "Principio bipartito (solo Gobiernos y sindicatos); tanto Convenios como Recomendaciones son vinculantes desde su firma."
    ],
    "correcta": 0,
    "justificacion": "La OIT (fundada en 1919) funciona bajo el principio tripartito (Gobiernos, sindicatos y organizaciones empresariales). Sus Convenios obligan tras ratificación y publicación en el BOE (art. 96 CE); sus Recomendaciones son meramente orientadoras y no vinculantes."
  },
  {
    "id": 22,
    "tema": 2,
    "pregunta": "En el Derecho derivado de la Unión Europea (art. 288 TFUE), ¿qué instrumento es el más utilizado en política social y cómo obliga a los Estados miembros?",
    "opciones": [
      "El Reglamento, que requiere siempre transposición mediante ley orgánica nacional.",
      "La Directiva, que obliga en cuanto al resultado dejando a los Estados miembros la elección de la forma y medios (transposición), fijando normalmente mínimos mejorables.",
      "La Decisión, que tiene alcance general y sustituye al Estatuto de los Trabajadores.",
      "El Dictamen, que es vinculante en todos sus elementos."
    ],
    "correcta": 1,
    "justificacion": "La Directiva es el instrumento más utilizado en política social de la UE: obliga en cuanto al resultado, requiere transposición nacional y suele establecer mínimos mejorables. El Reglamento tiene alcance general y aplicación directa sin transposición; la Decisión tiene alcance individual; Recomendaciones y Dictámenes son 'soft law' no vinculante."
  },
  {
    "id": 23,
    "tema": 2,
    "pregunta": "¿En qué consiste la cláusula de cierre de la Disposición Adicional 7.ª del ET respecto al poder reglamentario?",
    "opciones": [
      "Autoriza al Gobierno a regular condiciones de trabajo por rama de actividad para sectores donde no exista convenio colectivo aplicable (aunque nunca se ha utilizado).",
      "Prohíbe absolutamente al Gobierno dictar reglamentos en materia de relaciones laborales especiales.",
      "Convierte automáticamente todas las Órdenes Ministeriales en convenios colectivos estatutarios.",
      "Obliga a los sindicatos a someter sus estatutos al Consejo de Ministros."
    ],
    "correcta": 0,
    "justificacion": "La DA 7.ª ET recoge la llamada cláusula de cierre: habilita al Gobierno para regular condiciones de trabajo en sectores carentes de convenio colectivo en todo su ámbito territorial/funcional, aunque no se ha utilizado en la práctica."
  },
  {
    "id": 24,
    "tema": 3,
    "pregunta": "¿Por qué se dice que la jerarquía normativa en el Derecho del Trabajo es 'dinámica' y no meramente rígida o estática?",
    "opciones": [
      "Porque está matizada por los principios de norma mínima y norma más favorable, permitiendo que la norma inferior (convenio) se aplique con preferencia si mejora los mínimos de la superior.",
      "Porque el contrato de trabajo tiene rango superior a la Constitución Española.",
      "Porque el convenio colectivo puede contradecir libremente y rebajar cualquier ley imperativa.",
      "Porque las costumbres locales derogan las leyes orgánicas cada 5 años."
    ],
    "correcta": 0,
    "justificacion": "Si la jerarquía fuese estática, la ley desplazaría siempre al convenio. Al ser dinámica, cada norma fija un suelo mínimo mejorable por la norma inferior (principio de norma mínima), haciendo que el convenio colectivo sea la norma aplicada con más frecuencia."
  },
  {
    "id": 25,
    "tema": 3,
    "pregunta": "En relación con el principio de norma mínima (art. 3.3 ET), ¿qué es una norma de 'derecho necesario absoluto' y cuál es un ejemplo del temario?",
    "opciones": [
      "Una norma que no puede ser modificada ni mejorada ni empeorada por convenio o pacto individual, como la prohibición de que la empresa asuma las cargas fiscales y de Seguridad Social a cargo del trabajador (art. 26.4 ET).",
      "Cualquier recomendación de la OIT.",
      "Una norma que el convenio puede rebajar libremente en tiempos de crisis, como el SMI.",
      "El permiso de 15 días naturales por matrimonio del art. 37.3 ET."
    ],
    "correcta": 0,
    "justificacion": "Mientras el derecho necesario relativo fija un mínimo mejorable (p. ej. los 15 días por matrimonio, ampliables por convenio a 20), el derecho necesario absoluto impide toda modificación, ni al alza ni a la baja, como el art. 26.4 ET (cargas fiscales y de SS del trabajador)."
  },
  {
    "id": 26,
    "tema": 3,
    "pregunta": "¿Cuándo entra en juego el principio de norma más favorable (art. 3.3 ET 'in fine')?",
    "opciones": [
      "Únicamente ante una concurrencia conflictiva efectiva entre dos o más normas válidas y aplicables de igual rango y ámbito solapado, sin poder resolverse por jerarquía ni modernidad.",
      "Cuando hay dudas sobre cómo interpretar un único precepto oscuro de una ley.",
      "Cuando una ley y un convenio regulan lo mismo y la ley establece un mínimo superior.",
      "Siempre que un trabajador encuentre en otro convenio sectorial una cláusula mejor que en el suyo."
    ],
    "correcta": 0,
    "justificacion": "Error frecuente: el principio de norma más favorable no permite elegir cualquier norma a la carta. Solo opera en casos de concurrencia conflictiva entre normas válidas y aplicables de mismo rango/ámbito solapado que no se resuelven por jerarquía ni por modernidad."
  },
  {
    "id": 27,
    "tema": 3,
    "pregunta": "Cuando procede aplicar el principio de norma más favorable (art. 3.3 ET), ¿cómo debe realizarse la comparación entre las normas en conflicto?",
    "opciones": [
      "Aplicando íntegramente una de las normas apreciada en su conjunto y en cómputo anual respecto a los conceptos cuantificables.",
      "Aplicando siempre la norma más antigua en fecha.",
      "Seleccionando los artículos más beneficiosos de cada norma ('espigueo' o selección a la carta).",
      "Calculando exclusivamente la media mensual del salario base."
    ],
    "correcta": 0,
    "justificacion": "El art. 3.3 ET exige comparar las normas en su conjunto y en cómputo anual (para conceptos cuantificables como salario o jornada) y aplicar globalmente la norma que resulte más favorable, prohibiéndose la técnica del 'espigueo' (mezclar fragmentos de distintas normas)."
  },
  {
    "id": 28,
    "tema": 3,
    "pregunta": "Según el principio de irrenunciabilidad de derechos (art. 3.5 ET), ¿de qué derechos NO pueden disponer válidamente los trabajadores ni antes ni después de su adquisición?",
    "opciones": [
      "De su derecho a dimitir con preaviso.",
      "De los derechos reconocidos por disposiciones legales de derecho necesario y de los reconocidos como indisponibles por convenio colectivo.",
      "Únicamente de las vacaciones una vez cobradas.",
      "Exclusivamente de las mejoras voluntarias pactadas en el contrato individual."
    ],
    "correcta": 1,
    "justificacion": "El art. 3.5 ET prohíbe al trabajador disponer válidamente (renunciar, enajenar, gravar o transigir abusivamente), antes o después de adquirirlos, de los derechos reconocidos por disposiciones legales de derecho necesario o declarados indisponibles por convenio colectivo."
  },
  {
    "id": 29,
    "tema": 3,
    "pregunta": "Por aplicación del principio de modernidad en la sucesión de convenios colectivos (art. 86.5 ET), cuando un nuevo convenio estatutario sustituye a uno anterior:",
    "opciones": [
      "El convenio anterior sigue aplicándose indefinidamente a los trabajadores contratados antes de su firma.",
      "El convenio posterior deroga íntegramente al anterior (salvo lo que expresamente se mantenga) y puede contener condiciones inferiores, pues no hay derechos adquiridos colectivos.",
      "Se aplican simultáneamente ambos convenios durante 3 años.",
      "El nuevo convenio solo puede mejorar las condiciones del anterior; nunca puede empeorarlas."
    ],
    "correcta": 1,
    "justificacion": "El principio de modernidad ('lex posterior derogat legi priori', art. 86.5 ET) implica que el convenio posterior deroga íntegramente al anterior (salvo cláusulas expresas de mantenimiento). Las partes negocian desde cero y pueden pactar condiciones menos favorables, salvo respeto a derechos adquiridos individuales."
  },
  {
    "id": 30,
    "tema": 3,
    "pregunta": "¿Qué protege exactamente el principio de 'condición más beneficiosa'?",
    "opciones": [
      "La prohibición absoluta de cualquier modificación sustancial del art. 41 ET.",
      "El derecho a elegir la interpretación más benigna de una ley ambigua.",
      "Las condiciones más favorables adquiridas a título individual (por pacto particular o concesión unilateral consolidada entre trabajador y empresario) frente a cambios normativos o convencionales posteriores.",
      "Las condiciones establecidas en un convenio colectivo anterior frente a un convenio posterior."
    ],
    "correcta": 2,
    "justificacion": "El principio de condición más beneficiosa protege exclusivamente las ventajas adquiridas a título individual (contrato o pacto individual), no las derivadas de un convenio colectivo anterior (art. 82.4 ET)."
  },
  {
    "id": 31,
    "tema": 3,
    "pregunta": "Si una trabajadora tenía por contrato individual un plus de transporte de 150 €/mes y se aprueba un nuevo convenio colectivo que fija el plus en 90 €/mes sin cláusula de absorción:",
    "opciones": [
      "Pierde automáticamente los 60 € de diferencia por el principio de modernidad.",
      "El nuevo convenio es nulo por vulnerar el principio de norma mínima.",
      "Mantiene los 150 €/mes por tratarse de una condición más beneficiosa de origen individual.",
      "Solo mantiene los 150 € durante 6 meses."
    ],
    "correcta": 2,
    "justificacion": "Las condiciones de origen individual constituyen condición más beneficiosa y subsisten frente a un nuevo convenio colectivo que fije un nivel inferior (salvo pacto o mecanismo válido de absorción/compensación o modificación sustancial art. 41 ET)."
  },
  {
    "id": 32,
    "tema": 3,
    "pregunta": "¿Cuál es la diferencia fundamental entre el principio 'pro operario' y el principio de 'norma más favorable'?",
    "opciones": [
      "La 'norma más favorable' permite al juez inventar una regla nueva si la ley es clara.",
      "El 'pro operario' solo se aplica a contratos temporales y la 'norma más favorable' a indefinidos.",
      "Ninguna, son exactamente sinónimos.",
      "El 'pro operario' es un criterio de interpretación de una norma única cuando admite varios sentidos posibles; la 'norma más favorable' es un criterio de selección entre dos o más normas concurrentes."
    ],
    "correcta": 3,
    "justificacion": "El principio 'pro operario' actúa en fase de interpretación (una vez ya determinada la norma aplicable, si esta admite varias interpretaciones razonables, se escoge la más favorable al trabajador). No permite contrariar una norma clara ni seleccionar entre normas concurrentes."
  },
  {
    "id": 33,
    "tema": 3,
    "pregunta": "Un trabajador firma en su contrato individual una cláusula por la que acepta percibir un salario inferior al establecido en el convenio colectivo estatutario aplicable a su empresa. ¿Es válida esa renuncia?",
    "opciones": [
      "Sí, porque rige la autonomía de la voluntad del art. 3.1.c) ET.",
      "No, la cláusula es nula conforme al art. 3.5 ET (irrenunciabilidad) y el principio de norma mínima (art. 3.3 ET), por lo que puede reclamar el salario del convenio.",
      "Sí, siempre que no baje del Salario Mínimo Interprofesional.",
      "Solo es válida si el trabajador tiene más de 5 años de antigüedad."
    ],
    "correcta": 1,
    "justificacion": "Un pacto individual nunca puede establecer condiciones menos favorables o contrarias a las disposiciones legales o convenios colectivos aplicables (arts. 3.1.c, 3.3 y 3.5 ET). El trabajador conserva el derecho a reclamar las diferencias salariales."
  },
  {
    "id": 34,
    "tema": 3,
    "pregunta": "En virtud de una cláusula expresa de mantenimiento de derechos adquiridos incluida en un nuevo convenio colectivo:",
    "opciones": [
      "Convierte el convenio colectivo en un contrato civil.",
      "La cláusula es nula porque el art. 86.5 ET prohíbe mantener cualquier derecho del convenio anterior.",
      "Solo vincula a los trabajadores afiliados al sindicato mayoritario.",
      "Se deben respetar las condiciones del convenio anterior previstas en dicha cláusula como excepción pactada al principio de modernidad."
    ],
    "correcta": 3,
    "justificacion": "El art. 86.5 ET dispone que el convenio posterior deroga en su integridad al anterior, 'salvo los aspectos que expresamente se mantengan'. Por ello, las cláusulas de garantía ad personam o mantenimiento incluidas en el nuevo convenio son válidas y vinculantes."
  },
  {
    "id": 35,
    "tema": 4,
    "pregunta": "¿Cuál es la consecuencia jurídica de celebrar verbalmente un contrato de trabajo que la ley exige obligatoriamente por escrito (por ejemplo, a tiempo parcial o fijo-discontinuo)?",
    "opciones": [
      "La conversión automática en contrato de TRADE.",
      "La presunción 'iuris tantum' de que el contrato se ha celebrado por tiempo indefinido y a jornada completa, además de infracción grave (LISOS).",
      "La reducción a la mitad del período de prueba.",
      "La nulidad radical del contrato sin derecho a salario."
    ],
    "correcta": 1,
    "justificacion": "La forma escrita es requisito declarativo, no constitutivo (art. 8.2 ET). Su omisión en contratos donde es obligatoria genera la presunción 'iuris tantum' de contrato indefinido a tiempo completo (salvo prueba en contrario de la temporalidad o parcialidad) y una infracción grave del art. 7.1 LISOS."
  },
  {
    "id": 36,
    "tema": 4,
    "pregunta": "¿En qué plazo debe entregar el empresario a la representación legal de los trabajadores la 'copia básica' de los contratos que deban celebrarse por escrito (art. 8.4 ET)?",
    "opciones": [
      "En un plazo no superior a 10 días desde la formalización del contrato, omitiendo DNI, domicilio, estado civil y cualquier otro dato que afecte a la intimidad.",
      "En el plazo de 30 días naturales, solo si el trabajador está afiliado a un sindicato.",
      "Únicamente al finalizar la relación laboral.",
      "En el plazo de 48 horas, incluyendo el DNI y el domicilio completo."
    ],
    "correcta": 0,
    "justificacion": "El art. 8.4 ET obliga a entregar la copia básica a la representación legal de los trabajadores en un plazo no superior a 10 días desde la formalización del contrato, excluyendo DNI, domicilio, estado civil y otros datos íntimos, remitiéndose después a la oficina de empleo."
  },
  {
    "id": 37,
    "tema": 4,
    "pregunta": "En un grupo de empresas mercantiles, ¿cuál es la regla general sobre responsabilidad laboral y qué requisitos adicionales determinan la responsabilidad solidaria ('grupo patológico')?",
    "opciones": [
      "La regla general es siempre la responsabilidad solidaria de todas las sociedades por el mero hecho de pertenecer al mismo grupo.",
      "Solo responden solidariamente las sociedades cotizadas en bolsa.",
      "La regla general es la independencia jurídica de cada sociedad; hay responsabilidad solidaria si, además de dirección unitaria, concurren elementos como confusión de plantillas, confusión patrimonial/caja única o presentación unitaria externa.",
      "Nunca cabe responsabilidad solidaria entre empresas de un mismo grupo."
    ],
    "correcta": 2,
    "justificacion": "La regla general en los grupos de empresas es la independencia jurídica de cada entidad. Solo surge responsabilidad solidaria laboral cuando, además de dirección unitaria, se acreditan datos adicionales como confusión de plantillas, confusión patrimonial (caja única) o apariencia unitaria fraudulenta."
  },
  {
    "id": 38,
    "tema": 4,
    "pregunta": "Respecto a la capacidad para trabajar por razón de edad (arts. 6 y 7 ET) y a los trabajadores extranjeros sin autorización de trabajo:",
    "opciones": [
      "Los mayores de 16 y menores de 18 años pueden realizar horas extraordinarias y trabajo nocturno si tienen vida independiente.",
      "Los menores de 16 años pueden trabajar libremente con autorización de sus padres en cualquier sector.",
      "Está prohibido trabajar a menores de 16 años (nulidad), los menores de 18 no pueden hacer nocturnos ni horas extra, y la falta de autorización del extranjero no invalida el contrato respecto a los derechos del trabajador ni impide prestaciones de SS.",
      "El contrato de un extranjero sin permiso de trabajo es nulo de pleno derecho y no genera derecho a salario por el trabajo ya prestado."
    ],
    "correcta": 2,
    "justificacion": "El art. 6 ET prohíbe el trabajo a menores de 16 años y prohíbe a menores de 18 años trabajos nocturnos, horas extras y actividades peligrosas/penosas/nocivas. Respecto a los extranjeros (LO 4/2000), la carencia de autorización de trabajo no invalida el contrato en lo relativo a los derechos del trabajador ni impide prestaciones de Seguridad Social."
  },
  {
    "id": 39,
    "tema": 4,
    "pregunta": "En defecto de pacto en convenio colectivo, ¿cuál es la duración máxima del período de prueba (art. 14 ET) para trabajadores NO técnicos titulados en una empresa de menos de 25 trabajadores, y en una de 25 o más?",
    "opciones": [
      "6 meses en ambos casos.",
      "3 meses en empresas de menos de 25 trabajadores, y 2 meses en empresas de 25 o más trabajadores.",
      "1 mes en empresas de menos de 25 trabajadores, y 6 meses en empresas de 25 o más.",
      "15 días en todo caso."
    ],
    "correcta": 1,
    "justificacion": "Según el art. 14.1 ET (en defecto de convenio): técnicos titulados máx. 6 meses; demás trabajadores: 2 meses (si empresa ≥ 25 trabajadores) o 3 meses (si empresa < 25 trabajadores). En contratos temporales ≤ 6 meses, máx. 1 mes salvo convenio."
  },
  {
    "id": 40,
    "tema": 4,
    "pregunta": "¿Cuál de las siguientes reglas sobre el período de prueba (art. 14 ET) es FALSA?",
    "opciones": [
      "Debe pactarse necesariamente por escrito desde el inicio; si se pacta con posterioridad es nulo.",
      "El tiempo de período de prueba no computa a efectos de antigüedad si el trabajador supera la prueba.",
      "Es nulo si el trabajador ya desempeñó anteriormente las mismas funciones en la empresa bajo cualquier modalidad.",
      "La resolución empresarial durante el período de prueba es nula si el motivo es el embarazo de la trabajadora, salvo causa no relacionada con el mismo."
    ],
    "correcta": 1,
    "justificacion": "El art. 14.2 ET establece expresamente que transcurrido el período de prueba sin desistimiento, el contrato producirá plenos efectos, computándose el tiempo de los servicios prestados en la antigüedad de la persona trabajadora en la empresa."
  },
  {
    "id": 41,
    "tema": 4,
    "pregunta": "¿Cuál de los siguientes colectivos NO está incluido entre las exclusiones del art. 1.3 ET (o tiene un requisito distinto)?",
    "opciones": [
      "Funcionarios públicos, prestaciones personales obligatorias y trabajos amistosos o benévolos.",
      "Consejeros y administradores sociales cuya actividad se limite al mero desempeño de las funciones inherentes al cargo.",
      "Los deportistas profesionales y el personal de alta dirección.",
      "Los transportistas propietarios de su vehículo, con tarjeta de transporte/autorización administrativa, que prestan servicio al público."
    ],
    "correcta": 2,
    "justificacion": "Los deportistas profesionales y el personal de alta dirección NO están excluidos del Derecho del Trabajo: son relaciones laborales de carácter especial (art. 2 ET), reguladas por sus propios Reales Decretos y supletoriamente por el ET en lo previsto."
  },
  {
    "id": 42,
    "tema": 4,
    "pregunta": "En relación con los trabajos familiares (art. 1.3.e ET), ¿qué carácter tiene su exclusión de la relación laboral?",
    "opciones": [
      "Incluye también a primos y amigos que trabajen puntualmente.",
      "Es una presunción 'iuris et de iure' que no admite prueba en contrario.",
      "Solo afecta a hijos menores de 18 años.",
      "Es una exclusión 'iuris tantum' (salvo que se demuestre la condición de asalariados) respecto a familiares que convivan con el empresario."
    ],
    "correcta": 3,
    "justificacion": "El art. 1.3.e) ET excluye los trabajos familiares, salvo que se demuestre la condición de asalariados de quienes los llevan a cabo (exclusión 'iuris tantum' que admite prueba en contrario), exigiendo convivencia con el empresario y parentesco hasta 2.º grado."
  },
  {
    "id": 43,
    "tema": 4,
    "pregunta": "En la subcontratación de obras o servicios correspondientes a la 'propia actividad' (art. 42 ET), ¿qué criterios sigue el Tribunal Supremo para definir 'propia actividad' y qué plazo de responsabilidad solidaria tiene la empresa principal por deudas salariales y de Seguridad Social?",
    "opciones": [
      "Tesis de actividad inherente; responsabilidad subsidiaria ilimitada durante 10 años.",
      "No existe ninguna responsabilidad de la empresa principal si la contratista tiene NIF propio.",
      "Tesis de actividad inherente (ciclo productivo nuclear); responsabilidad solidaria de 1 año tras el fin de la contrata para deudas salariales y de 3 años para deudas de Seguridad Social.",
      "Tesis de actividad indispensable; responsabilidad solidaria de 6 meses para salarios y 1 año para Seguridad Social."
    ],
    "correcta": 2,
    "justificacion": "La jurisprudencia (STS 18.01.1995) sigue la tesis de la 'actividad inherente' al ciclo productivo. En esos casos, conforme al art. 42.2 ET, el empresario principal responde solidariamente durante la contrata y 1 año después por deudas estrictamente salariales, y 3 años después por obligaciones de Seguridad Social (salvo exoneración por certificado negativo TGSS o silencio en 30 días)."
  },
  {
    "id": 44,
    "tema": 4,
    "pregunta": "Según el art. 42.6 ET, ¿qué convenio colectivo se aplica con carácter general a los trabajadores de una empresa contratista o subcontratista?",
    "opciones": [
      "Siempre el convenio colectivo de la empresa principal, sin excepción.",
      "El del sector de la actividad desarrollada en la contrata o subcontrata, salvo que la empresa contratista cuente con un convenio propio aplicable en los términos del art. 84 ET.",
      "El Estatuto de los Trabajadores sin posibilidad de convenio.",
      "El convenio de ETT en todo caso."
    ],
    "correcta": 1,
    "justificacion": "El art. 42.6 ET establece como regla general la aplicación del convenio colectivo del sector de la actividad desarrollada en la contrata o subcontrata, salvo que la empresa contratista disponga de convenio propio aplicable conforme a los límites de concurrencia del art. 84 ET."
  },
  {
    "id": 45,
    "tema": 4,
    "pregunta": "¿En cuál de los siguientes supuestos está PROHIBIDO celebrar un contrato de puesta a disposición entre una ETT y una empresa usuaria (art. 8 LETT)?",
    "opciones": [
      "Para sustituir a trabajadores en huelga en la empresa usuaria o para trabajos especialmente peligrosos para la seguridad y salud.",
      "Para cubrir un puesto temporalmente durante un proceso de selección de hasta 3 meses.",
      "Para sustituir a un trabajador en incapacidad temporal con reserva de puesto.",
      "Para atender un incremento ocasional e imprevisible de la producción."
    ],
    "correcta": 0,
    "justificacion": "El art. 8 LETT prohíbe celebrar contratos de puesta a disposición para sustituir a trabajadores en huelga, para actividades y trabajos de especial peligrosidad, cuando en los 12 meses anteriores se hayan amortizado los puestos por despido improcedente/colectivo/objetivo (salvo excepciones), o para ceder trabajadores a otras ETT."
  },
  {
    "id": 46,
    "tema": 4,
    "pregunta": "En la relación triangular de una ETT (empresa de trabajo temporal - trabajador en misión - empresa usuaria), ¿quién ostenta las facultades de dirección del trabajo y quién conserva el poder disciplinario?",
    "opciones": [
      "Ambos poderes corresponden exclusivamente a la empresa usuaria.",
      "La empresa usuaria impone sanciones leves y el juez las graves.",
      "La empresa usuaria ejerce la dirección y control de la prestación (y responde de PRL), mientras que la ETT conserva las facultades disciplinarias (sanciones y despido).",
      "Ambos poderes corresponden exclusivamente a la ETT."
    ],
    "correcta": 2,
    "justificacion": "En la cesión lícita por ETT, la empresa usuaria asume el poder de dirección y organización durante la prestación y la responsabilidad en materia de seguridad e higiene, mientras que la ETT —como empleador formal— conserva las facultades disciplinarias y responde directamente de salario y SS (con responsabilidad subsidiaria de la usuaria)."
  },
  {
    "id": 47,
    "tema": 4,
    "pregunta": "¿Qué ocurre si, finalizado el plazo de puesta a disposición, el trabajador cedido por la ETT continúa prestando servicios en la empresa usuaria (art. 7.2 LETT)?",
    "opciones": [
      "Se considera vinculado a la empresa usuaria por un contrato indefinido.",
      "El contrato se prorroga automáticamente otros 6 meses con la ETT.",
      "La relación pasa a ser un arrendamiento de servicios autónomo.",
      "El trabajador pierde su derecho a la indemnización de 12 días por año."
    ],
    "correcta": 0,
    "justificacion": "Conforme al art. 7.2 de la Ley 14/1994 (LETT), si a la finalización del plazo de puesta a disposición el trabajador continuara prestando servicios en la empresa usuaria, se le considerará vinculado a esta última mediante un contrato por tiempo indefinido."
  },
  {
    "id": 48,
    "tema": 5,
    "pregunta": "Tras la reforma laboral operada por el RDL 32/2021, ¿qué modalidad contractual desapareció del art. 15 ET y qué figura se impulsó como alternativa estable?",
    "opciones": [
      "Desapareció el contrato indefinido ordinario.",
      "Desaparecieron los contratos formativos y se generalizó el contrato por circunstancias de la producción hasta 4 años.",
      "Desapareció el contrato de relevo y se impulsó el contrato por obra o servicio.",
      "Desapareció el contrato de obra o servicio determinado y se impulsó el contrato fijo-discontinuo."
    ],
    "correcta": 3,
    "justificacion": "El RDL 32/2021 suprimió el contrato por obra o servicio determinado, restringió la contratación temporal (circunstancias de la producción y sustitución) e impulsó el contrato indefinido fijo-discontinuo (art. 16 ET) para trabajos estacionales, de temporada o intermitentes y contratas previsibles."
  },
  {
    "id": 49,
    "tema": 5,
    "pregunta": "En el contrato fijo-discontinuo (art. 16 ET), ¿cómo se computa la antigüedad de la persona trabajadora?",
    "opciones": [
      "Por toda la duración de la relación laboral y no solo por el tiempo de servicios efectivamente prestados (salvo condiciones que exijan otro tratamiento por su naturaleza).",
      "No genera antigüedad hasta convertirse en fijo ordinario.",
      "Solo a partir del tercer llamamiento consecutivo.",
      "Únicamente por los días de prestación efectiva de servicios, excluyendo los períodos de inactividad."
    ],
    "correcta": 0,
    "justificacion": "El art. 16.6 ET garantiza que las personas fijas-discontinuas tienen derecho a que su antigüedad se calcule teniendo en cuenta toda la duración de la relación laboral y no el tiempo de servicios efectivamente prestados (con las salvedades inherentes a condiciones objetivas como indemnización o conceptos ligados a presencia efectiva según doctrina)."
  },
  {
    "id": 50,
    "tema": 5,
    "pregunta": "¿Cuál es la duración máxima del contrato temporal por circunstancias de la producción por incremento ocasional e imprevisible (Modalidad 1 del art. 15.2 ET)?",
    "opciones": [
      "3 meses improrrogables.",
      "2 años prorrogables por convenio de empresa.",
      "90 días al año naturales.",
      "6 meses, ampliable hasta 1 año por convenio colectivo de ámbito sectorial (con una única prórroga posible hasta el máximo)."
    ],
    "correcta": 3,
    "justificacion": "Para el incremento ocasional e imprevisible (incluidas oscilaciones por vacaciones anuales), el art. 15.2 ET fija una duración máxima de 6 meses, ampliable hasta 1 año por convenio colectivo sectorial, admitiendo una única prórroga si se concertó por duración inferior a la máxima."
  },
  {
    "id": 51,
    "tema": 5,
    "pregunta": "¿Qué límite máximo anual tiene el contrato por circunstancias de la producción para atender situaciones ocasionales, previsibles y de duración reducida y delimitada (como campañas puntuales o ferias)?",
    "opciones": [
      "180 días al año por centro de trabajo.",
      "30 días al año, de forma continuada.",
      "90 días en el año natural (120 en el sector agroalimentario), que no pueden utilizarse de manera continuada.",
      "6 meses en un período de 12."
    ],
    "correcta": 2,
    "justificacion": "La modalidad 2 del art. 15.2 ET permite cubrir situaciones ocasionales previsibles y de duración reducida y delimitada durante un máximo de 90 días en el año natural (120 días en el sector agroalimentario según recoge el temario), que nunca podrán usarse de manera continuada."
  },
  {
    "id": 52,
    "tema": 5,
    "pregunta": "En el contrato temporal de sustitución de persona trabajadora con derecho a reserva de puesto (art. 15.3 ET), ¿con cuánta antelación puede iniciarse la prestación del sustituto antes de la ausencia del sustituido?",
    "opciones": [
      "Nunca antes de que el sustituido abandone efectivamente el puesto.",
      "Hasta 30 días naturales antes.",
      "Hasta 3 meses antes de la ausencia.",
      "Hasta 15 días antes de producirse la ausencia, para coincidir el tiempo imprescindible que garantice el desempeño adecuado."
    ],
    "correcta": 3,
    "justificacion": "El art. 15.3 ET permite iniciar la prestación de servicios hasta 15 días antes de que se produzca la ausencia de la persona sustituida (solapamiento para traspaso de funciones). Además, si se usa para cubrir temporalmente un puesto durante un proceso de selección o promoción, su duración máxima es de 3 meses."
  },
  {
    "id": 53,
    "tema": 5,
    "pregunta": "Según la regla de encadenamiento de contratos temporales del art. 15.5 ET, ¿cuándo adquieren la condición de fijas las personas contratadas por circunstancias de la producción?",
    "opciones": [
      "Únicamente tras 3 años continuados en el mismo puesto.",
      "Cuando firmen dos contratos temporales seguidos, aunque duren 15 días en total.",
      "Cuando acumulen más de 12 meses en un período de 18 meses.",
      "Cuando en un período de 24 meses hubieran estado contratadas durante un plazo superior a 18 meses, con o sin solución de continuidad, para el mismo o diferente puesto en la misma empresa o grupo."
    ],
    "correcta": 3,
    "justificacion": "El art. 15.5 ET establece que adquieren la condición de fijas las personas que en un período de 24 meses hayan estado contratadas más de 18 meses (con o sin solución de continuidad, para igual o distinto puesto en la empresa o grupo, incluso vía ETT). También deviene fijo el puesto ocupado más de 18 meses en 24."
  },
  {
    "id": 54,
    "tema": 5,
    "pregunta": "En el contrato de formación en alternancia (art. 11.2 ET), ¿cuál es su duración mínima y máxima, y qué porcentajes máximos de tiempo de trabajo efectivo rigen?",
    "opciones": [
      "Mínimo 3 meses, máximo 2 años; tiempo de trabajo efectivo máximo del 65 % durante el primer año y del 85 % durante el segundo año.",
      "Mínimo 6 meses, máximo 1 año; trabajo efectivo máximo del 50 % ambos años.",
      "Mínimo 1 año, máximo 3 años; trabajo efectivo máximo del 90 % desde el inicio.",
      "Mínimo 1 mes, máximo 6 meses; sin límite de trabajo efectivo."
    ],
    "correcta": 0,
    "justificacion": "El contrato de formación en alternancia dura entre 3 meses y 2 años (prorrogable hasta obtener el título) y el tiempo de trabajo efectivo no puede superar el 65 % de la jornada máxima el 1.º año ni el 85 % el 2.º año. Además, no cabe período de prueba ni horas extra (salvo emergencia)."
  },
  {
    "id": 55,
    "tema": 5,
    "pregunta": "Sobre la retribución del contrato de formación en alternancia en defecto de previsión en el convenio colectivo:",
    "opciones": [
      "Debe cobrar exactamente el 100 % del grupo profesional desde el primer día.",
      "No podrá ser inferior al 60 % el primer año ni al 75 % el segundo respecto de la fijada en convenio para el grupo profesional y nivel retributivo, ni en ningún caso inferior al SMI en proporción al tiempo efectivo.",
      "El trabajador no cobra salario, sino una beca de estudio del 30 % del SMI.",
      "Se fija libremente por el tutor de la empresa."
    ],
    "correcta": 1,
    "justificacion": "Conforme al art. 11.2.m) ET, a falta de regulación convencional específica, la retribución no puede bajar del 60 % el primer año ni del 75 % el segundo sobre el salario del grupo profesional correspondiente, respetando siempre el SMI en proporción al tiempo de trabajo efectivo."
  },
  {
    "id": 56,
    "tema": 5,
    "pregunta": "El contrato formativo para la obtención de la práctica profesional (art. 11.3 ET) debe concertarse:",
    "opciones": [
      "Dentro de los 3 años siguientes a la terminación de los estudios (5 años si la persona tiene discapacidad), con una duración de entre 6 meses y 1 año.",
      "Dentro del año siguiente a la titulación, con período de prueba obligatorio de 6 meses.",
      "Antes de finalizar los estudios universitarios, por una duración mínima de 2 años.",
      "Sin límite de plazo tras obtener la titulación, hasta un máximo de 3 años de duración."
    ],
    "correcta": 0,
    "justificacion": "El contrato para la obtención de práctica profesional exige poseer título habilitante y celebrarse dentro de los 3 años siguientes a finalizar los estudios (5 años en caso de discapacidad). Su duración es de 6 meses a 1 año (salvo modulación por convenio sectorial) y su período de prueba máximo es de 1 mes (salvo convenio)."
  },
  {
    "id": 57,
    "tema": 5,
    "pregunta": "En los contratos formativos (alternancia y práctica profesional), ¿qué ocurre si el trabajador se incorpora de forma continua en la empresa al término del contrato?",
    "opciones": [
      "La empresa queda exenta de cotizar por desempleo durante 1 año.",
      "Se transforma automáticamente en contrato de relevo.",
      "No podrá concertarse un nuevo período de prueba y la duración del contrato formativo computará a efectos de antigüedad.",
      "Se puede pactar un nuevo período de prueba de 2 meses y la antigüedad empieza desde cero."
    ],
    "correcta": 2,
    "justificacion": "Según las normas comunes del art. 11.4 ET, si al término del contrato formativo la persona continúa en la empresa, no podrá concertarse un nuevo período de prueba y se computará la duración del contrato formativo a efectos de antigüedad."
  },
  {
    "id": 58,
    "tema": 5,
    "pregunta": "En el contrato de relevo (arts. 12.6 y 12.7 ET), cuando la jubilación parcial es ANTICIPADA (antes de la edad ordinaria de jubilación):",
    "opciones": [
      "La empresa debe concertar simultáneamente un contrato de relevo indefinido y a tiempo completo.",
      "El contrato de relevo puede ser temporal de 6 meses y a tiempo parcial.",
      "No se exige correspondencia entre las bases de cotización del relevista y del jubilado parcial.",
      "Solo se puede contratar a familiares directos del jubilado parcial."
    ],
    "correcta": 0,
    "justificacion": "Cuando el trabajador accede a la jubilación parcial anticipada (antes de la edad ordinaria), la ley exige que el contrato de relevo se concierte con carácter indefinido y a tiempo completo (y mantenerse al menos 2 años tras la extinción de la jubilación parcial)."
  },
  {
    "id": 59,
    "tema": 5,
    "pregunta": "Respecto a las horas extraordinarias y las horas complementarias en el contrato a tiempo parcial (art. 12 ET), ¿qué afirmación es correcta?",
    "opciones": [
      "Las horas complementarias se pagan con un recargo obligatorio del 75 % sobre la hora ordinaria.",
      "Los trabajadores a tiempo parcial pueden hacer hasta 80 horas extraordinarias comunes al año.",
      "Cualquier negativa a realizar horas complementarias voluntarias es causa de despido disciplinario.",
      "Están prohibidas las horas extraordinarias (salvo para prevenir o reparar siniestros urgentes); pueden realizarse horas complementarias pactadas (hasta el 30 % de las ordinarias, ampliable al 60 % por convenio) si la jornada es al menos de 10 horas semanales en cómputo anual."
    ],
    "correcta": 3,
    "justificacion": "En el contrato a tiempo parcial están prohibidas las horas extraordinarias comunes (salvo fuerza mayor/siniestros). Las horas complementarias pactadas requieren jornada mínima de 10 horas semanales de promedio anual, pacto escrito, preaviso mínimo de 3 días (salvo convenio) y tope legal del 30 % (hasta 60 % por convenio). Las complementarias voluntarias (hasta 15 %, ampliable al 30 % por convenio, en indefinidos ≥10 h/semana) no son sancionables si el trabajador las rechaza."
  },
  {
    "id": 60,
    "tema": 5,
    "pregunta": "La conversión de un contrato a tiempo completo en uno a tiempo parcial (o viceversa) según el art. 12.4.e) ET:",
    "opciones": [
      "Extingue automáticamente la antigüedad acumulada.",
      "Puede imponerse unilateralmente por el empresario mediante modificación sustancial del art. 41 ET.",
      "Exige haber cumplido al menos 5 años en la empresa.",
      "Tiene siempre carácter voluntario para la persona trabajadora y no puede imponerse unilateralmente ni sancionarse su rechazo."
    ],
    "correcta": 3,
    "justificacion": "El art. 12.4.e) ET dispone que la conversión de un trabajo a tiempo completo en un trabajo parcial y viceversa tendrá siempre carácter voluntario para el trabajador y no se podrá imponer de forma unilateral ni como consecuencia de una modificación sustancial de condiciones de trabajo."
  },
  {
    "id": 61,
    "tema": 6,
    "pregunta": "Conforme al art. 26.1 ET, ¿cuál de los siguientes conceptos SÍ tiene naturaleza jurídica de salario?",
    "opciones": [
      "Las propinas entregadas libremente por terceros clientes.",
      "La retribución correspondiente a los períodos de descanso computables como de trabajo (vacaciones, festivos, permisos retribuidos) y los complementos personales.",
      "Las indemnizaciones por traslado o por despido.",
      "Las dietas por desplazamiento y el plus de quebranto de moneda."
    ],
    "correcta": 1,
    "justificacion": "El art. 26.1 ET considera salario tanto la retribución del trabajo efectivo como los períodos de descanso computables como de trabajo (vacaciones, festivos, permisos retribuidos, art. 30 ET). Son extrasalariales las dietas, suplidos (quebranto de moneda, transporte, vestuario), indemnizaciones por despido/traslado y propinas de terceros."
  },
  {
    "id": 62,
    "tema": 6,
    "pregunta": "Sobre el salario en especie (art. 26.1 ET), señale la afirmación CORRECTA:",
    "opciones": [
      "El uso indistinto por toda la plantilla de un aparcamiento colectivo se considera salario en especie.",
      "Está exento por completo de tributación en el IRPF.",
      "Puede sustituir íntegramente al Salario Mínimo Interprofesional (SMI) en dinero si el trabajador lo acepta.",
      "No forma parte de la cuantía del SMI (que debe abonarse íntegro en dinero), pero sí computa para calcular la indemnización por despido improcedente y cotiza a la Seguridad Social."
    ],
    "correcta": 3,
    "justificacion": "El art. 27.1 ET exige abonar el SMI íntegramente en dinero, sin que el salario en especie pueda minorarlo. No obstante, el salario en especie real (individualizable y con valor económico, no el uso general indiferenciado de un parking) forma parte del salario a efectos de cotización a la SS, IRPF e indemnización por despido."
  },
  {
    "id": 63,
    "tema": 6,
    "pregunta": "En la estructura del salario (art. 26.3 ET), ¿qué diferencia hay entre los complementos salariales personales y los de puesto de trabajo?",
    "opciones": [
      "Ambos son siempre obligatorios por ley aunque no figuren en convenio ni contrato.",
      "Los personales (antigüedad, idiomas, títulos) se perciben con independencia del puesto ocupado; los de puesto (nocturnidad, peligrosidad, turnicidad) dependen de las condiciones del puesto y desaparecen al cambiar de puesto, no siendo consolidables salvo pacto.",
      "Los personales no cotizan a la Seguridad Social.",
      "Los de puesto son siempre consolidables y los personales nunca."
    ],
    "correcta": 1,
    "justificacion": "Conforme al art. 26.3 ET, salvo acuerdo en contrario, no tienen carácter consolidable los complementos vinculados al puesto de trabajo o a la situación y resultados de la empresa. Los complementos personales acompañan al trabajador al margen del puesto concreto."
  },
  {
    "id": 64,
    "tema": 6,
    "pregunta": "Respecto a las pagas extraordinarias (art. 31 ET):",
    "opciones": [
      "Si el contrato se extingue antes de diciembre, el trabajador pierde la parte devengada de la paga de Navidad.",
      "El empresario está obligado a abonar exactamente dos al año, sin que el convenio colectivo pueda establecer más.",
      "Son obligatorias al menos dos al año (una en Navidad y otra en la fecha fijada por convenio o acuerdo), pudiendo el convenio ampliar su número o acordarse su prorrateo mensual en 12 pagas.",
      "Su cuantía equivale siempre a dos veces el SMI."
    ],
    "correcta": 2,
    "justificacion": "El art. 31 ET garantiza el derecho a un mínimo de dos gratificaciones extraordinarias al año (una con ocasión de Navidad y otra en el mes que fije el convenio o acuerdo), pudiendo el convenio aumentar su número y acordarse el prorrateo en 12 mensualidades. En caso de extinción, se liquida la parte proporcional en el finiquito."
  },
  {
    "id": 65,
    "tema": 6,
    "pregunta": "¿Qué interés anual genera la mora en el pago del salario según el art. 29.3 ET, y qué opción tiene el trabajador ante retrasos continuados?",
    "opciones": [
      "No genera intereses salvo que se pacte en el contrato.",
      "Interés del 20 % mensual; el trabajador puede dejar de trabajar inmediatamente sin demanda.",
      "Interés del 5 % anual; el trabajador debe esperar 2 años para demandar.",
      "Interés del 10 % anual de lo adeudado; ante falta de pago o retrasos continuados puede solicitar la extinción judicial ex art. 50.1.b) ET con indemnización de despido improcedente."
    ],
    "correcta": 3,
    "justificacion": "El art. 29.3 ET fija un interés por mora en el pago del salario del 10 % de lo adeudado (cómputo anual). Además, la falta de pago o los retrasos continuados facultan al trabajador para instar la extinción indemnizada del contrato ex art. 50.1.b) ET."
  },
  {
    "id": 66,
    "tema": 6,
    "pregunta": "En materia de igualdad retributiva (art. 28.2 ET), ¿cuándo está obligada una empresa a incluir en el registro salarial una justificación de que la diferencia retributiva entre sexos no responde a motivos discriminatorios?",
    "opciones": [
      "Solo cuando exista condena judicial previa por acoso.",
      "Únicamente en el sector público.",
      "En empresas de cualquier tamaño cuando la brecha supere el 10 %.",
      "En empresas de al menos 50 trabajadores cuando el promedio de las retribuciones a los trabajadores de un sexo sea superior al del otro en un 25 % o más."
    ],
    "correcta": 3,
    "justificacion": "El art. 28.2 ET obliga a todas las empresas a llevar un registro salarial desagregado por sexo; cuando la empresa tenga al menos 50 trabajadores y el promedio de las retribuciones de un sexo supere al del otro en un 25 % o más (tomando el conjunto de la masa salarial o la media de las percepciones), debe incluir una justificación de que responde a motivos ajenos al sexo."
  },
  {
    "id": 67,
    "tema": 6,
    "pregunta": "¿Cuál es la diferencia entre el SMI (Salario Mínimo Interprofesional) y el IPREM (Indicador Público de Renta de Efectos Múltiples)?",
    "opciones": [
      "El SMI es la retribución mínima legal del trabajo por cuenta ajena en jornada ordinaria (art. 27 ET), mientras que el IPREM es el indicador usado como referencia para ayudas, subvenciones y prestaciones públicas (RDL 3/2004).",
      "El IPREM siempre es superior al SMI.",
      "El SMI lo fija cada convenio colectivo y el IPREM cada empresario.",
      "El IPREM sustituyó al SMI como salario mínimo obligatorio en todos los convenios colectivos."
    ],
    "correcta": 0,
    "justificacion": "El SMI (fijado anualmente por el Gobierno previa consulta a interlocutores sociales, 1.184 €/mes en 2025 según RD 87/2025) es el suelo retributivo laboral. El IPREM (RDL 3/2004) sustituyó al SMI como módulo para calcular ayudas, subvenciones y prestaciones públicas."
  },
  {
    "id": 68,
    "tema": 6,
    "pregunta": "Si el Gobierno incrementa el SMI, ¿qué efecto produce mediante la regla de compensación y absorción (art. 27.1 ET) en un trabajador que ya percibía en cómputo anual un salario superior al nuevo SMI?",
    "opciones": [
      "Su salario debe incrementarse obligatoriamente en el mismo importe absoluto que haya subido el SMI.",
      "Se convierte la diferencia en salario en especie.",
      "Se reduce su salario base para igualarlo al SMI.",
      "No conlleva incremento automático de su retribución real si esta ya supera en cómputo anual al nuevo SMI, pues queda compensado y absorbido (salvo pacto en contrario)."
    ],
    "correcta": 3,
    "justificacion": "La revisión del SMI no afecta a la estructura ni a la cuantía de los salarios profesionales cuando estos, en su conjunto y cómputo anual, fueran superiores a aquel (mecanismo de compensación y absorción, art. 27.1 ET), salvo que convenio o contrato excluyan la absorción."
  },
  {
    "id": 69,
    "tema": 6,
    "pregunta": "Conforme al art. 607 de la LEC y art. 27.2 ET sobre inembargabilidad del salario, ¿qué porción del salario es inembargable con carácter general (salvo deudas de alimentos) y qué porcentaje se embarga en el primer tramo que exceda de 1 SMI hasta 2 SMI?",
    "opciones": [
      "Todo salario es embargable desde el primer euro hasta un 30 %.",
      "Es inembargable hasta 2 SMI completos.",
      "Es inembargable solo el 50 % del SMI, y del primer tramo adicional se embarga el 50 %.",
      "Es inembargable la cuantía equivalente al SMI, y del tramo entre 1 y 2 SMI se embarga el 30 %."
    ],
    "correcta": 3,
    "justificacion": "El SMI es inembargable en su cuantía íntegra (arts. 27.2 ET y 607.1 LEC, salvo ejecución por alimentos). Los tramos adicionales (art. 607.2 LEC) se embargan progresivamente: 30 % (1-2 SMI), 50 % (2-3 SMI), 60 % (3-4 SMI), 75 % (4-5 SMI) y 90 % (>5 SMI)."
  },
  {
    "id": 70,
    "tema": 6,
    "pregunta": "Fuera de concurso de acreedores, ¿qué abarca el llamado 'superprivilegio' salarial del art. 32.1 ET?",
    "opciones": [
      "Las indemnizaciones por despido hasta 20 mensualidades.",
      "Los salarios por los últimos 30 días de trabajo en cuantía que no supere el doble del SMI, con preferencia sobre cualquier otro crédito incluso garantizado con prenda o hipoteca.",
      "Los salarios de los últimos 12 meses sin límite de cuantía.",
      "Únicamente las pagas extraordinarias no cobradas."
    ],
    "correcta": 1,
    "justificacion": "El art. 32.1 ET (y en concurso como crédito contra la masa, art. 245.1 TRLC) otorga preferencia absoluta sobre cualquier otro crédito (incluidos los de garantía real) a los salarios por los últimos 30 días de trabajo hasta un límite del doble del SMI."
  },
  {
    "id": 71,
    "tema": 6,
    "pregunta": "En caso de insolvencia o concurso del empresario, ¿con qué límites responde el FOGASA (art. 33 ET) por salarios pendientes de pago y por indemnizaciones por despido?",
    "opciones": [
      "Salarios: hasta el doble del SMI diario (incluida parte proporcional de pagas extra) por un máximo de 120 días; indemnizaciones: hasta 1 anualidad con salario base máximo del doble del SMI diario.",
      "El FOGASA solo paga vacaciones no disfrutadas.",
      "Salarios: hasta 1 × SMI diario con un máximo de 30 días; indemnizaciones: hasta 3 anualidades.",
      "Salarios: sin límite de días ni cuantía; indemnizaciones: 45 días por año sin tope."
    ],
    "correcta": 0,
    "justificacion": "Conforme al art. 33 ET, el FOGASA abona salarios pendientes con el límite del doble del SMI diario (incluida prorrata de pagas extras) y un máximo de 120 días; e indemnizaciones reconocidas por despido o extinción hasta 1 anualidad (o 30 días/año en extinciones art. 50), sin que el salario diario base supere el doble del SMI."
  },
  {
    "id": 72,
    "tema": 6,
    "pregunta": "Si el FOGASA no dicta resolución expresa en el plazo de 3 meses desde la solicitud y en qué plazo puede impugnarse su resolución ante la jurisdicción social:",
    "opciones": [
      "Opera el silencio negativo; el plazo de demanda es de 20 días.",
      "No cabe recurso judicial alguno contra las resoluciones del FOGASA.",
      "Opera el silencio positivo tras 3 meses; contra la resolución del FOGASA cabe demanda ante la jurisdicción social en el plazo de 2 meses.",
      "Opera el silencio negativo tras 6 meses; solo cabe recurso ante el Tribunal Supremo."
    ],
    "correcta": 2,
    "justificacion": "Según recoge el temario (Tema 6, epígrafe 5.6), si el FOGASA no resuelve la solicitud en el plazo de 3 meses opera el silencio administrativo positivo, y contra la resolución del organismo cabe demanda ante la jurisdicción social en el plazo de 2 meses."
  },
  {
    "id": 73,
    "tema": 7,
    "pregunta": "El catálogo de derechos del trabajador en la relación individual de trabajo enumerado en el art. 4.2 ET (ocupación efectiva, promoción, no discriminación, integridad física, intimidad, salario puntual, acciones):",
    "opciones": [
      "Es una lista cerrada ('numerus clausus') que impide reconocer otros derechos derivados del contrato.",
      "Solo vincula a empresas con más de 50 trabajadores.",
      "Excluye expresamente el derecho a la ocupación efectiva.",
      "Es una lista abierta ('numerus apertus'), pues el art. 4.2.h) ET remite a cuantos otros se deriven específicamente del contrato de trabajo."
    ],
    "correcta": 3,
    "justificacion": "La enumeración del art. 4.2 ET es de 'numerus apertus' gracias a su apartado h) ('cuantos otros se deriven específicamente del contrato de trabajo'). Además, incluye el derecho fundamental a la no discriminación y a la protección frente al acoso."
  },
  {
    "id": 74,
    "tema": 7,
    "pregunta": "¿Cómo define el art. 6 de la LO 3/2007 la 'discriminación indirecta'?",
    "opciones": [
      "Una disposición, criterio o práctica aparentemente neutros que pone a personas de un sexo en desventaja particular respecto al otro, salvo justificación objetiva con finalidad legítima y medios necesarios y adecuados.",
      "Tratar a una persona de manera menos favorable que otra en situación comparable en atención directa a su sexo.",
      "Cualquier diferencia salarial entre dos categorías profesionales distintas.",
      "Exclusivamente el despido de una mujer embarazada."
    ],
    "correcta": 0,
    "justificacion": "Mientras la discriminación directa implica un trato menos favorable explícito por razón de sexo (o causa protegida), la discriminación indirecta se produce mediante una norma, criterio o práctica aparentemente neutro que genera una desventaja particular sin justificación objetiva, legítima y proporcionada."
  },
  {
    "id": 75,
    "tema": 7,
    "pregunta": "¿En qué consiste la 'garantía de indemnidad' (arts. 17.1 ET y 24 CE)?",
    "opciones": [
      "En la inmunidad del trabajador frente a accidentes no laborales.",
      "En que del ejercicio por el trabajador de acciones judiciales o actos preparatorios/reclamaciones no pueden seguirse represalias ni consecuencias perjudiciales para él, siendo nulo el despido represalia.",
      "En la prohibición de imponer sanciones por faltas muy graves a cualquier empleado.",
      "En que el empresario debe indemnizar al trabajador con 33 días por año si dimite."
    ],
    "correcta": 1,
    "justificacion": "La garantía de indemnidad (vinculada al derecho a la tutela judicial efectiva, art. 24 CE) prohíbe al empresario adoptar represalias (despido, sanciones, traslados) como reacción al ejercicio de reclamaciones o acciones judiciales por parte del trabajador, determinando la nulidad de la medida."
  },
  {
    "id": 76,
    "tema": 7,
    "pregunta": "Ante una orden dictada por el empresario dentro de su poder de dirección (arts. 5.c y 20.1 ET), ¿cuál es la regla general y cuándo existe 'desobediencia legítima' ('ius resistentiae')?",
    "opciones": [
      "Regla general: el trabajador debe obedecer ('solve et repete') e impugnar después si discrepa; existe desobediencia legítima si la orden es irregular y vulnera derechos fundamentales, atenta contra su dignidad/intimidad o supone un peligro para su vida o integridad física.",
      "El trabajador debe obedecer incluso órdenes ilícitas o peligrosas para su vida.",
      "El trabajador puede negarse a cumplir cualquier orden que no esté motivada por escrito.",
      "Solo existe obligación de obedecer órdenes firmadas por el Comité de Empresa."
    ],
    "correcta": 0,
    "justificacion": "Las órdenes dictadas en el ejercicio regular del poder de dirección no requieren motivación y deben cumplirse, sin perjuicio de su posterior impugnación. Sin embargo, el trabajador puede (y debe) desobedecer legítimamente órdenes que vulneren derechos fundamentales, la dignidad/intimidad o impliquen riesgo grave para la vida o salud."
  },
  {
    "id": 77,
    "tema": 7,
    "pregunta": "¿Qué consecuencias jurídicas puede tener el incumplimiento del deber de diligencia (arts. 5.a y 20.2 ET) según la gravedad y voluntariedad del descenso del rendimiento?",
    "opciones": [
      "El empresario está obligado a mantener el mismo incentivo económico.",
      "Únicamente una amonestación verbal sin más consecuencias.",
      "Si es voluntario y continuado, despido disciplinario (art. 54.2.e ET); si es involuntario por pérdida sobrevenida de aptitud, despido objetivo por ineptitud sobrevenida (art. 52.a ET) con 20 días/año; además de pérdida de incentivos o resolución por cláusula válida de rendimiento mínimo.",
      "Siempre da lugar a despido nulo."
    ],
    "correcta": 2,
    "justificacion": "La disminución continuada y voluntaria del rendimiento normal o pactado es causa de despido disciplinario (art. 54.2.e ET). Si no es culpable sino fruto de incapacidad sobrevenida, procede el despido objetivo por ineptitud (art. 52.a ET). También cabe pérdida de complementos por rendimiento o resolución por cláusula válida de rendimiento mínimo no abusiva."
  },
  {
    "id": 78,
    "tema": 7,
    "pregunta": "¿Cuándo incurre un trabajador que tiene dos empleos en 'competencia desleal' prohibida por el art. 21.1 ET?",
    "opciones": [
      "Cuando realiza una actividad en el mismo sector potencialmente capaz de disputar clientes o desviar intereses comerciales a su empresario (opera 'ope legis', sin necesidad de pacto previo).",
      "Cuando trabaje en otra empresa durante su período de vacaciones, en todo caso.",
      "Siempre que trabaje en dos empresas, aunque pertenezcan a sectores totalmente distintos.",
      "Únicamente si existe un pacto escrito de no concurrencia posterior."
    ],
    "correcta": 0,
    "justificacion": "El pluriempleo o pluriactividad (incluso en vacaciones, según el TC) es lícito en principio; la competencia desleal (que opera 'ope legis', sin pacto) requiere que la segunda actividad sea potencialmente capaz de disputar clientes o perjudicar los intereses del empresario (constituye transgresión de la buena fe, art. 54.2.d ET)."
  },
  {
    "id": 79,
    "tema": 7,
    "pregunta": "Para que el pacto de exclusividad o plena dedicación (art. 21.1 ET) sea válido, ¿qué requisitos deben concurrir y cómo puede dejarlo sin efecto el trabajador?",
    "opciones": [
      "Solo se exige en contratos formativos y dura un máximo de 6 meses.",
      "Debe constar por escrito con una compensación económica expresa y no simbólica; el trabajador puede recuperar su libertad de trabajo comunicándolo por escrito con 30 días de antelación y renunciando a la compensación.",
      "Puede ser verbal y sin compensación; el trabajador nunca puede desligarse.",
      "El empresario puede suprimirlo unilateralmente aunque el trabajador siga sin otro empleo."
    ],
    "correcta": 1,
    "justificacion": "El pacto de plena dedicación requiere formalización escrita y compensación económica expresa y de entidad suficiente (si es simbólica es nulo). El trabajador puede rescindirlo y recuperar su libertad comunicándolo por escrito con 30 días de antelación, perdiendo la compensación; el empresario no puede suprimirlo unilateralmente."
  },
  {
    "id": 80,
    "tema": 7,
    "pregunta": "¿Cuál es la duración máxima del pacto de permanencia (art. 21.4 ET) y qué consecuencia genera su incumplimiento por el trabajador?",
    "opciones": [
      "Duración máxima de 6 meses para técnicos; no genera indemnización.",
      "Duración máxima de 5 años; el incumplimiento genera despido disciplinario.",
      "Duración máxima de 2 años tras recibir una formación especializada a cargo del empresario; si abandona antes del plazo, el empresario tiene derecho a una indemnización de daños y perjuicios.",
      "Duración indefinida mientras el trabajador no cambie de residencia."
    ],
    "correcta": 2,
    "justificacion": "El pacto de permanencia (art. 21.4 ET) exige pacto escrito, formación profesional especializada efectiva a cargo del empresario (no cursos básicos o simbólicos) para poner en marcha proyectos o trabajos específicos, y una duración máxima de 2 años. Su incumplimiento obliga al trabajador a indemnizar daños y perjuicios."
  },
  {
    "id": 81,
    "tema": 7,
    "pregunta": "¿Cuáles son los plazos máximos legales del pacto de no competencia (no concurrencia) posterior a la extinción del contrato (art. 21.2 ET)?",
    "opciones": [
      "1 año en todo caso, sin distinción de categoría.",
      "5 años para técnicos y 2 años para los demás trabajadores.",
      "6 meses para técnicos y 2 años para los demás trabajadores.",
      "2 años para los técnicos y 6 meses para los demás trabajadores."
    ],
    "correcta": 3,
    "justificacion": "El art. 21.2 ET limita el pacto de no competencia postcontractual a un máximo de 2 años para los técnicos y 6 meses para los demás trabajadores, exigiendo además forma escrita, efectivo interés industrial o comercial del empresario y una compensación económica adecuada (no simbólica)."
  },
  {
    "id": 82,
    "tema": 7,
    "pregunta": "Si un extrabajador incumple un pacto válido de no competencia posterior tras extinguirse su contrato de trabajo, ¿qué acción puede ejercer el empresario?",
    "opciones": [
      "Despedirlo disciplinariamente conforme al art. 54.2.d) ET.",
      "Suspenderle de empleo y sueldo durante 60 días.",
      "Reclamar una indemnización por daños y perjuicios (y restitución de la compensación en su caso), pues ya no existe relación laboral y no cabe despido.",
      "Imponerle una multa de haber en su nuevo empleo."
    ],
    "correcta": 2,
    "justificacion": "Al operar el pacto de no concurrencia del art. 21.2 ET una vez extinguido el contrato, no cabe ejercer poder disciplinario (despido). La consecuencia del incumplimiento es la responsabilidad por daños y perjuicios reclamable ante la jurisdicción social."
  },
  {
    "id": 83,
    "tema": 7,
    "pregunta": "Según la jurisprudencia recogida en el Tema 7, el uso habitual del ordenador de la empresa por un trabajador en tiempo y lugar de trabajo para leer prensa digital, consultar portales inmobiliarios y responder correos personales:",
    "opciones": [
      "Constituye transgresión de la buena fe contractual y puede legitimar el despido disciplinario.",
      "Da lugar a un despido objetivo con indemnización de 20 días/año.",
      "Solo se sanciona como falta leve con amonestación verbal.",
      "Es siempre lícito por el derecho a la intimidad, incluso existiendo prohibición expresa."
    ],
    "correcta": 0,
    "justificacion": "Como señala el cuestionario del Tema 7 (pregunta 9), el uso abusivo y reiterado de medios informáticos empresariales en horario laboral para fines personales ajenos al trabajo constituye una transgresión de la buena fe contractual (art. 54.2.d ET) que puede justificar el despido disciplinario."
  },
  {
    "id": 84,
    "tema": 8,
    "pregunta": "Desde la reforma laboral de 2012, ¿cuál es el elemento de referencia obligatorio para la clasificación profesional en el art. 22 ET?",
    "opciones": [
      "La titulación académica sin atender a las funciones.",
      "El nivel salarial fijado libremente en cada nómina.",
      "Exclusivamente la categoría profesional tradicional.",
      "El grupo profesional (suprimiéndose la categoría profesional como unidad de referencia)."
    ],
    "correcta": 3,
    "justificacion": "El art. 22 ET establece el sistema de clasificación profesional mediante grupos profesionales (suprimiendo en 2012 las categorías profesionales). En caso de polivalencia funcional (funciones de más de un grupo), se requiere acuerdo y la clasificación se equipara al grupo cuyas funciones se desempeñen por más tiempo."
  },
  {
    "id": 85,
    "tema": 8,
    "pregunta": "En la movilidad funcional horizontal (dentro del mismo grupo profesional, art. 39.1 ET), ¿qué requisitos debe cumplir el empresario?",
    "opciones": [
      "Solo puede durar un máximo de 3 meses.",
      "Requiere autorización previa de la Inspección de Trabajo.",
      "Forma parte del 'ius variandi' ordinario: puede ordenarla libremente sin necesidad de justificar causa ni límite temporal (salvo límites en convenio y respeto a la dignidad y titulaciones).",
      "Acreditar causas económicas graves y seguir un período de consultas de 15 días."
    ],
    "correcta": 2,
    "justificacion": "La movilidad funcional horizontal (dentro del mismo grupo profesional) es manifestación del 'ius variandi' ordinario del empresario: no exige justificar razones técnicas u organizativas ni tiene límite temporal, salvo las limitaciones derivadas de titulaciones académicas/profesionales, dignidad del trabajador o convenio."
  },
  {
    "id": 86,
    "tema": 8,
    "pregunta": "En la movilidad funcional vertical transitoria (art. 39.2 y 3 ET) para realizar funciones SUPERIORES a las del grupo profesional, ¿qué derechos asisten al trabajador?",
    "opciones": [
      "Tiene derecho a la retribución correspondiente a las funciones efectivamente realizadas, y si supera 6 meses en 1 año u 8 meses en 2 años puede reclamar el ascenso o cobertura de vacante (salvo pacto en contrario en convenio).",
      "Adquiere el ascenso automáticamente a los 15 días.",
      "Mantiene su retribución de origen aunque realice funciones superiores.",
      "Puede ser despedido por ineptitud sobrevenida si no se adapta a las funciones superiores."
    ],
    "correcta": 0,
    "justificacion": "La movilidad vertical transitoria exige razones técnicas u organizativas y por el tiempo imprescindible. Si son funciones superiores, se cobra el salario de dichas funciones y puede reclamarse ascenso tras >6 meses en 1 año u >8 meses en 2 años. Si son inferiores, mantiene su retribución de origen y debe comunicarse motivadamente a los representantes. En ningún caso cabe despido objetivo por ineptitud o falta de adaptación."
  },
  {
    "id": 87,
    "tema": 8,
    "pregunta": "¿Cuál es la nota esencial que distingue la movilidad geográfica del art. 40 ET de un mero cambio de centro incluido en el 'ius variandi' ordinario?",
    "opciones": [
      "Que el trabajador pertenezca al comité de empresa.",
      "Que el nuevo centro esté a más de 10 kilómetros de distancia.",
      "Que dure más de 5 días laborables.",
      "Que el cambio de centro de trabajo obligue al trabajador a cambiar de residencia (salvo centros de trabajo móviles o itinerantes)."
    ],
    "correcta": 3,
    "justificacion": "La clave de la movilidad geográfica (art. 40 ET) es que el cambio de centro implique necesariamente un cambio de residencia del trabajador. Si no exige cambio de residencia o se trata de centros móviles/itinerantes, queda dentro del 'ius variandi' ordinario."
  },
  {
    "id": 88,
    "tema": 8,
    "pregunta": "Un desplazamiento geográfico temporal del art. 40.6 ET (≤ 12 meses en 3 años) de duración superior a 3 meses exige al empresario:",
    "opciones": [
      "Preaviso mínimo de 5 días laborables y concesión de un permiso de 4 días laborables en el domicilio de origen por cada 3 meses de desplazamiento (más gastos de viaje y dietas).",
      "Preaviso mínimo de 30 días e indemnización de 20 días por año si el trabajador se opone.",
      "Período de consultas de 15 días con la Inspección de Trabajo.",
      "Aprobación expresa por referéndum de la plantilla."
    ],
    "correcta": 0,
    "justificacion": "El desplazamiento temporal (no excede de 12 meses en un período de 3 años) requiere preaviso mínimo de 5 días laborables si dura más de 3 meses, y genera derecho a 4 días laborables de permiso en el domicilio de origen por cada 3 meses desplazado (con gastos de viaje a cargo de la empresa), además de gastos de viaje y dietas."
  },
  {
    "id": 89,
    "tema": 8,
    "pregunta": "En caso de traslado individual (> 12 meses en 3 años, art. 40.1 ET), ¿con cuánta antelación mínima debe notificarse y qué indemnización corresponde si el trabajador opta por extinguir su contrato?",
    "opciones": [
      "Preaviso de 5 días; indemnización de 12 días/año.",
      "Preaviso mínimo de 30 días; indemnización de 20 días de salario por año de servicio, con un máximo de 12 mensualidades.",
      "Preaviso de 15 días; indemnización de 33 días/año (máx. 24 mensualidades).",
      "No existe derecho a extinguir el contrato con indemnización."
    ],
    "correcta": 1,
    "justificacion": "El traslado individual (art. 40.1 ET) debe notificarse al trabajador y a sus representantes con al menos 30 días de antelación. El trabajador puede aceptar el traslado (con compensación de gastos), cumplirlo e impugnarlo judicialmente, o extinguir el contrato percibiendo 20 días por año de servicio con un tope de 12 mensualidades."
  },
  {
    "id": 90,
    "tema": 8,
    "pregunta": "En una modificación sustancial de condiciones de trabajo de carácter INDIVIDUAL (art. 41 ET), ¿cuál es el plazo de preaviso y qué tope máximo tiene la indemnización si el trabajador opta por rescindir el contrato?",
    "opciones": [
      "Sin preaviso; indemnización de 33 días/año en todo caso.",
      "Preaviso de 5 días; indemnización de 12 días/año (máx. 6 mensualidades).",
      "Preaviso de 30 días; indemnización de 20 días/año (máx. 12 mensualidades).",
      "Preaviso mínimo de 15 días; indemnización de 20 días de salario por año de servicio con un máximo de 9 mensualidades."
    ],
    "correcta": 3,
    "justificacion": "En la modificación sustancial individual (art. 41.3 ET) el preaviso mínimo es de 15 días. Si el trabajador resulta perjudicado (en jornada, horario, turnos, salario, rendimiento o funciones fuera del 39 ET), puede rescindir su contrato con 20 días/año y un tope de 9 mensualidades (ojo: 9 mensualidades, frente a las 12 del traslado del art. 40)."
  },
  {
    "id": 91,
    "tema": 8,
    "pregunta": "Una empresa de 200 trabajadores decide modificar sustancialmente la jornada de 25 trabajadores en un período de 90 días. Conforme a los umbrales de los arts. 40, 41 y 51 ET, esta modificación es:",
    "opciones": [
      "Individual, porque no llega a 30 trabajadores.",
      "Colectiva, porque en empresas de entre 100 y 300 trabajadores el umbral es del 10 % de la plantilla (20 trabajadores), y afecta a 25.",
      "Individual, porque en empresas de más de 100 trabajadores el umbral es del 25 %.",
      "Nula por afectar a más de 10 trabajadores."
    ],
    "correcta": 1,
    "justificacion": "Los umbrales colectivos (arts. 40.2, 41.2 y 51.1 ET) en 90 días son: al menos 10 trabajadores (<100 trabajadores); el 10 % (entre 100 y 300 trabajadores); o 30 trabajadores (>300 trabajadores). En una empresa de 200 trabajadores, el 10 % son 20, luego 25 supera el umbral y exige período de consultas de máx. 15 días."
  },
  {
    "id": 92,
    "tema": 8,
    "pregunta": "En los registros sobre la persona del trabajador, taquillas y efectos particulares (art. 18 ET), ¿qué requisitos acumulativos exige la ley?",
    "opciones": [
      "El art. 18 ET se aplica también íntegramente al control de ordenadores corporativos.",
      "Que se realice en secreto por un detective privado sin testigos.",
      "Autorización judicial previa en todo caso y realización fuera del horario laboral.",
      "Que sea necesario para proteger el patrimonio empresarial y del resto de trabajadores, en presencia de un representante de los trabajadores o de otro trabajador (si es posible), dentro del centro y en horas de trabajo."
    ],
    "correcta": 3,
    "justificacion": "El art. 18 ET exige tres requisitos acumulativos: (1) necesidad para proteger el patrimonio de la empresa y de los demás trabajadores; (2) respeto máximo a la dignidad e intimidad y asistencia de representante legal o, en su ausencia, otro trabajador (siempre que ello fuera posible); y (3) dentro del centro de trabajo y en horas de trabajo. La jurisprudencia excluye los ordenadores empresariales del art. 18 ET (sujetos al art. 20.3 y 20 bis ET con información previa)."
  },
  {
    "id": 93,
    "tema": 8,
    "pregunta": "Para que sea lícito el control empresarial del uso de los ordenadores de la empresa por los trabajadores (sin presencia del trabajador ni representante):",
    "opciones": [
      "Es indispensable haber informado previamente al trabajador de las reglas de uso del sistema, de que va a existir control y de los medios de control que se utilizarán.",
      "No hace falta ningún requisito previo porque el ordenador es propiedad de la empresa.",
      "Solo es válido si el trabajador cometió una falta muy grave previamente.",
      "Debe estar presente un representante sindical y un notario."
    ],
    "correcta": 0,
    "justificacion": "La jurisprudencia (TS y TEDH, doctrina Barbulescu) permite el control empresarial de ordenadores y dispositivos digitales (art. 20 bis ET) sin aplicar los requisitos del art. 18 ET, siempre que se haya informado previamente al trabajador de las pautas de uso, de la existencia del control y de los medios empleados, respetando la proporcionalidad."
  },
  {
    "id": 94,
    "tema": 8,
    "pregunta": "En ejercicio del poder disciplinario (art. 58 ET), ¿cuáles de las siguientes sanciones están TERMINANTEMENTE PROHIBIDAS en el ordenamiento laboral español?",
    "opciones": [
      "La suspensión de empleo y sueldo y la amonestación por escrito.",
      "La reducción de la duración de las vacaciones u otra minoración de los derechos al descanso, y la multa de haber.",
      "El traslado disciplinario previsto en convenio colectivo.",
      "La inhabilitación temporal para el ascenso prevista en convenio."
    ],
    "correcta": 1,
    "justificacion": "El art. 58.3 ET prohíbe expresamente imponer sanciones que consistan en la reducción de la duración de las vacaciones u otra minoración de los derechos al descanso del trabajador o multa de haber (sanción pecuniaria directa sobre el salario devengado)."
  },
  {
    "id": 95,
    "tema": 8,
    "pregunta": "¿Cuáles son los plazos de prescripción de las faltas laborales (art. 60.2 ET) desde que la empresa tiene conocimiento de su comisión y desde que se cometieron?",
    "opciones": [
      "No prescriben nunca si causaron perjuicio económico.",
      "Todas prescriben a los 20 días hábiles desde su comisión.",
      "Leves: 15 días; Graves: 30 días; Muy graves: 90 días; plazo máximo absoluto: 1 año.",
      "Leves: 10 días; Graves: 20 días; Muy graves: 60 días desde el conocimiento, y en todo caso a los 6 meses de haberse cometido."
    ],
    "correcta": 3,
    "justificacion": "Según el art. 60.2 ET, las faltas leves prescriben a los 10 días, las graves a los 20 días y las muy graves a los 60 días a partir de la fecha en que la empresa tuvo conocimiento de su comisión, y en todo caso a los 6 meses de haberse cometido (en faltas continuadas, desde la última). El plazo para impugnar la sanción por el trabajador es de 20 días hábiles de caducidad."
  },
  {
    "id": 96,
    "tema": 9,
    "pregunta": "Conforme al art. 34.2 ET, a falta de pacto en convenio o acuerdo con los representantes sobre distribución irregular de la jornada, ¿qué porcentaje de la jornada anual puede distribuir unilateralmente la empresa y con qué preaviso?",
    "opciones": [
      "Hasta el 50 % de la jornada con 15 días de preaviso.",
      "Hasta el 25 % de la jornada con 2 días de preaviso.",
      "Ninguno, requiere siempre autorización de la ITSS.",
      "Hasta el 10 % de la jornada de trabajo, con un preaviso mínimo de 5 días del día y hora de la prestación resultante."
    ],
    "correcta": 3,
    "justificacion": "El art. 34.2 ET permite a la empresa, en defecto de pacto, distribuir de manera irregular a lo largo del año el 10 % de la jornada de trabajo, respetando los períodos mínimos de descanso diario (12 h) y semanal, y preavisando con un mínimo de 5 días. Las diferencias se compensan en 12 meses."
  },
  {
    "id": 97,
    "tema": 9,
    "pregunta": "¿Cuál es la jornada diaria máxima ordinaria general (art. 34.3 ET), qué descanso mínimo debe haber entre jornadas, y qué régimen especial rige para los menores de 18 años?",
    "opciones": [
      "No existe límite diario en el ET, solo límite semanal de 40 horas.",
      "Máximo 10 horas diarias y 8 horas entre jornadas; menores de 18: 1 día de descanso.",
      "Máximo 8 horas diarias y 10 horas entre jornadas; menores de 18: máximo 7 horas diarias.",
      "Máximo 9 horas diarias (ampliable por convenio respetando 12 horas entre jornadas); menores de 18: máximo 8 horas diarias, pausa de 30 min si >4,5 h continuas y 2 días de descanso semanal no acumulables."
    ],
    "correcta": 3,
    "justificacion": "El art. 34.3 ET fija una jornada ordinaria máxima de 9 horas diarias (ampliable por convenio o acuerdo respetando en todo caso las 12 horas mínimas entre el final de una jornada y el comienzo de la siguiente). Los menores de 18 años tienen tope absoluto de 8 horas/día, pausa de 30 min si >4,5 h y 2 días ininterrumpidos de descanso semanal."
  },
  {
    "id": 98,
    "tema": 9,
    "pregunta": "Según la jurisprudencia del TJUE y el art. 34.5 ET sobre el tiempo de trabajo efectivo, ¿qué ocurre con las guardias presenciales en el centro y con las guardias de localización fuera del centro?",
    "opciones": [
      "Ninguna de las dos es tiempo de trabajo efectivo.",
      "Ambas son siempre tiempo de trabajo efectivo en su totalidad.",
      "Solo es tiempo de trabajo efectivo el tiempo que el trabajador está hablando por teléfono.",
      "La guardia presencial en el centro es tiempo de trabajo efectivo (aunque el trabajador pueda descansar); la guardia de localización fuera del centro no lo es, salvo que las restricciones de respuesta obliguen a estar en el domicilio o impidan de hecho usar el tiempo libre."
    ],
    "correcta": 3,
    "justificacion": "Conforme a la doctrina del TJUE (Simap, Jaeger, Matzak), la guardia presencial en el centro de trabajo computa íntegramente como tiempo de trabajo efectivo. La guardia localizada fuera del centro no es tiempo de trabajo, salvo que la obligación de disponibilidad y respuesta inmediata restrinja objetivamente la libertad del trabajador de dedicarse a sus propios intereses."
  },
  {
    "id": 99,
    "tema": 9,
    "pregunta": "¿Durante cuánto tiempo debe conservar la empresa el registro diario de jornada (art. 34.9 ET)?",
    "opciones": [
      "Durante 10 años.",
      "Durante 4 años, permaneciendo a disposición de las personas trabajadoras, de sus representantes y de la Inspección de Trabajo y Seguridad Social.",
      "Durante 1 año.",
      "Durante 2 años."
    ],
    "correcta": 1,
    "justificacion": "El art. 34.9 ET obliga a garantizar el registro diario de jornada (horario concreto de inicio y finalización) y a conservar los registros durante 4 años a disposición de trabajadores, representantes e ITSS."
  },
  {
    "id": 100,
    "tema": 9,
    "pregunta": "¿Quién tiene la consideración legal de 'trabajador nocturno' (art. 36.1 ET) y cuál es su límite máximo de jornada?",
    "opciones": [
      "Cualquier trabajador que haga una guardia mensual después de las 22:00.",
      "Quien trabaje a turnos rotativos de mañana y tarde.",
      "Quien trabaja entre las 20:00 y las 08:00; límite de 10 horas al día.",
      "Quien realiza normalmente en horario nocturno (22:00 a 06:00) al menos 3 horas de su jornada diaria, o se prevea que realice al menos 1/3 de su jornada anual en dicho horario; su jornada no puede exceder de 8 horas diarias de promedio en 15 días."
    ],
    "correcta": 3,
    "justificacion": "El art. 36.1 ET define trabajo nocturno como el realizado entre las 22:00 y las 06:00 horas, y trabajador nocturno a quien realice normalmente ≥3 horas diarias o ≥1/3 de su jornada anual en ese período. Su jornada máxima es de 8 horas diarias de promedio en un período de 15 días y tiene prohibidas las horas extra (salvo excepciones reglamentarias)."
  },
  {
    "id": 101,
    "tema": 9,
    "pregunta": "En el trabajo a turnos (art. 36.3 ET), ¿cuánto tiempo seguido puede estar un trabajador adscrito al turno de noche y hasta cuánto puede reducirse el descanso entre jornadas en caso de cambio de turno?",
    "opciones": [
      "Ningún trabajador estará en el turno de noche más de 2 semanas consecutivas (salvo adscripción voluntaria); en el cambio de turno el descanso entre jornadas puede reducirse hasta un mínimo de 7 horas.",
      "Máximo 4 semanas seguidas de noche; descanso mínimo de 12 horas sin reducción.",
      "Sin límite de semanas y descanso mínimo de 10 horas.",
      "Máximo 1 semana; descanso mínimo de 4 horas."
    ],
    "correcta": 0,
    "justificacion": "En empresas con procesos productivos continuos de 24 horas, ningún trabajador estará en el turno de noche más de 2 semanas consecutivas salvo adscripción voluntaria (art. 36.3 ET). Además, por RD 1561/1995, cuando no pueda disfrutarse el descanso mínimo de 12 horas al cambiar de turno, puede reducirse hasta 7 horas (compensando la diferencia)."
  },
  {
    "id": 102,
    "tema": 9,
    "pregunta": "¿Cuál es el límite máximo anual de horas extraordinarias comunes (art. 35.2 ET) y qué horas NO computan dentro de dicho tope?",
    "opciones": [
      "120 horas anuales, salvo pacto en contra.",
      "40 horas anuales, computando solo las nocturnas.",
      "100 horas anuales, computando todas sin excepción.",
      "80 horas anuales, sin que computen las horas extraordinarias por fuerza mayor ni las compensadas mediante descanso dentro de los 4 meses siguientes a su realización."
    ],
    "correcta": 3,
    "justificacion": "El art. 35.2 ET fija un tope máximo de 80 horas extraordinarias al año, excluyéndose del cómputo las realizadas para prevenir o reparar siniestros y daños extraordinarios y urgentes (fuerza mayor, siempre obligatorias) y aquellas que hayan sido compensadas mediante descanso dentro de los 4 meses siguientes."
  },
  {
    "id": 103,
    "tema": 9,
    "pregunta": "¿Cuál es la duración mínima del descanso semanal general (art. 37.1 ET) y cuántos días festivos laborales hay al año (art. 37.2 ET)?",
    "opciones": [
      "Descanso semanal de 2 días para todos los trabajadores; 10 festivos al año.",
      "Descanso semanal de 3 días cada mes; 16 festivos al año.",
      "Descanso semanal de 1 día; 12 festivos al año.",
      "Descanso semanal mínimo de 1 día y medio ininterrumpido (acumulable en períodos de hasta 14 días); 14 fiestas laborales al año (excepcionalmente 15, máx. 2 locales)."
    ],
    "correcta": 3,
    "justificacion": "El art. 37.1 ET establece un descanso semanal mínimo de día y medio ininterrumpido (por regla general tarde del sábado/mañana del lunes y día completo del domingo), acumulable hasta 14 días (11+3). Para menores de 18 años son 2 días no acumulables. Las fiestas laborales del art. 37.2 ET son 14 al año (máx. 2 locales)."
  },
  {
    "id": 104,
    "tema": 9,
    "pregunta": "En materia de vacaciones anuales (art. 38 ET), ¿qué ocurre si las vacaciones fijadas coinciden con una incapacidad temporal (IT) derivada de embarazo, parto o lactancia, o con una IT por contingencia común distinta?",
    "opciones": [
      "Si coincide con IT por embarazo/parto/lactancia o suspensión por nacimiento, se disfrutan al finalizar la suspensión sin límite de plazo; si coincide con IT por otras contingencias, se disfrutan tras el alta siempre que no hayan pasado más de 18 meses desde el final del año que las originó.",
      "Solo se recuperan si el trabajador preavisa con 2 meses antes de enfermar.",
      "Se compensan obligatoriamente en dinero en la nómina de diciembre.",
      "En ambos casos se pierden los días coincidentes si termina el año natural."
    ],
    "correcta": 0,
    "justificacion": "Conforme al art. 38.3 ET: (1) si coincide con IT derivada de embarazo, parto o lactancia o suspensión por nacimiento/adopción, hay derecho a disfrutarlas en fecha distinta al finalizar la suspensión aunque haya terminado el año natural, sin límite de 18 meses; (2) si es IT por otras contingencias, se disfrutan tras el alta mientras no hayan transcurrido más de 18 meses desde el final del año de devengo."
  },
  {
    "id": 105,
    "tema": 9,
    "pregunta": "¿Cuál es la duración de los permisos retribuidos del art. 37.3 ET por: (1) matrimonio o registro de pareja de hecho, (2) fallecimiento/hospitalización de cónyuge o pariente hasta 2.º grado, y (3) traslado de domicilio habitual?",
    "opciones": [
      "20 días, 3 días y 2 días, respectivamente.",
      "10 días, 5 días y ninguno por traslado de domicilio.",
      "15 días, 2 días en todo caso y 3 días.",
      "15 días naturales, 5 días (por accidente, enfermedad grave, hospitalización o intervención con reposo) y 1 día, respectivamente."
    ],
    "correcta": 3,
    "justificacion": "Según el art. 37.3 ET (tras RDL 5/2023): matrimonio o registro de pareja de hecho = 15 días; accidente/enfermedad grave, hospitalización o intervención quirúrgica sin hospitalización con reposo de cónyuge, pareja de hecho o parientes hasta 2.º grado (y convivientes) = 5 días (art. 37.3.b) (2 días o 4 con desplazamiento por fallecimiento sin ese supuesto en 37.3.b bis); traslado de domicilio habitual = 1 día."
  },
  {
    "id": 106,
    "tema": 9,
    "pregunta": "¿Qué características tiene el permiso por motivos familiares urgentes (fuerza mayor) del art. 37.9 ET (introducido por el RDL 5/2023) y el permiso de formación del art. 23.3 ET?",
    "opciones": [
      "El permiso de formación solo existe para menores de 25 años.",
      "Ninguno de los dos es retribuido en ningún porcentaje.",
      "El permiso por fuerza mayor familiar permite ausentarse por horas por motivos urgentes e imprevisibles siendo retribuidas las horas equivalentes a 4 días al año; el permiso de formación retribuido es de 20 horas anuales (acumulables hasta 5 años) con al menos 1 año de antigüedad.",
      "El de fuerza mayor familiar es de 15 días no retribuidos; el de formación de 40 horas desde el primer día."
    ],
    "correcta": 2,
    "justificacion": "El art. 37.9 ET reconoce el derecho a ausentarse del trabajo por causa de fuerza mayor familiar urgente (enfermedad o accidente que haga indispensable presencia inmediata), retribuyéndose las horas equivalentes a 4 días al año. El art. 23.3 ET otorga 20 horas anuales de formación vinculada a la actividad (acumulables hasta 5 años) a trabajadores con ≥1 año de antigüedad."
  },
  {
    "id": 107,
    "tema": 9,
    "pregunta": "En la reducción de jornada por cuidado de menor de 12 años o familiar (art. 37.6 ET), ¿en qué horquilla puede reducirse la jornada y quién concreta el horario?",
    "opciones": [
      "Entre 1/4 y 3/4 de la jornada; el horario lo fija libremente el empresario.",
      "Entre 1/10 y 1/3 de la jornada; decide el comité de empresa.",
      "Exactamente la mitad de la jornada sin reducción salarial.",
      "Entre al menos 1/8 y un máximo de 1/2 de la jornada (con disminución proporcional de salario); la concreción horaria corresponde al trabajador dentro de su jornada ordinaria, con preaviso de 15 días."
    ],
    "correcta": 3,
    "justificacion": "El art. 37.6 ET permite reducir la jornada entre 1/8 y 1/2 (con reducción proporcional del salario) para cuidado de menor de 12 años, persona con discapacidad o familiar hasta 2.º grado que no pueda valerse por sí mismo (y reducción de al menos 1/2 en cáncer o enfermedad grave del menor). La concreción horaria dentro de la jornada ordinaria corresponde al trabajador con 15 días de preaviso (art. 37.7 ET)."
  },
  {
    "id": 108,
    "tema": 10,
    "pregunta": "En la sucesión de empresas (art. 44 ET), ¿qué ocurre con las relaciones laborales existentes al transmitirse una entidad económica que mantiene su identidad?",
    "opciones": [
      "Se extinguen automáticamente con indemnización de 20 días por año.",
      "El nuevo empresario puede modificar libremente los salarios sin seguir el art. 41 ET.",
      "Solo se subrogan los contratos indefinidos, extinguiéndose los temporales.",
      "El cambio de titularidad no extingue por sí mismo la relación laboral: el nuevo empresario queda subrogado 'ope legis' en los derechos y obligaciones laborales y de Seguridad Social del anterior."
    ],
    "correcta": 3,
    "justificacion": "Conforme al art. 44.1 ET, la transmisión de empresa, centro o unidad productiva autónoma no extingue por sí misma el contrato: el cesionario queda subrogado imperativamente ('ope legis') en todos los derechos y obligaciones del cedente, sin poder alterar condiciones unilateralmente (debería acudir al art. 41 ET)."
  },
  {
    "id": 109,
    "tema": 10,
    "pregunta": "En una transmisión de empresa inter vivos (art. 44.3 ET), ¿durante cuánto tiempo responden solidariamente cedente y cesionario de las obligaciones laborales nacidas con ANTERIORIDAD a la transmisión?",
    "opciones": [
      "Durante 5 años.",
      "No existe responsabilidad solidaria del cedente tras la firma de la compraventa.",
      "Durante 3 años (y si la transmisión fuera declarada delito, también responden solidariamente de las nacidas con posterioridad).",
      "Durante 1 año."
    ],
    "correcta": 2,
    "justificacion": "El art. 44.3 ET establece la responsabilidad solidaria de cedente y cesionario durante los 3 años siguientes a la transmisión respecto de las obligaciones laborales nacidas antes de la transmisión y no satisfechas (extendiéndose a las posteriores si la cesión fuese declarada delito)."
  },
  {
    "id": 110,
    "tema": 10,
    "pregunta": "Tras una sucesión de empresa (art. 44.4 ET), ¿qué convenio colectivo sigue rigiendo para los trabajadores afectados?",
    "opciones": [
      "Quedan sin convenio colectivo durante 1 año.",
      "Salvo pacto en contrario celebrado tras la sucesión entre cesionario y representantes, siguen rigiéndose por el convenio aplicable en el momento de la transmisión hasta la fecha de su expiración o hasta la entrada en vigor de otro convenio colectivo nuevo aplicable a la entidad transmitida.",
      "Desde el día siguiente se aplica automáticamente el convenio del cesionario.",
      "Se aplica el Estatuto de los Trabajadores únicamente."
    ],
    "correcta": 1,
    "justificacion": "El art. 44.4 ET garantiza la ultraactividad/mantenimiento del convenio colectivo que venía aplicándose a los trabajadores transmitidos hasta su expiración o entrada en vigor de un nuevo convenio colectivo aplicable a la entidad económica transmitida, salvo pacto modificativo posterior."
  },
  {
    "id": 111,
    "tema": 10,
    "pregunta": "¿Qué diferencia esencial existe entre la suspensión del contrato de trabajo (art. 45 ET) y los permisos retribuidos o las vacaciones?",
    "opciones": [
      "Las vacaciones extinguen el contrato.",
      "Ninguna, todos suspenden el vínculo contractual.",
      "En la suspensión cesan temporalmente las obligaciones recíprocas de trabajar y de remunerar el trabajo subsistiendo el vínculo (y deberes accesorios como la buena fe); en permisos retribuidos y vacaciones el deber de remunerar se mantiene.",
      "En la suspensión el empresario sigue obligado a pagar el 100 % del salario base."
    ],
    "correcta": 2,
    "justificacion": "Según el art. 45.2 ET, la suspensión exonera de las obligaciones recíprocas de trabajar y remunerar el trabajo, manteniendo vivo el contrato. En los permisos retribuidos y vacaciones no hay suspensión porque el empresario mantiene la obligación retributiva."
  },
  {
    "id": 112,
    "tema": 10,
    "pregunta": "Respecto a la excedencia voluntaria ordinaria (art. 46.2 ET), ¿qué requisitos y efectos tiene?",
    "opciones": [
      "Exige al menos 1 año de antigüedad, dura entre 4 meses y 5 años, solo puede ejercerse de nuevo tras 4 años desde el final de la anterior y NO da reserva de puesto sino solo un derecho preferente al reingreso en vacantes de igual o similar categoría.",
      "Solo se concede para el cuidado de hijos.",
      "Computa íntegramente a efectos de antigüedad.",
      "Exige 6 meses de antigüedad, dura entre 1 y 10 años y otorga reserva del mismo puesto durante todo el tiempo."
    ],
    "correcta": 0,
    "justificacion": "La excedencia voluntaria (art. 46.2 ET) requiere ≥1 año de antigüedad, dura de 4 meses a 5 años (no cabe repetir hasta transcurridos 4 años desde el final de la anterior) y NO conlleva reserva de puesto de trabajo, sino un mero derecho preferente al reingreso en vacantes de igual o similar categoría."
  },
  {
    "id": 113,
    "tema": 10,
    "pregunta": "En la excedencia por cuidado de hijos y por cuidado de familiares (art. 46.3 ET), ¿cuáles son sus duraciones máximas y su régimen de reserva de puesto?",
    "opciones": [
      "Hasta 1 año en ambos casos con reserva indefinida del mismo puesto.",
      "Hasta 5 años en ambos casos, sin reserva de puesto.",
      "Hasta 3 años para cuidado de hijos y hasta 2 años (salvo convenio más favorable) para cuidado de familiares hasta 2.º grado; reserva del mismo puesto durante el 1.º año y, tras él, reserva de un puesto del mismo grupo profesional o categoría equivalente (computando el período a efectos de antigüedad).",
      "Solo 6 meses y no computa como antigüedad."
    ],
    "correcta": 2,
    "justificacion": "El art. 46.3 ET fija una duración de hasta 3 años desde el nacimiento/adopción para cuidado de hijos y de hasta 2 años (ampliable por convenio) para cuidado de familiares hasta 2.º grado (incluido cónyuge/pareja de hecho). Computa a efectos de antigüedad y reserva el mismo puesto el primer año (15 o 18 meses si familia numerosa) y después un puesto del mismo grupo profesional."
  },
  {
    "id": 114,
    "tema": 10,
    "pregunta": "En la suspensión del contrato por nacimiento, adopción o acogimiento (art. 48.4 ET), ¿cuál es su duración total por progenitor y cuántas semanas son obligatorias e ininterrumpidas tras el parto o resolución?",
    "opciones": [
      "16 semanas para la madre y 8 para el otro progenitor, todas voluntarias.",
      "12 semanas para cada uno, con 2 obligatorias.",
      "16 semanas para cada progenitor (derecho individual e intransferible), siendo las 6 primeras semanas inmediatamente posteriores al parto/resolución obligatorias, ininterrumpidas y a jornada completa.",
      "20 semanas transferibles entre ambos progenitores."
    ],
    "correcta": 2,
    "justificacion": "El art. 48.4 ET reconoce 16 semanas de suspensión para cada progenitor como derecho individual e intransferible. Las 6 semanas inmediatas posteriores al parto (o a la resolución en adopción/acogimiento) deben disfrutarse de forma obligatoria, ininterrumpida y a jornada completa; las 10 restantes pueden disfrutarse hasta los 12 meses del menor."
  },
  {
    "id": 115,
    "tema": 10,
    "pregunta": "Según la doctrina constitucional (STC 140/2024) recogida en el Tema 10, ¿qué duración corresponde a las familias monoparentales en la suspensión por nacimiento?",
    "opciones": [
      "20 semanas en total.",
      "Únicamente 16 semanas.",
      "26 semanas (las 16 semanas de la madre más 10 semanas adicionales correspondientes al otro progenitor, excluyendo las 6 semanas de disfrute conjunto obligatorio).",
      "32 semanas completas (16 + 16)."
    ],
    "correcta": 2,
    "justificacion": "Como detalla el Tema 10 (epígrafe 2.3 y pregunta 6 del cuestionario), la STC 140/2024 reconoce a las familias monoparentales una ampliación de 10 semanas adicionales a las 16 de la madre (total 26 semanas), al excluirse las 6 semanas iniciales que hubieran sido de disfrute simultáneo y obligatorio."
  },
  {
    "id": 116,
    "tema": 10,
    "pregunta": "Sobre el permiso parental del art. 48 bis ET, señale la opción CORRECTA:",
    "opciones": [
      "Solo puede disfrutarse de forma continua e inmediatamente tras el parto.",
      "Tiene una duración máxima de 8 meses para hijos menores de 3 años.",
      "Tiene una duración no superior a 8 semanas (en el esquema del temario: al menos 8 semanas continuas o discontinuas hasta que el menor cumpla 8 años; derecho individual e intransferible con preaviso de 10 días).",
      "Es transferible libremente al otro progenitor."
    ],
    "correcta": 2,
    "justificacion": "El art. 48 bis ET regula el permiso parental por hijo o menor acogido por >1 año hasta que cumpla 8 años, con carácter individual e intransferible, a tiempo completo o parcial, continuo o discontinuo, concretado por el trabajador con 10 días de preaviso (el temario destaca frente a la trampa de '8 meses' que se trata de 8 semanas)."
  },
  {
    "id": 117,
    "tema": 10,
    "pregunta": "En un ERTE por causas económicas, técnicas, organizativas o de producción (art. 47 ET), ¿qué diferencia existe en la definición de causa económica respecto al despido colectivo (art. 51 ET) y cuánto dura el período de consultas?",
    "opciones": [
      "En el ERTE basta disminución persistente de ingresos/ventas durante 2 trimestres consecutivos (frente a 3 del despido colectivo); el período de consultas es de máximo 15 días (7 días si la plantilla es <50 trabajadores).",
      "No existe período de consultas en los ERTE.",
      "Exige 4 trimestres de caída de ventas y consultas de 30 días.",
      "Exige autorización judicial previa."
    ],
    "correcta": 0,
    "justificacion": "El art. 47 ET exige un umbral más flexible que el despido colectivo: en la causa económica basta caída persistente de ingresos ordinarios o ventas durante 2 trimestres consecutivos (3 en el despido colectivo del art. 51 ET). El período de consultas dura como máximo 15 días (7 días en empresas de menos de 50 trabajadores)."
  },
  {
    "id": 118,
    "tema": 10,
    "pregunta": "¿Quién activa el Mecanismo RED de Flexibilidad y Estabilización del Empleo (art. 47 bis ET) y qué dos modalidades existen?",
    "opciones": [
      "Lo activa el Comité de Empresa; modalidades ordinaria y extraordinaria.",
      "Lo activan las Mutuas colaboradoras; solo modalidad sectorial de 6 meses.",
      "Lo activa el Consejo de Ministros; modalidad cíclica (coyuntura macroeconómica general, máx. 1 año) y modalidad sectorial (necesidades concretas de un sector, máx. 1 año + 2 prórrogas de 6 meses).",
      "Lo activa el juez de lo social; duración ilimitada."
    ],
    "correcta": 2,
    "justificacion": "El Mecanismo RED (art. 47 bis ET) debe ser activado previamente por acuerdo del Consejo de Ministros en dos modalidades: cíclica (máx. 1 año) y sectorial (máx. 1 año con hasta 2 prórrogas de 6 meses cada una), siguiendo después un procedimiento ante la autoridad laboral."
  },
  {
    "id": 119,
    "tema": 10,
    "pregunta": "En la suspensión o reducción de jornada por fuerza mayor temporal (art. 47.5 ET), ¿en qué plazo debe resolver la autoridad laboral y qué sentido tiene el silencio administrativo?",
    "opciones": [
      "Plazo de 15 días con silencio negativo.",
      "No interviene la autoridad laboral.",
      "Plazo de 5 días desde la solicitud (previo informe preceptivo de la ITSS salvo decisiones gubernativas de salud pública), produciéndose silencio administrativo positivo.",
      "Plazo de 30 días con silencio negativo."
    ],
    "correcta": 2,
    "justificacion": "Conforme al art. 47.5 ET, la autoridad laboral constata la existencia de fuerza mayor y debe dictar resolución en el plazo de 5 días desde la solicitud (recabando informe preceptivo de la ITSS, salvo impedimentos por decisiones de autoridades públicas/salud pública), operando el silencio positivo si no resuelve en plazo."
  },
  {
    "id": 120,
    "tema": 11,
    "pregunta": "¿Cuál es la diferencia fundamental entre la dimisión del trabajador [art. 49.1.d) ET] y el abandono?",
    "opciones": [
      "La dimisión solo cabe en contratos temporales y el abandono en indefinidos.",
      "La dimisión es la extinción voluntaria con preaviso/comunicación previa al empresario (sin indemnización), mientras que el abandono es la ausencia injustificada y definitiva del trabajo sin comunicación.",
      "El abandono da derecho a prestación contributiva por desempleo.",
      "No existe ninguna diferencia, ambas generan indemnización de 20 días/año."
    ],
    "correcta": 1,
    "justificacion": "La dimisión exige declaración de voluntad expresa y preaviso según convenio o costumbre; el abandono es la inasistencia definitiva sin preaviso ni comunicación (pudiendo acarrear daños y perjuicios si causa perjuicio acreditado)."
  },
  {
    "id": 121,
    "tema": 11,
    "pregunta": "¿Qué cuatro elementos esenciales debe reunir todo despido disciplinario (arts. 54–55 ET) para ser declarado procedente?",
    "opciones": [
      "Consulta de 30 días y pago simultáneo de 33 días/año.",
      "Únicamente carta verbal y audiencia al FOGASA.",
      "Formalidad (carta escrita con hechos precisos y fecha de efectos), tipicidad (art. 54.2 ET o convenio), causalidad (prueba de la causa) y proporcionalidad (incumplimiento grave y culpable).",
      "Preaviso de 15 días, indemnización de 20 días/año, autorización de la ITSS y causa económica."
    ],
    "correcta": 2,
    "justificacion": "El despido disciplinario (art. 54-55 ET) requiere: formalidad (carta escrita con hechos y fecha de efectos + expediente contradictorio si es representante + audiencia sindical si afiliado), tipicidad, causalidad y proporcionalidad (incumplimiento grave y culpable)."
  },
  {
    "id": 122,
    "tema": 11,
    "pregunta": "Si el empresario despide disciplinariamente a un representante legal de los trabajadores (o delegado sindical) o a un trabajador afiliado a un sindicato sin cumplir las garantías formales del art. 55.1 ET, ¿qué trámites previos exige la ley en cada caso?",
    "opciones": [
      "Ninguno distinto al resto de trabajadores.",
      "Autorización previa del Juzgado de lo Social en ambos casos.",
      "Referéndum de la plantilla.",
      "Para el representante de los trabajadores: apertura de expediente contradictorio previo; para el trabajador afiliado (si al empresario le consta): audiencia previa a los delegados sindicales de la sección sindical correspondiente."
    ],
    "correcta": 3,
    "justificacion": "El art. 55.1 ET exige apertura de expediente contradictorio (oyendo al interesado y a los restantes miembros de la representación) cuando el despedido sea representante legal o delegado sindical, y audiencia previa a los delegados sindicales de su sección si está afiliado a un sindicato y al empresario le consta."
  },
  {
    "id": 123,
    "tema": 11,
    "pregunta": "¿Qué plazo tiene el trabajador para impugnar cualquier despido ante la jurisdicción social y qué naturaleza tiene ese plazo?",
    "opciones": [
      "60 días hábiles.",
      "1 año de prescripción.",
      "30 días naturales de prescripción.",
      "20 días hábiles de caducidad desde el día siguiente a la fecha de efectos (suspendiéndose por la presentación de papeleta de conciliación ante el SMAC)."
    ],
    "correcta": 3,
    "justificacion": "Conforme al art. 59.3 ET y art. 103.1 LJS, el plazo para demandar contra el despido es de 20 días hábiles de caducidad (se suspende con la solicitud de conciliación previa ante el SMAC)."
  },
  {
    "id": 124,
    "tema": 11,
    "pregunta": "Cuando un despido disciplinario es declarado IMPROCEDENTE (art. 56 ET), ¿quién elige entre la readmisión o la indemnización de 33 días/año (máx. 24 mensualidades) y qué ocurre si no se opta en plazo?",
    "opciones": [
      "Siempre elige el trabajador; si no opta en 10 días, procede indemnización.",
      "Siempre procede la readmisión obligatoria sin posibilidad de indemnización.",
      "Con carácter general elige el empresario en el plazo de 5 días desde la notificación de la sentencia (si no opta, se entiende que opta por la readmisión); si el despedido es representante legal de los trabajadores o delegado sindical, la opción corresponde al trabajador.",
      "Elige la Inspección de Trabajo."
    ],
    "correcta": 2,
    "justificacion": "En el despido improcedente (art. 56 ET), la opción entre readmisión (con salarios de tramitación) o indemnización (33 días/año, máx. 24 mensualidades) corresponde al empresario en 5 días desde la sentencia (salvo si es representante legal o delegado sindical, en cuyo caso opta este). La falta de opción equivale a optar por la readmisión."
  },
  {
    "id": 125,
    "tema": 11,
    "pregunta": "Si una empresa despide a una trabajadora embarazada sin conocer su estado de embarazo y sin poder acreditar causa procedente de despido, ¿cómo deberá calificar el juez el despido?",
    "opciones": [
      "Improcedente, porque el empresario desconocía el embarazo.",
      "Extinción por causas objetivas con 20 días/año.",
      "Procedente, porque no hubo intención discriminatoria.",
      "Nulo (nulidad objetiva legal del art. 55.5 ET), pues en los supuestos de nulidad legal no cabe la declaración de improcedencia: o es procedente (si hay causa acreditada) o es nulo (readmisión inmediata + salarios de tramitación)."
    ],
    "correcta": 3,
    "justificacion": "La nulidad legal del art. 55.5.b) ET es objetiva y automática (no requiere conocimiento empresarial del embarazo ni móvil discriminatorio): el despido de trabajadora embarazada (y otros supuestos protegidos: nacimiento, permiso parental, conciliación art. 37.3.b/4/5/6, adaptación 34.8, 12 meses posteriores a nacimiento) solo puede ser PROCEDENTE (si se prueba causa válida) o NULO, nunca improcedente."
  },
  {
    "id": 126,
    "tema": 11,
    "pregunta": "¿Cuál de las siguientes leyes ha ampliado expresamente las causas de discriminación determinante de nulidad constitucional del despido incluyendo la enfermedad o condición de salud?",
    "opciones": [
      "La Ley 15/2022, integral para la igualdad de trato y la no discriminación.",
      "La Ley 14/1994 de ETT.",
      "La Ley 20/2007 del Estatuto del Trabajo Autónomo.",
      "El RDL 17/1977 de Relaciones de Trabajo."
    ],
    "correcta": 0,
    "justificacion": "La Ley 15/2022, integral para la igualdad de trato y la no discriminación, incluyó expresamente la enfermedad o condición de salud, estado serológico o predisposición genética como motivos prohibidos de discriminación, reforzando la calificación de nulidad del despido discriminatorio."
  },
  {
    "id": 127,
    "tema": 11,
    "pregunta": "En el despido objetivo (arts. 52–53 ET), ¿qué requisitos formales simultáneos debe cumplir el empresario y qué ocurre si incumple la forma (por ejemplo, omite poner a disposición la indemnización sin alegar iliquidez)?",
    "opciones": [
      "Autorización administrativa previa; la falta de preaviso de 15 días hace nulo el despido.",
      "Carta escrita expresando la causa, puesta a disposición simultánea de la indemnización de 20 días/año (máx. 12 mensualidades, salvo iliquidez por causa económica) y preaviso de 15 días (con licencia de 6 h semanales); el defecto formal acarrea la IMPROCEDENCIA (no nulidad).",
      "Indemnización de 33 días/año en la carta; si falta preaviso se convierte en despido colectivo.",
      "Solo carta verbal; la omisión determina nulidad automática."
    ],
    "correcta": 1,
    "justificacion": "El art. 53.1 ET exige: comunicación escrita con causa, puesta a disposición simultánea de la indemnización de 20 días/año (máx. 12 mensualidades) y preaviso de 15 días (con permiso de 6 h/semana para buscar empleo). La falta de estos requisitos genera improcedencia (salvo la mera omisión del preaviso, que obliga a abonarlo en salario)."
  },
  {
    "id": 128,
    "tema": 11,
    "pregunta": "En el despido colectivo (art. 51 ET), ¿cuánto dura como máximo el período de consultas y si se requiere autorización administrativa previa?",
    "opciones": [
      "Dura máximo 30 días naturales (o 15 días en empresas de <50 trabajadores); desde 2012 NO se requiere autorización administrativa previa (salvo en fuerza mayor, art. 51.7 ET).",
      "No hay período de consultas si hay causa económica de 3 trimestres.",
      "Dura exactamente 7 días y necesita autorización judicial previa.",
      "Dura máximo 60 días y siempre requiere autorización previa de la autoridad laboral."
    ],
    "correcta": 0,
    "justificacion": "El despido colectivo por causas ETOP (art. 51 ET) exige período de consultas de máx. 30 días naturales (máx. 15 días si <50 trabajadores) e informe de la ITSS, pero NO requiere autorización administrativa previa desde la reforma de 2012 (sí la requiere el despido por fuerza mayor del art. 51.7 ET)."
  },
  {
    "id": 129,
    "tema": 11,
    "pregunta": "Según la reforma del art. 50.1.b) ET por la Ley Orgánica 1/2025 recogida en el Tema 11, ¿cuándo se entiende que existe falta de pago o retraso continuado en el abono del salario que legitima la extinción causal por voluntad del trabajador?",
    "opciones": [
      "Con un único retraso de 2 días.",
      "Cuando se adeuden 12 mensualidades consecutivas.",
      "Cuando se supere en 15 días la fecha fijada para el abono del salario, concurriendo en el período de 1 año el adeudo de 3 mensualidades completas (aun no consecutivas) o el retraso en el pago durante 6 meses (aun no consecutivos).",
      "Únicamente si la empresa entra en concurso de acreedores."
    ],
    "correcta": 2,
    "justificacion": "La LO 1/2025 concretó objetivamente el art. 50.1.b) ET: hay retraso cuando se excede en 15 días la fecha de pago, y gravedad suficiente cuando en el último año se adeuden 3 mensualidades completas (aun no consecutivas) o haya retraso durante 6 meses (aun no consecutivos), dando derecho a indemnización de 33 días/año (máx. 24 mensualidades)."
  },
  {
    "id": 130,
    "tema": 11,
    "pregunta": "En la extinción causal solicitada por el trabajador (art. 50 ET), ¿cómo se produce el cese de la relación laboral?",
    "opciones": [
      "Se produce al terminar los 15 días de preaviso.",
      "Es automática desde que el trabajador envía un burofax a la empresa.",
      "Requiere demanda y pronunciamiento judicial ante el Juzgado de lo Social, debiendo el trabajador continuar prestando servicios hasta la sentencia firme (salvo excepciones de riesgo o dignidad).",
      "La declara directamente la Inspección de Trabajo."
    ],
    "correcta": 2,
    "justificacion": "A diferencia del despido, la extinción del art. 50 ET no es unilateral y automática: el trabajador debe interponer demanda judicial y permanecer en su puesto hasta la sentencia (salvo medidas cautelares o supuestos graves contra dignidad/integridad o impago intolerable)."
  },
  {
    "id": 131,
    "tema": 11,
    "pregunta": "Tras la Ley 2/2025, de 29 de abril, ¿qué efecto produce la declaración de incapacidad permanente (total, absoluta o gran invalidez) sobre el contrato de trabajo?",
    "opciones": [
      "Ya NO es causa de extinción automática: el trabajador puede mantener la relación laboral y la empresa dispone de 3 meses para realizar ajustes razonables o cambiarlo de puesto (solo cabe extinguir si supone carga excesiva, no hay puesto compatible o el trabajador rechaza el cambio).",
      "Produce la extinción automática e inmediata del contrato sin más trámite.",
      "Convierte el contrato en fijo-discontinuo automáticamente.",
      "Obliga al trabajador a jubilarse forzosamente."
    ],
    "correcta": 0,
    "justificacion": "La Ley 2/2025 eliminó la incapacidad permanente como causa de extinción automática del art. 49.1.e) ET: prioriza el mantenimiento del empleo, otorgando 3 meses a la empresa para efectuar ajustes razonables o reubicación en puesto compatible."
  },
  {
    "id": 132,
    "tema": 11,
    "pregunta": "¿Qué indemnización corresponde a los trabajadores cuando se extingue su contrato por muerte, jubilación o incapacidad del empresario persona física (sin sucesión), frente a la extinción de la personalidad jurídica del empresario?",
    "opciones": [
      "En ambos casos 20 días por año con tope de 12 mensualidades.",
      "En ambos casos 1 mes de salario.",
      "Empresario persona física: indemnización de 1 mes de salario; empresario persona jurídica: procedimiento de despido colectivo (art. 51 ET) e indemnización de 20 días/año (máx. 12 mensualidades).",
      "En ninguno de los dos casos existe indemnización."
    ],
    "correcta": 2,
    "justificacion": "Según el art. 49.1.g) ET, si desaparece el empresario persona física (muerte, jubilación, incapacidad sin sucesión), la indemnización es de 1 mes de salario; si se extingue la personalidad jurídica del contratante, deben seguirse los trámites del art. 51 ET (despido colectivo), correspondiendo 20 días/año (máx. 12 mensualidades)."
  },
  {
    "id": 133,
    "tema": 12,
    "pregunta": "¿Qué colectivos están EXCLUIDOS constitucional y legalmente (art. 1 LOLS) del derecho de libertad sindical?",
    "opciones": [
      "Los jubilados y los trabajadores autónomos sin empleados.",
      "Los miembros de las Fuerzas Armadas e Institutos Armados de carácter militar (Guardia Civil) y los Jueces, Magistrados y Fiscales mientras se hallen en activo.",
      "Todo el personal funcionario de la Administración Pública.",
      "Los trabajadores extranjeros en situación irregular y los desempleados."
    ],
    "correcta": 1,
    "justificacion": "Conforme a los arts. 28.1 y 127.1 CE y art. 1 LOLS, están excluidos del derecho de sindicación los miembros de las Fuerzas Armadas y Guardia Civil (institutos armados de carácter militar) y los Jueces, Magistrados y Fiscales en activo. Sí son titulares los trabajadores activos (incluidos extranjeros), parados, jubilados, incapacitados y autónomos sin asalariados."
  },
  {
    "id": 134,
    "tema": 12,
    "pregunta": "¿Qué comprende la 'libertad sindical individual negativa' (art. 28.1 CE)?",
    "opciones": [
      "La prohibición de hacer huelga sin autorización sindical.",
      "El deber de no pagar cuotas sindicales si el convenio es estatutario.",
      "La prohibición de crear nuevos sindicatos en una empresa.",
      "El derecho del trabajador a NO afiliarse a ningún sindicato y a darse de baja libremente, siendo nulas las cláusulas de sindicación obligatoria."
    ],
    "correcta": 3,
    "justificacion": "El art. 28.1 CE proclama expresamente que 'nadie podrá ser obligado a afiliarse a un sindicato' (libertad sindical negativa), prohibiendo las cláusulas de seguridad sindical ('closed shop' o afiliación obligatoria)."
  },
  {
    "id": 135,
    "tema": 12,
    "pregunta": "¿Cuándo adquiere personalidad jurídica propia y plena capacidad de obrar un sindicato tras depositar sus estatutos ante la autoridad laboral (art. 4.7 LOLS)?",
    "opciones": [
      "Desde el mismo instante de la firma del acta fundacional.",
      "A los 6 meses de su inscripción en el Registro Mercantil.",
      "Únicamente cuando alcance el 10 % de audiencia electoral.",
      "Transcurridos 20 días hábiles desde el depósito de los estatutos, salvo que la autoridad laboral inste su rechazo ante el juez."
    ],
    "correcta": 3,
    "justificacion": "Conforme al art. 4.7 LOLS, el sindicato adquiere personalidad jurídica y plena capacidad de obrar transcurridos 20 días hábiles desde el depósito de sus estatutos en la oficina pública correspondiente."
  },
  {
    "id": 136,
    "tema": 12,
    "pregunta": "¿Qué requisito de audiencia electoral exige la LOLS (art. 6.2) para ser 'sindicato más representativo a nivel estatal' y cuál para serlo 'a nivel de Comunidad Autónoma' (art. 7.1)?",
    "opciones": [
      "Se mide exclusivamente por el número de trabajadores afiliados cotizantes.",
      "Estatal: ≥ 50 % de los votos; CC.AA.: ≥ 25 % sin mínimo de representantes.",
      "Estatal: ≥ 10 % del total de delegados de personal y miembros de comités de empresa en el conjunto del Estado; CC.AA.: ≥ 15 % en la Comunidad Autónoma, siempre que cuenten con un mínimo de 1.500 representantes.",
      "Estatal: ≥ 15 % de afiliados; CC.AA.: ≥ 10 % de afiliados."
    ],
    "correcta": 2,
    "justificacion": "La representatividad sindical en España NO se mide por el número de afiliados, sino por la audiencia electoral en elecciones a representación unitaria: ≥10 % a nivel estatal (art. 6.2 LOLS: p. ej. UGT y CC.OO.) y ≥15 % con al menos 1.500 representantes a nivel autonómico (art. 7.1 LOLS: p. ej. ELA, LAB, CIG)."
  },
  {
    "id": 137,
    "tema": 12,
    "pregunta": "En el sistema español de doble canal de representación en la empresa, ¿qué órganos integran la representación UNITARIA y qué naturaleza tienen?",
    "opciones": [
      "Los delegados de personal (<50 trabajadores) y el comité de empresa (≥50 trabajadores); tienen naturaleza extrasindical y representan a todos los trabajadores del centro, estén o no afiliados.",
      "Únicamente los representantes designados por la dirección de la empresa.",
      "El comité intercentros y la comisión paritaria.",
      "Las secciones sindicales y los delegados sindicales; tienen naturaleza sindical."
    ],
    "correcta": 0,
    "justificacion": "El doble canal distingue la representación unitaria o electiva (Título II ET: delegados de personal y comités de empresa, órganos extrasindicales elegidos por sufragio libre, personal, secreto y directo de toda la plantilla) de la representación sindical (Título IV LOLS: secciones sindicales y delegados sindicales)."
  },
  {
    "id": 138,
    "tema": 12,
    "pregunta": "¿Cuál es la escala numérica de delegados de personal en centros de menos de 50 trabajadores (art. 62.1 ET)?",
    "opciones": [
      "De 6 a 10 trabajadores: 1 delegado si lo deciden por mayoría; de 11 a 30 trabajadores: 1 delegado; de 31 a 49 trabajadores: 3 delegados.",
      "Hasta 25 trabajadores: 1 delegado; de 26 a 49: 2 delegados.",
      "En centros de menos de 50 trabajadores nunca hay representación unitaria.",
      "De 6 a 10: 3 delegados obligatorios; de 11 a 49: 5 delegados."
    ],
    "correcta": 0,
    "justificacion": "Según el art. 62.1 ET: en centros de 6 a 10 trabajadores puede haber 1 delegado de personal si lo deciden por mayoría; en centros de más de 10 y menos de 50: hasta 30 trabajadores corresponde 1 delegado, y de 31 a 49 corresponden 3 delegados (ejercen la representación mancomunadamente)."
  },
  {
    "id": 139,
    "tema": 12,
    "pregunta": "¿Cuántos miembros integran un Comité de Empresa (art. 66.1 ET) en un centro con 200 trabajadores y cuál es el máximo de miembros del Comité Intercentros (art. 63.3 ET)?",
    "opciones": [
      "200 trabajadores: 13 miembros; Comité Intercentros: máximo 5 miembros.",
      "200 trabajadores: 9 miembros (escala 101-250 = 9); Comité Intercentros (solo si se pacta en convenio): máximo 13 miembros.",
      "200 trabajadores: 17 miembros; Comité Intercentros: ilimitado.",
      "200 trabajadores: 5 miembros; Comité Intercentros: máximo 25 miembros."
    ],
    "correcta": 1,
    "justificacion": "La escala del art. 66.1 ET es: 50-100 = 5; 101-250 = 9; 251-500 = 13; 501-750 = 17; 751-1000 = 21; >1000 = 2 por cada mil o fracción hasta máx. 75. El Comité Intercentros (art. 63.3 ET) solo puede constituirse por convenio colectivo y tendrá un máximo de 13 miembros."
  },
  {
    "id": 140,
    "tema": 12,
    "pregunta": "En el ejercicio de la competencia de consulta del Comité de Empresa (art. 64.5 ET, p. ej. reestructuraciones, traslado de instalaciones o planes de formación), ¿de qué plazo dispone el comité para emitir su informe?",
    "opciones": [
      "5 días naturales.",
      "2 meses.",
      "15 días desde que haya sido solicitado y remitida la información correspondiente.",
      "30 días hábiles."
    ],
    "correcta": 2,
    "justificacion": "El art. 64.6 ET dispone que los informes que deba emitir el comité de empresa deberán elaborarse en el plazo máximo de 15 días desde que hayan sido solicitados y remitidas las informaciones correspondientes."
  },
  {
    "id": 141,
    "tema": 12,
    "pregunta": "Entre las garantías de los miembros del comité de empresa y delegados de personal (art. 68 ET), ¿durante qué período posterior a la expiración de su mandato gozan de protección frente a despidos o sanciones basados en el ejercicio de su representación?",
    "opciones": [
      "Durante los 5 años siguientes al cese.",
      "Solo mientras dure el mandato.",
      "Durante el mandato y dentro del año siguiente a la expiración del mismo (salvo revocación o dimisión), siempre que el despido o sanción se base en la acción del trabajador en el ejercicio de su representación.",
      "No pueden ser despedidos ni siquiera por falta muy grave ajena a su función representativa."
    ],
    "correcta": 2,
    "justificacion": "El art. 68.c) ET protege al representante frente al despido o sanción durante el ejercicio de sus funciones y dentro del año siguiente a la expiración de su mandato (salvo revocación o dimisión) cuando se base en la acción representativa. Sí cabe sanción o despido procedente por causas ajenas a la representación."
  },
  {
    "id": 142,
    "tema": 12,
    "pregunta": "¿Cuál es el crédito de horas mensuales retribuidas de cada representante unitario (art. 68.e ET) en una empresa de 150 trabajadores, y si es posible acumular dichas horas entre miembros del comité?",
    "opciones": [
      "20 horas al mes (escala 101-250 trabajadores); por convenio colectivo puede pactarse la acumulación de horas en uno o varios miembros, sin rebasar el máximo total.",
      "30 horas al mes; la acumulación solo la autoriza el empresario unilateralmente.",
      "40 horas al mes para todas las empresas.",
      "15 horas al mes; está prohibida la acumulación."
    ],
    "correcta": 0,
    "justificacion": "La escala del crédito horario mensual (art. 68.e ET) es: ≤100 = 15 h; 101-250 = 20 h; 251-500 = 30 h; 501-750 = 35 h; ≥751 = 40 h. Por convenio colectivo puede pactarse la acumulación de horas de distintos miembros en uno o varios, pudiendo quedar relevados del trabajo ('liberados sindicales')."
  },
  {
    "id": 143,
    "tema": 12,
    "pregunta": "¿A partir de qué número de trabajadores en la empresa o centro de trabajo tienen derecho las secciones sindicales de sindicatos con presencia en el comité a contar con Delegados Sindicales (art. 10.1 LOLS) y a disponer de un local adecuado (art. 8.2.c LOLS)?",
    "opciones": [
      "Desde 10 trabajadores.",
      "Desde 50 trabajadores.",
      "En empresas o centros de trabajo que ocupen a más de 250 trabajadores.",
      "Únicamente en empresas de más de 1.000 trabajadores."
    ],
    "correcta": 2,
    "justificacion": "Cualquier trabajador afiliado puede constituir una sección sindical en cualquier empresa; pero el derecho a contar con local propio adecuado (art. 8.2.c LOLS) y a elegir delegados sindicales con crédito horario y garantías (art. 10.1 LOLS) solo rige legalmente en empresas o centros de más de 250 trabajadores (salvo mejora en convenio)."
  },
  {
    "id": 144,
    "tema": 12,
    "pregunta": "El delegado sindical que NO forma parte del comité de empresa (art. 10.3 LOLS) tiene derecho a:",
    "opciones": [
      "Asistir a las reuniones del comité de empresa con voz y con voto decisorio.",
      "Sustituir al presidente del comité de empresa cuando falte.",
      "Únicamente repartir propaganda fuera del centro de trabajo, sin garantías del art. 68 ET.",
      "Asistir a las reuniones del comité de empresa y de los órganos internos de prevención de riesgos con voz pero sin voto, acceder a la misma información que el comité y ser oído antes de medidas colectivas y despidos/sanciones de afiliados."
    ],
    "correcta": 3,
    "justificacion": "Conforme al art. 10.3 LOLS, los delegados sindicales que no formen parte del comité tienen las mismas garantías que los miembros de este, acceso a la misma información y documentación (con deber de sigilo, art. 65 ET), derecho a ser oídos en medidas colectivas y sanciones/despidos de afiliados, y a asistir a reuniones del comité CON VOZ pero SIN VOTO."
  },
  {
    "id": 145,
    "tema": 13,
    "pregunta": "Respecto al ámbito personal de un convenio colectivo estatutario (epígrafe 1 del Tema 13), ¿qué exclusiones son válidas y cuáles ilícitas?",
    "opciones": [
      "Pueden excluirse libremente a los trabajadores temporales y extranjeros.",
      "No cabe ninguna exclusión personal en ningún convenio.",
      "Es válida la exclusión de colectivos con propia vía negocial o alto poder individual (p. ej. altos directivos o pilotos con convenio propio), pero es nula la exclusión de colectivos vulnerables (temporales, extranjeros) que quedarían sin cobertura.",
      "Solo se aplica a quienes firman la adhesión individual."
    ],
    "correcta": 2,
    "justificacion": "Las partes definen el ámbito funcional, territorial, temporal y personal del convenio. Sin embargo, las exclusiones personales solo son lícitas si el colectivo excluido dispone de suficiente poder negociador o convenio propio (p. ej. altos directivos), siendo discriminatorias e ilícitas si marginan a colectivos vulnerables (temporales, extranjeros)."
  },
  {
    "id": 146,
    "tema": 13,
    "pregunta": "¿Cuál de las siguientes entidades CARECE de capacidad jurídica para negociar un convenio colectivo estatutario?",
    "opciones": [
      "Los colegios profesionales, las cámaras de comercio y las cofradías de pescadores (así como el conjunto de trabajadores firmando directamente sin representantes).",
      "Las secciones sindicales que sumen la mayoría del comité.",
      "Las asociaciones empresariales y los sindicatos.",
      "El comité de empresa en un convenio de empresa."
    ],
    "correcta": 0,
    "justificacion": "Según el Tema 13 (epígrafe 2.1), colegios profesionales, cámaras de comercio y cofradías de pescadores son corporaciones de derecho público o adscripción obligatoria, no asociaciones empresariales en sentido estricto, por lo que carecen de capacidad negociadora. Tampoco la asamblea directa de trabajadores firma convenios estatutarios."
  },
  {
    "id": 147,
    "tema": 13,
    "pregunta": "En la negociación de un convenio colectivo SECTORIAL (arts. 87.2 y 88.2 ET), ¿qué diferencia existe entre 'legitimación inicial' y 'legitimación plena' en el banco social?",
    "opciones": [
      "Legitimación inicial (derecho a estar en la mesa): sindicatos más representativos (estatales o CC.AA.) o con ≥10 % de representantes unitarios en el ámbito; legitimación plena (para constituir válidamente la comisión negociadora): reunir >50 % de los representantes unitarios en ese ámbito.",
      "La legitimación se mide por número de afiliados cotizantes, nunca por resultados electorales.",
      "Legitimación plena exige el 100 % de los sindicatos.",
      "Son exactamente lo mismo: basta tener un 5 % de afiliados."
    ],
    "correcta": 0,
    "justificacion": "Un sindicato con legitimación inicial (≥10 % de representantes en el ámbito o más representativo) tiene derecho a participar en la comisión negociadora, pero solo habrá legitimación plena para constituir válidamente la mesa y pactar un convenio estatutario cuando los bancos representen la mayoría absoluta (>50 % de representantes unitarios y empresas que empleen >50 % de trabajadores, art. 88.2 ET)."
  },
  {
    "id": 148,
    "tema": 13,
    "pregunta": "En un convenio de empresa o ámbito inferior (art. 87.1 ET), si tanto el comité de empresa como las secciones sindicales (que sumen la mayoría del comité) deciden negociar por el banco social, ¿quién tiene preferencia?",
    "opciones": [
      "Elige libremente el empresario.",
      "Deben negociar ambos por separado dos convenios paralelos.",
      "Las secciones sindicales tienen preferencia si así lo acuerdan y suman la mayoría de los miembros del comité o delegados de personal.",
      "Siempre el comité de empresa."
    ],
    "correcta": 2,
    "justificacion": "Conforme al art. 87.1 ET, en los convenios de empresa están legitimados el comité/delegados de personal o las secciones sindicales que sumen la mayoría de los miembros del comité; y si las secciones sindicales acuerdan intervenir, tienen preferencia negociadora sobre la representación unitaria."
  },
  {
    "id": 149,
    "tema": 13,
    "pregunta": "En un convenio colectivo estatutario, ¿qué diferencia hay entre 'cláusulas normativas' y 'cláusulas obligacionales'?",
    "opciones": [
      "Las normativas regulan condiciones de trabajo y obligan 'erga omnes' a todos los empresarios y trabajadores del ámbito; las obligacionales generan deberes solo entre las organizaciones firmantes (p. ej. cláusulas de paz laboral).",
      "Las obligacionales vinculan a todos los trabajadores del sector y las normativas solo al Estado.",
      "Las normativas son nulas tras la denuncia y las obligacionales permanecen en ultraactividad.",
      "No existe distinción en el art. 85 ET."
    ],
    "correcta": 0,
    "justificacion": "Las cláusulas normativas integran el contenido regulador aplicable a todos los incluidos en el ámbito del convenio (salarios, jornada). Las obligacionales solo vinculan a las partes firmantes (p. ej. deber de paz relativo/absoluto), decayendo además tras la denuncia conforme al art. 86.3 ET."
  },
  {
    "id": 150,
    "tema": 13,
    "pregunta": "Durante la negociación de un convenio colectivo (arts. 89-90 ET), ¿en qué plazo debe constituirse la comisión negociadora tras la comunicación escrita y qué mayoría se exige para adoptar acuerdos válidos?",
    "opciones": [
      "Plazo de 15 días; mayoría simple de un solo banco.",
      "Plazo de 3 meses; unanimidad de todos los asistentes.",
      "Plazo de 10 días; aprobación por la autoridad laboral previa.",
      "Plazo máximo de 1 mes desde la recepción de la comunicación; los acuerdos requieren el voto favorable de la mayoría de cada una de las dos representaciones (banco social y banco económico) y forma escrita bajo sanción de nulidad."
    ],
    "correcta": 3,
    "justificacion": "Según el art. 89.2 y 89.3 ET, en el plazo máximo de 1 mes desde la comunicación debe constituirse la comisión negociadora, rigiendo el deber de negociar de buena fe (no la obligación de acordar). El acuerdo exige mayoría de cada una de las dos representaciones (art. 89.3 ET) y forma escrita bajo pena de nulidad (art. 90.1 ET)."
  },
  {
    "id": 151,
    "tema": 13,
    "pregunta": "Si la autoridad laboral, al recibir un convenio colectivo para su registro y depósito, advierte que alguna cláusula conculca la legalidad vigente o lesiona gravemente el interés de terceros (art. 90.5 ET):",
    "opciones": [
      "Lo archiva definitivamente sin comunicarlo a las partes.",
      "Puede anular y modificar directamente el convenio mediante resolución administrativa.",
      "Lo publica igualmente sin hacer nada.",
      "No puede anularlo por sí misma: debe dirigirse de oficio ante la jurisdicción social para que el juez resuelva."
    ],
    "correcta": 3,
    "justificacion": "La autoridad laboral no ejerce control anulatorio directo: si aprecia ilegalidad o lesividad grave para terceros (art. 90.5 ET), promueve impugnación de oficio ante la jurisdicción social mediante el proceso de impugnación de convenios."
  },
  {
    "id": 152,
    "tema": 13,
    "pregunta": "¿Qué diferencia jurídica existe entre la PRÓRROGA (art. 86.2 ET) y la ULTRAACTIVIDAD (art. 86.3-4 ET) de un convenio colectivo?",
    "opciones": [
      "Son exactamente el mismo fenómeno.",
      "La prórroga suspende los salarios y la ultraactividad solo mantiene las cláusulas obligacionales.",
      "La prórroga de año en año opera cuando NO ha habido denuncia del convenio en plazo; la ultraactividad es el mantenimiento en vigor del contenido normativo (decaídas las cláusulas de paz) cuando SÍ ha habido denuncia pero aún no se ha pactado nuevo convenio (con mediación obligatoria al año).",
      "La ultraactividad solo dura 15 días y la prórroga 5 años."
    ],
    "correcta": 2,
    "justificacion": "Conceptos clave del art. 86 ET: si nadie denuncia el convenio, se prorroga automáticamente de año en año (art. 86.2 ET). Si hay denuncia expresa, pierden vigencia las cláusulas obligacionales de paz, pero el contenido normativo subsiste en ultraactividad mientras se negocia (art. 86.3 ET), debiendo someterse a mediación al año de la denuncia sin nuevo convenio (art. 86.4 ET)."
  },
  {
    "id": 153,
    "tema": 13,
    "pregunta": "¿En qué se distinguen la ADHESIÓN (art. 92.1 ET) y la EXTENSIÓN (art. 92.2 ET) de un convenio colectivo?",
    "opciones": [
      "Ambas permiten elegir solo algunos artículos sueltos del convenio de referencia.",
      "La extensión la acuerda el empresario unilateralmente.",
      "La adhesión es el acuerdo voluntario de las partes legitimadas de una unidad sin convenio para someterse íntegramente a otro vigente (requiere registro, depósito y publicación); la extensión es un acto administrativo de la autoridad laboral a instancia de parte legitimada cuando no es posible negociar por ausencia de partes legitimadas.",
      "La adhesión no requiere registro ante la autoridad laboral y la extensión es automática sin solicitud."
    ],
    "correcta": 2,
    "justificacion": "La adhesión (art. 92.1 ET) es negocial, exige someterse a la totalidad de otro convenio vigente y debe registrarse y publicarse como un convenio más. La extensión (art. 92.2 ET) es una decisión administrativa (nunca de oficio, requiere instancia de sujeto con legitimación inicial) ante imposibilidad de negociar por falta de sujetos legitimados."
  },
  {
    "id": 154,
    "tema": 13,
    "pregunta": "Tras la reforma de 2021 del art. 84.2 ET, ¿en qué materias sigue teniendo prioridad aplicativa el convenio de empresa respecto del convenio sectorial?",
    "opciones": [
      "En absolutamente todas las materias sin excepción.",
      "En la cuantía del salario base y de todos los complementos salariales.",
      "En la compensación de las horas extraordinarias y la retribución específica del trabajo a turnos, además del horario y distribución del tiempo de trabajo, clasificación profesional (adaptación), modalidades de contratación (adaptación) y medidas de conciliación (pero ya NO en la cuantía del salario base ni complementos).",
      "El convenio de empresa nunca tiene prioridad en ninguna materia."
    ],
    "correcta": 2,
    "justificacion": "El RDL 32/2021 eliminó la prioridad del convenio de empresa en la cuantía del salario base y complementos salariales, manteniendo en el art. 84.2 ET su prioridad aplicativa en: abono o compensación de horas extraordinarias y retribución específica del trabajo a turnos, horario y distribución del tiempo de trabajo, régimen de trabajo a turnos, planificación anual de vacaciones, adaptación de clasificación profesional y modalidades de contratación, y medidas de conciliación."
  },
  {
    "id": 155,
    "tema": 13,
    "pregunta": "En la inaplicación o 'descuelgue' de condiciones de un convenio colectivo (art. 82.3 ET) por causas ETOP, ¿qué ocurre si en la empresa NO existen representantes legales de los trabajadores?",
    "opciones": [
      "Sí puede llevarse a cabo: los trabajadores pueden atribuir su representación a una comisión representativa 'ad hoc' (de 3 trabajadores o sindical), y si no hay acuerdo tras consultas se acude a comisión paritaria, medios extrajudiciales o CCNCC.",
      "El empresario puede decidir el descuelgue unilateralmente sin consultar a nadie.",
      "Debe aprobarlo la mayoría absoluta del Congreso.",
      "Es imposible realizar el descuelgue en ningún caso."
    ],
    "correcta": 0,
    "justificacion": "La ausencia de representantes legales en la empresa no impide tramitar el descuelgue del art. 82.3 ET: la ley remite a la comisión representativa ad hoc del art. 41.4 ET. Si hay acuerdo, surte efectos sin registrarse como convenio; si no hay acuerdo, existen vías sucesivas (comisión paritaria, mediación/arbitraje, CCNCC)."
  },
  {
    "id": 156,
    "tema": 13,
    "pregunta": "Antes de plantear un conflicto colectivo de interpretación o aplicación de un convenio colectivo ante medios extrajudiciales o ante los tribunales, ¿qué trámite previo preceptivo establece el art. 91.3 ET y qué eficacia tiene su decisión?",
    "opciones": [
      "Celebrar asamblea de trabajadores.",
      "Acudir con carácter previo y preceptivo a la Comisión Paritaria del convenio; su pronunciamiento tiene el mismo valor jurídico vinculante que el propio convenio colectivo (art. 91.4 ET).",
      "Pedir autorización a la Inspección de Trabajo; solo es orientativa.",
      "Solicitar dictamen al Consejo de Estado; no es vinculante."
    ],
    "correcta": 1,
    "justificacion": "Conforme al art. 91.3 y 91.4 ET, la intervención previa de la comisión paritaria es preceptiva en conflictos colectivos de interpretación y aplicación del convenio, y sus resoluciones tienen la misma eficacia jurídica y tramitación que los convenios colectivos."
  },
  {
    "id": 157,
    "tema": 14,
    "pregunta": "¿Qué distingue un conflicto 'colectivo' de un conflicto 'plural' en el Derecho del Trabajo?",
    "opciones": [
      "El conflicto plural afecta a más de 100 trabajadores y el colectivo a menos de 100.",
      "El conflicto plural es la mera suma de intereses individuales similares de varios trabajadores, mientras que el conflicto colectivo afecta a un grupo genérico e indivisible definido por una circunstancia objetiva (y solo pueden plantearlo sujetos colectivos).",
      "No hay diferencia procesal ni conceptual entre ambos.",
      "El conflicto colectivo solo puede ser sobre salarios y el plural sobre despidos."
    ],
    "correcta": 1,
    "justificacion": "El conflicto colectivo se caracteriza por afectar a un interés general, abstracto e indivisible de un grupo genérico de trabajadores (por categoría, centro, sector...), requiriendo legitimación colectiva; el conflicto plural es la yuxtaposición de intereses individuales diferenciables."
  },
  {
    "id": 158,
    "tema": 14,
    "pregunta": "Entre los medios extrajudiciales de solución de conflictos laborales, ¿qué diferencia existe entre conciliación, mediación y arbitraje?",
    "opciones": [
      "La conciliación la realiza siempre el Tribunal Supremo.",
      "En la conciliación el tercero solo reúne a las partes sin proponer soluciones; en la mediación el tercero propone soluciones no vinculantes; en el arbitraje el tercero imparcial impone una solución vinculante (laudo arbitral).",
      "En los tres casos el tercero dicta una resolución obligatoria.",
      "La mediación siempre es obligatoria y el arbitraje nunca es vinculante."
    ],
    "correcta": 1,
    "justificacion": "Conciliación: tercero facilita el diálogo sin formular propuestas; mediación: tercero propone fórmulas de acuerdo no vinculantes; arbitraje: tercero imparcial resuelve el conflicto imponiendo un laudo obligatorio (voluntario salvo arbitraje obligatorio excepcional en huelga)."
  },
  {
    "id": 159,
    "tema": 14,
    "pregunta": "¿Cuál es la norma preconstitucional básica que regula la huelga y el cierre patronal en España, y qué sentencia del Tribunal Constitucional la depuró y reinterpretó conforme a la Constitución?",
    "opciones": [
      "La LOLS y la STJUE de Diego Porras.",
      "El Estatuto de los Trabajadores de 2015 y la STC 140/2024.",
      "El Real Decreto-Ley 17/1977, de 4 de marzo, sobre Relaciones de Trabajo (RDLRT), depurado por la STC 11/1981.",
      "La Ley Orgánica de Huelga de 1985 y la STC 236/2007."
    ],
    "correcta": 2,
    "justificacion": "Pendiente de aprobarse la Ley Orgánica de Huelga prevista en el art. 28.2 CE, sigue vigente el RDL 17/1977 (RDLRT), cuya constitucionalidad fue enjuiciada y reinterpretada por la fundamental STC 11/1981."
  },
  {
    "id": 160,
    "tema": 14,
    "pregunta": "¿Por qué se afirma que la huelga es un derecho 'de titularidad individual pero de ejercicio colectivo'?",
    "opciones": [
      "Porque aunque requiere una convocatoria y acción colectiva (acordada por representantes, sindicatos o asamblea), cada trabajador decide individualmente si secunda o no el llamamiento.",
      "Porque solo los sindicatos tienen titularidad individual.",
      "Porque un solo trabajador puede convocar una huelga individual sin acuerdo previo.",
      "Porque el empresario elige colectivamente quién hace huelga."
    ],
    "correcta": 0,
    "justificacion": "La titularidad individual significa que cada trabajador por cuenta ajena (y funcionario) decide libremente adherirse o no a la huelga; pero su ejercicio es necesariamente colectivo (requiere convocatoria por sindicatos, representantes unitarios o asamblea mayoritaria de trabajadores)."
  },
  {
    "id": 161,
    "tema": 14,
    "pregunta": "¿Quiénes están legitimados para convocar una huelga legal en España y con qué plazo mínimo de preaviso escrito deben comunicarla al empresario y a la autoridad laboral?",
    "opciones": [
      "Representantes unitarios, organizaciones sindicales con implantación/interés en el ámbito (con independencia de su representatividad) o directamente la asamblea de trabajadores por mayoría; preaviso de 5 días naturales (10 días si afecta a empresas encargadas de servicios públicos).",
      "Exclusivamente los sindicatos más representativos; preaviso de 15 días en todo caso.",
      "Únicamente la autoridad laboral; preaviso de 48 horas.",
      "Solo el Comité de Huelga; preaviso de 30 días."
    ],
    "correcta": 0,
    "justificacion": "Conforme al art. 3.2 RDLRT, STC 11/1981 y art. 2.2.b) LOLS, convocan: representantes unitarios, sindicatos con implantación o asamblea de trabajadores por mayoría. El preaviso escrito al empresario y autoridad laboral es de 5 días naturales en general y de 10 días naturales cuando afecte a servicios públicos (art. 4 RDLRT)."
  },
  {
    "id": 162,
    "tema": 14,
    "pregunta": "Según el art. 11 del RDLRT y la doctrina de la STC 11/1981, ¿cuáles son las tres modalidades de huelga ILEGALES por su finalidad?",
    "opciones": [
      "Toda huelga en servicios esenciales de la comunidad.",
      "La huelga convocada por asamblea de trabajadores.",
      "La huelga política (ajena al interés profesional, salvo huelgas generales socioeconómicas frente a políticas del Gobierno), la de solidaridad (ajena por completo al interés propio) y la novatoria (que pretende alterar un convenio colectivo vigente).",
      "La huelga intermitente, la de piquetes informativos y la de sector."
    ],
    "correcta": 2,
    "justificacion": "El art. 11 RDLRT declara ilegales por su finalidad: (a) huelgas políticas puras (no las generales contra medidas socioeconómicas que afecten al interés profesional/de clase), (b) de solidaridad salvo que afecte al interés profesional de quienes la promueven (STC 11/1981 suprimió 'directamente'), y (c) novatorias para alterar un convenio vigente (sí cabe huelga por interpretación o incumplimiento del convenio)."
  },
  {
    "id": 163,
    "tema": 14,
    "pregunta": "¿Qué es el 'esquirolaje' (externo e interno) durante una huelga legal y qué establece la ley y el Tribunal Constitucional?",
    "opciones": [
      "Es la actuación pacífica de los piquetes informativos.",
      "Solo está prohibido el esquirolaje externo, permitiéndose libremente el interno.",
      "Es la contratación de nuevos trabajadores o la sustitución de huelguistas por personal no adherido de superior cualificación; está prohibido (art. 6.5 RDLRT y doctrina TC), salvo incumplimiento de servicios mínimos o huelga ilegal.",
      "Es el derecho del empresario a contratar por ETT para mantener el 100 % de producción durante cualquier huelga legal."
    ],
    "correcta": 2,
    "justificacion": "El art. 6.5 RDLRT prohíbe sustituir a los huelguistas por trabajadores que no estuviesen vinculados a la empresa al comunicarse la huelga (esquirolaje externo, incluida ETT). El TC prohíbe también el esquirolaje interno (sustituirlos abusando del 'ius variandi' con empleados de otra categoría o centro) y el tecnológico, salvo que sea huelga ilegal o para cubrir servicios mínimos/mantenimiento incumplidos."
  },
  {
    "id": 164,
    "tema": 14,
    "pregunta": "Según el art. 7.2 RDLRT, ¿qué huelgas y medidas de conflicto se PRESUMEN ABUSIVAS (salvo prueba en contrario) y qué ocurre con las huelgas intermitentes?",
    "opciones": [
      "Se presumen abusivas las intermitentes, pero nunca las rotatorias.",
      "Las huelgas de celo son siempre lícitas y no se presumen abusivas.",
      "Se presumen abusivas las rotatorias, las neurálgicas o estratégicas (en sectores clave) y la huelga de celo o reglamento (actos distintos de la huelga que alteren la producción); las intermitentes NO se presumen abusivas (debe probarse la desproporción del daño).",
      "Todas las huelgas convocadas por menos de 100 trabajadores se presumen abusivas."
    ],
    "correcta": 2,
    "justificacion": "El art. 7.2 RDLRT presume ilícitas/abusivas las huelgas rotatorias, las efectuadas en sectores estratégicos con ánimo de interrumpir el proceso productivo, y las de celo/reglamento o alteraciones colectivas distintas de la huelga. Según la STC 11/1981, las huelgas intermitentes no se presumen abusivas: quien alegue abuso debe probar la desproporción de sacrificios."
  },
  {
    "id": 165,
    "tema": 14,
    "pregunta": "En los servicios esenciales de la comunidad (art. 28.2 CE y art. 10.2 RDLRT), ¿quién fija los servicios mínimos y qué diferencia hay respecto a los 'servicios de seguridad y mantenimiento' (art. 6.7 RDLRT)?",
    "opciones": [
      "Los servicios esenciales solo existen en empresas públicas, nunca en empresas privadas.",
      "Los servicios mínimos los fija unilateralmente el empresario y los de mantenimiento el Gobierno.",
      "Son exactamente lo mismo y siempre los fija el Comité de Huelga.",
      "Los servicios mínimos para garantizar servicios esenciales a la comunidad los fija la autoridad gubernativa/laboral competente; los servicios de seguridad y mantenimiento de las instalaciones se designan por mutuo acuerdo entre empresario y Comité de Huelga (o por el empresario según criterios STC 11/1981 si no hay acuerdo)."
    ],
    "correcta": 3,
    "justificacion": "No hay que confundirlos: (1) los servicios mínimos garantizan los servicios esenciales de la comunidad (sanidad, transporte, justicia..., prestados por entidades públicas o privadas) y los fija la autoridad gubernativa de forma motivada y proporcionada; (2) los servicios de seguridad y mantenimiento protegen personas/bienes y reanudación tras la huelga (art. 6.7 RDLRT)."
  },
  {
    "id": 166,
    "tema": 14,
    "pregunta": "¿Qué efectos produce la participación en una HUELGA LEGAL sobre el contrato de trabajo, el salario y la Seguridad Social?",
    "opciones": [
      "Extingue el contrato, mantiene el 50 % del salario y obliga a cotizar.",
      "Suspende el contrato de trabajo (no cabe sanción ni despido), conlleva la pérdida proporcional del salario de los días/horas de huelga, y sitúa al trabajador en 'alta especial' en Seguridad Social (subsiste el alta sin obligación de cotizar).",
      "Da de baja definitiva al trabajador en la Seguridad Social.",
      "Mantiene íntegro el salario pero suspende la antigüedad."
    ],
    "correcta": 1,
    "justificacion": "En la huelga legal (art. 6 RDLRT y art. 45.1.l ET): el contrato queda en suspenso, se pierde la retribución correspondiente al tiempo no trabajado (incluyendo parte proporcional de pagas extra y descanso semanal, pero NO afecta a la duración de las vacaciones), y en Seguridad Social se pasa a situación de 'alta especial' sin obligación de cotizar."
  },
  {
    "id": 167,
    "tema": 14,
    "pregunta": "¿Cuándo es lícito el cierre patronal ('lock-out') en España (art. 12 RDLRT y STC 11/1981) y en qué plazo debe comunicarse a la autoridad laboral?",
    "opciones": [
      "Es lícito tanto el cierre ofensivo como el defensivo, sin necesidad de comunicación.",
      "Solo cabe si lo autoriza previamente el Comité de Huelga con 5 días de antelación.",
      "Solo es lícito el cierre DEFENSIVO ante una huelga ya iniciada cuando concurra peligro notorio de violencia para personas o cosas, ocupación ilegal del centro (o peligro cierto) o inasistencia/irregularidades que impidan gravemente el proceso normal de producción; debe comunicarse a la autoridad laboral en las 12 horas siguientes.",
      "En el cierre patronal legal el empresario debe seguir pagando el 100 % del salario a los trabajadores."
    ],
    "correcta": 2,
    "justificacion": "La STC 11/1981 prohíbe el cierre ofensivo y restringe el cierre patronal al estrictamente defensivo ('poder de policía' del art. 12 RDLRT): notorio peligro de violencia, ocupación ilegal o peligro cierto de ella, o volumen de inasistencia que impida gravemente la producción. Debe comunicarse en 12 horas a la autoridad laboral (art. 13 RDLRT) y suspende contratos y salarios durante el tiempo indispensable."
  },
  {
    "id": 168,
    "tema": 15,
    "pregunta": "Conforme al art. 41 y al art. 149.1.17.ª de la Constitución Española, ¿cómo se distribuyen las competencias en materia de Seguridad Social entre el Estado y las Comunidades Autónomas?",
    "opciones": [
      "Cada Comunidad Autónoma fija libremente las cuantías de las pensiones contributivas y la recaudación.",
      "El Estado tiene competencia exclusiva sobre la legislación básica y el régimen económico de la Seguridad Social (unidad de caja y recaudación), sin perjuicio de la ejecución de sus servicios por las Comunidades Autónomas.",
      "Las Comunidades Autónomas regulan la legislación básica y el Estado solo la asistencia social.",
      "Es competencia exclusiva de los Ayuntamientos."
    ],
    "correcta": 1,
    "justificacion": "El art. 149.1.17.ª CE reserva en exclusiva al Estado la legislación básica y el régimen económico (incluyendo gestión/control de cotizaciones, recaudación, presupuestos, unidad de caja) para garantizar la solidaridad financiera, correspondiendo a las CC.AA. la ejecución de determinados servicios y la asistencia social (art. 148.1.20.ª CE)."
  },
  {
    "id": 169,
    "tema": 15,
    "pregunta": "Según la jurisprudencia constitucional sobre los tres niveles de protección del art. 41 CE (contributivo, asistencial/no contributivo y complementario), ¿qué naturaleza tiene el nivel complementario (planes de pensiones o seguros privados)?",
    "opciones": [
      "No es estrictamente Seguridad Social pública sino protección social libre de carácter privado ('La asistencia y prestaciones complementarias serán libres').",
      "Es el único nivel obligatorio en España.",
      "Lo gestiona exclusivamente el IMSERSO.",
      "Es obligatorio y se financia mediante cotizaciones a la TGSS."
    ],
    "correcta": 0,
    "justificacion": "El art. 41 CE configura un nivel contributivo (profesional, financiado por cotizaciones), un nivel no contributivo o asistencial (vía fiscal/impuestos) y declara que la asistencia y prestaciones complementarias serán libres (planes y fondos de pensiones o seguros privados, fuera del sistema público obligatorio)."
  },
  {
    "id": 170,
    "tema": 15,
    "pregunta": "¿Cuál de las siguientes prestaciones pertenece al nivel NO CONTRIBUTIVO (asistencial) de la Seguridad Social?",
    "opciones": [
      "El Ingreso Mínimo Vital (IMV), el subsidio especial por nacimiento sin carencia y las pensiones no contributivas de invalidez y jubilación.",
      "La incapacidad permanente parcial derivada de accidente de trabajo.",
      "La prestación contributiva por desempleo de 120 a 720 días.",
      "La pensión de viudedad ordinaria por cotización del cónyuge."
    ],
    "correcta": 0,
    "justificacion": "Las prestaciones no contributivas se financian fiscalmente y no exigen actividad profesional ni cotización previa, sino requisitos de residencia y carencia de rentas (IMV, pensiones no contributivas de jubilación e invalidez, asignaciones por hijo a cargo, subsidio no contributivo por nacimiento)."
  },
  {
    "id": 171,
    "tema": 15,
    "pregunta": "En la organización administrativa de la Seguridad Social, ¿qué Entidad Gestora administra las prestaciones económicas contributivas generales (jubilación, IT, IP, viudedad, nacimiento) y cuál gestiona las pensiones no contributivas?",
    "opciones": [
      "Las Mutuas gestionan todas las pensiones de jubilación.",
      "El INSS gestiona las prestaciones económicas contributivas del sistema (salvo desempleo, que gestiona el SEPE, y trabajadores del mar, el ISM), mientras que el IMSERSO (u órganos autonómicos competentes) gestiona las pensiones no contributivas de invalidez y jubilación.",
      "Ambas las gestiona la TGSS.",
      "El SEPE gestiona la incapacidad permanente y la jubilación."
    ],
    "correcta": 1,
    "justificacion": "Entidades gestoras: INSS (prestaciones económicas contributivas), IMSERSO / órganos de CC.AA. (invalidez y jubilación no contributivas y servicios complementarios), INGESA / Servicios de Salud de CC.AA. (asistencia sanitaria), SEPE (desempleo) e ISM (Trabajadores del Mar)."
  },
  {
    "id": 172,
    "tema": 15,
    "pregunta": "¿Qué función desempeñan las Mutuas Colaboradoras con la Seguridad Social (art. 80 LGSS) y qué naturaleza jurídica tienen?",
    "opciones": [
      "Son sindicatos empresariales encargados de negociar convenios.",
      "Son asociaciones privadas de empresarios sin ánimo de lucro, autorizadas por el Ministerio y con responsabilidad mancomunada, que colaboran gestionando contingencias profesionales (AT/EP), prestación económica de IT por contingencias comunes, riesgo en embarazo/lactancia y cuidado de menores con cáncer/enfermedad grave.",
      "Son sociedades anónimas con ánimo de lucro que gestionan la pensión de jubilación.",
      "Son organismos públicos encargados de recaudar las cuotas de la Seguridad Social."
    ],
    "correcta": 1,
    "justificacion": "Conforme al art. 80 LGSS, las Mutuas son asociaciones privadas de empresarios sin ánimo de lucro y responsabilidad mancomunada que colaboran en la gestión de AT/EP, IT económica por contingencias comunes, riesgo durante embarazo/lactancia natural y cuidado de menores con cáncer o enfermedad grave (y cese de actividad de autónomos)."
  },
  {
    "id": 173,
    "tema": 15,
    "pregunta": "¿En qué consiste la colaboración OBLIGATORIA de las empresas en la gestión de la Seguridad Social (art. 102 LGSS)?",
    "opciones": [
      "En el pago delegado de prestaciones económicas de incapacidad temporal (IT) y prestaciones por desempleo parcial por reducción de jornada/días autorizada (descontándolas después de sus cotizaciones).",
      "En prestar asistencia quirúrgica propia en todos los centros de trabajo.",
      "En pagar de su propio bolsillo todas las pensiones de jubilación de sus extrabajadores.",
      "En asumir voluntariamente la gestión de las pensiones de viudedad."
    ],
    "correcta": 0,
    "justificacion": "El art. 102 LGSS distingue colaboración obligatoria de las empresas (pago delegado de la prestación económica de IT y desempleo parcial autorizado) y colaboración voluntaria (autoaseguramiento de IT y asistencia sanitaria por AT/EP si reúnen requisitos)."
  },
  {
    "id": 174,
    "tema": 15,
    "pregunta": "¿Qué Servicio Común de la Seguridad Social tiene encomendada la inscripción de empresas, afiliación, altas, bajas, gestión recaudatoria y administración del patrimonio único de la Seguridad Social?",
    "opciones": [
      "El INSS (Instituto Nacional de la Seguridad Social).",
      "El FOGASA.",
      "La Tesorería General de la Seguridad Social (TGSS).",
      "El SEPE."
    ],
    "correcta": 2,
    "justificacion": "La Tesorería General de la Seguridad Social (TGSS) es el Servicio Común encargado de los actos de encuadramiento (inscripción, afiliación, altas y bajas), recaudación de cuotas y gestión financiera/patrimonial bajo el principio de caja única."
  },
  {
    "id": 175,
    "tema": 15,
    "pregunta": "¿Qué hito normativo de los recogidos en el Tema 15 introdujo la nueva fórmula de cotización por rendimientos netos para trabajadores autónomos y mejoró el cese de actividad?",
    "opciones": [
      "La Ley 27/2011.",
      "La Ley 23/2013.",
      "El RDL 13/2022.",
      "El RDL 6/2019."
    ],
    "correcta": 2,
    "justificacion": "Según el cuadro de hitos normativos del Tema 15: RDL 13/2022 estableció el nuevo sistema de cotización para autónomos (RETA) según ingresos reales y mejoró el cese de actividad; RDL 6/2019 equiparó permisos por nacimiento (16 semanas); RDL 20/2020 creó el IMV; RDL 2/2023 reguló el nuevo marco de sostenibilidad y brecha."
  },
  {
    "id": 176,
    "tema": 15,
    "pregunta": "En la estructura por regímenes de la Seguridad Social (arts. 9 y 10 LGSS), ¿en qué régimen están encuadrados los TRADE y los empleados de hogar?",
    "opciones": [
      "Ambos en el RETA.",
      "Ambos en el Régimen General.",
      "Los TRADE se incluyen en el Régimen Especial de Trabajadores Autónomos (RETA), mientras que los empleados de hogar están integrados como Sistema Especial dentro del Régimen General desde 2012.",
      "Los empleados de hogar pertenecen al RETA y los TRADE al Régimen General."
    ],
    "correcta": 2,
    "justificacion": "Los TRADE son trabajadores autónomos incluidos en el RETA (art. 10.2.a LGSS y LETA). Los empleados del hogar familiar se integraron desde el 1 de enero de 2012 (DA 39.ª Ley 27/2011) como Sistema Especial dentro del Régimen General (y desde el RDL 16/2022 cotizan también por desempleo)."
  },
  {
    "id": 177,
    "tema": 15,
    "pregunta": "Respecto a los funcionarios públicos en la estructura de regímenes de la Seguridad Social (art. 10.2 LGSS):",
    "opciones": [
      "Todos los funcionarios sin excepción pertenecen al Régimen General.",
      "Los funcionarios carecen de Seguridad Social.",
      "Los funcionarios locales pertenecen al RETA.",
      "Los funcionarios públicos civiles, militares y de Justicia cuentan con Regímenes Especiales propios (Clases Pasivas/MUFACE, ISFAS, MUGEJU), salvo excepciones como los funcionarios de la Administración Local, integrados en el Régimen General."
    ],
    "correcta": 3,
    "justificacion": "Aunque el art. 10.2 LGSS contempla Regímenes Especiales para funcionarios públicos, civiles y militares, existen importantes excepciones (como los funcionarios de la Administración Local y los nuevos funcionarios de carrera ingresados desde 2011 en Clases Pasivas a efectos de pensiones, integrados en el Régimen General)."
  },
  {
    "id": 178,
    "tema": 15,
    "pregunta": "¿Qué es un 'convenio especial' con la Seguridad Social (Tema 15, epígrafe 3.4)?",
    "opciones": [
      "Un contrato de puesta a disposición con una ETT.",
      "Un pacto de exclusividad del art. 21 ET.",
      "Un convenio colectivo sectorial de ámbito estatal.",
      "Un acuerdo suscrito voluntariamente (o impuesto en ciertos ERE) por el interesado con la TGSS para generar, mantener o ampliar el derecho a determinadas prestaciones abonando íntegramente a su exclusivo cargo las cuotas correspondientes."
    ],
    "correcta": 3,
    "justificacion": "El convenio especial con la TGSS permite a quien causa baja o ve reducida su cotización seguir cotizando a su exclusivo cargo para conservar, mantener o ampliar la cobertura de prestaciones (especialmente jubilación, IP y muerte y supervivencia)."
  },
  {
    "id": 179,
    "tema": 16,
    "pregunta": "¿Cuándo se presume que un socio trabajador o administrador de una sociedad mercantil capitalista posee el 'control efectivo' de la sociedad (art. 305.2.b LGSS / art. 136 LGSS), quedando excluido del Régimen General?",
    "opciones": [
      "Cuando su participación es ≥ 1/3 del capital social, o ≥ 1/4 si tiene funciones de dirección y gerencia, o si al menos la mitad (≥ 50 %) del capital está distribuido entre socios familiares hasta 2.º grado con quienes conviva.",
      "Todo socio con 1 sola acción va al RETA automáticamente.",
      "Únicamente si posee el 100 % de las acciones.",
      "Cuando posee al menos el 10 % del capital social."
    ],
    "correcta": 0,
    "justificacion": "Según el art. 305.2.b) LGSS, se presume el control efectivo (inclusión en RETA) si: (1) ≥ 50 % del capital está en manos de familiares hasta 2.º grado con convivencia; (2) participación propia ≥ 1/3 del capital; o (3) participación ≥ 1/4 con funciones de dirección y gerencia. Sin control efectivo y sin dirección/gerencia van al Régimen General ordinario; sin control pero con dirección/gerencia, como asimilados al Régimen General (sin desempleo ni FOGASA)."
  },
  {
    "id": 180,
    "tema": 16,
    "pregunta": "¿Qué diferencia existe entre la AFILIACIÓN y el ALTA en la Seguridad Social ante la TGSS?",
    "opciones": [
      "Ambas son voluntarias para el empresario.",
      "La afiliación se repite en cada nuevo contrato de trabajo y el alta es vitalicia.",
      "La afiliación es obligatoria, única para toda la vida laboral y general para todo el sistema (asigna el NAF); el alta es obligatoria cada vez que se inicia una actividad en un régimen concreto y no es vitalicia (se extingue mediante la baja al cesar la actividad).",
      "Solo los autónomos se afilian y solo los asalariados se dan de alta."
    ],
    "correcta": 2,
    "justificacion": "La afiliación (una sola vez al iniciar la primera actividad productiva) es única, vitalicia y general para todos los regímenes del sistema. El alta es específica de cada régimen y relación laboral (se produce al iniciar cada actividad y cesa con la baja)."
  },
  {
    "id": 181,
    "tema": 16,
    "pregunta": "¿En qué supuestos opera el 'alta presunta o de pleno derecho' (art. 166.4 LGSS) cuando el empresario incumplió su obligación de dar de alta real al trabajador?",
    "opciones": [
      "Para prestaciones derivadas de accidentes de trabajo y enfermedades profesionales, desempleo, y asistencia sanitaria por enfermedad común, maternidad y accidente no laboral.",
      "Únicamente para el Ingreso Mínimo Vital.",
      "Nunca existe alta presunta si no hay alta real previa.",
      "Para todas las prestaciones del sistema, incluida la pensión de jubilación y la IT por enfermedad común."
    ],
    "correcta": 0,
    "justificacion": "El alta de pleno derecho (art. 166.4 LGSS) protege al trabajador aunque el empresario haya incumplido afiliación/alta, pero solo respecto de contingencias profesionales (AT/EP), desempleo y asistencia sanitaria por enfermedad común, maternidad y accidente no laboral (no cubre prestaciones económicas de enfermedad común ni jubilación)."
  },
  {
    "id": 182,
    "tema": 16,
    "pregunta": "¿Cuál de los siguientes supuestos constituye una 'situación asimilada al alta' (art. 166 LGSS)?",
    "opciones": [
      "La excedencia voluntaria ordinaria del art. 46.2 ET sin convenio especial.",
      "El trabajo no declarado en economía sumergida.",
      "La situación legal de desempleo total y subsidiado (y paro involuntario manteniendo inscripción como demandante), el período de vacaciones anuales no disfrutadas retribuidas al extinguirse el contrato, la excedencia forzosa/cuidado de hijos y la suscripción de convenio especial.",
      "La baja voluntaria definitiva sin inscripción como demandante de empleo."
    ],
    "correcta": 2,
    "justificacion": "Son situaciones asimiladas al alta: desempleo total/subsidiado y paro involuntario con inscripción ininterrumpida, vacaciones anuales devengadas y no disfrutadas al extinguirse el contrato, excedencia forzosa y por cuidado de hijos, convenio especial, baja médica en trámite de IP o suspensión por violencia de género (no la excedencia voluntaria común)."
  },
  {
    "id": 183,
    "tema": 16,
    "pregunta": "En el Régimen General de la Seguridad Social, ¿qué porcentaje de cotización por contingencias comunes corresponde al empresario y cuál al trabajador, y quién soporta íntegramente las contingencias profesionales (AT/EP) y el FOGASA?",
    "opciones": [
      "El trabajador paga el 100 % de las contingencias profesionales.",
      "Comunes: 23,6 % empresario y 4,7 % trabajador (sobre base con topes mínimo y máximo); las contingencias profesionales (según tarifa de primas) y el FOGASA (0,2 %) son a cargo EXCLUSIVO del empresario.",
      "Comunes: 15 % empresario / 15 % trabajador; AT/EP: a partes iguales.",
      "Comunes: 4,7 % empresario y 23,6 % trabajador."
    ],
    "correcta": 1,
    "justificacion": "En contingencias comunes el tipo general es 28,3 % (23,6 % empresa + 4,7 % trabajador). En contingencias profesionales (base incluyendo horas extra) la cotización corre íntegramente a cargo del empresario según tarifa de primas de siniestralidad, al igual que el 0,2 % del FOGASA (en desempleo y FP cotizan ambos)."
  },
  {
    "id": 184,
    "tema": 16,
    "pregunta": "Sobre la 'cotización adicional de solidaridad' (art. 19 bis LGSS, en vigor desde 1-1-2025) y el 'Mecanismo de Equidad Intergeneracional' (MEI, art. 127 bis LGSS):",
    "opciones": [
      "El MEI admite todo tipo de bonificaciones y reducciones empresariales.",
      "Solo se aplican a los trabajadores autónomos del RETA.",
      "Ambos sustituyen al SMI.",
      "La cotización de solidaridad grava los salarios que superen la base máxima de cotización del Régimen General, y el MEI refuerza el Fondo de Reserva (hasta 2050) sin admitir bonificación, reducción ni exención alguna."
    ],
    "correcta": 3,
    "justificacion": "La cotización adicional de solidaridad (RDL 2/2023, en vigor 1-1-2025) aplica a la retribución que exceda de la base máxima de cotización. El MEI (art. 127 bis LGSS, 2023-2050) nutre el Fondo de Reserva con tipos progresivos y no es susceptible de bonificación, reducción, exención ni deducción."
  },
  {
    "id": 185,
    "tema": 16,
    "pregunta": "¿Cuál es el plazo de prescripción de la obligación de pago de cuotas a la Seguridad Social y el plazo para solicitar la devolución de ingresos indebidos?",
    "opciones": [
      "4 años en ambos casos (prescripción recaudatoria a los 4 años desde la fecha en que debió ingresarse, y devolución de ingresos indebidos con retroacción de 4 años salvo ingreso malicioso).",
      "5 años para cuotas y 6 meses para devolución.",
      "Las deudas de Seguridad Social no prescriben nunca.",
      "1 año en ambos casos."
    ],
    "correcta": 0,
    "justificacion": "Tanto la obligación de pago de las cuotas a la Seguridad Social como el derecho a la devolución de ingresos indebidos (art. 24 RGRSS, salvo fraude o malicia) tienen un plazo de prescripción/retroacción de 4 años."
  },
  {
    "id": 186,
    "tema": 16,
    "pregunta": "En la vía ejecutiva recaudatoria de la TGSS ante impago de cuotas, ¿qué documento constituye título ejecutivo con la misma fuerza que una sentencia judicial y qué recargo mínimo automático conlleva?",
    "opciones": [
      "El finiquito; recargo del 10 %.",
      "La papeleta de conciliación; recargo del 5 %.",
      "La providencia de apremio (título ejecutivo); la apertura de la vía ejecutiva determina recargos automáticos del 20 % o 35 %, además de intereses de demora (interés legal + 25 %) si no se abona en 15 días.",
      "La copia básica del contrato."
    ],
    "correcta": 2,
    "justificacion": "Si tras la reclamación de deuda o acta de liquidación no se ingresa, la TGSS dicta providencia de apremio (título ejecutivo equivalente a sentencia judicial, impugnable solo por motivos tasados del art. 86 RGRSS), con recargos del 20 % o 35 % y embargo si no se paga en 15 días."
  },
  {
    "id": 187,
    "tema": 16,
    "pregunta": "¿Cuándo responde directamente el empresario del pago de una prestación por CONTINGENCIAS PROFESIONALES ante un descubrimiento o falta de cotización (doctrina del TS sobre art. 167 LGSS)?",
    "opciones": [
      "Siempre responde a partes iguales (50 %) con el trabajador.",
      "Depende de la duración y gravedad del descubierto (sin criterio de proporcionalidad): incumplimientos ocasionales o transitorios no generan responsabilidad, pero los que expresan una voluntad nítida y persistente de incumplir obligan al empresario a asumir el pago de TODA la prestación.",
      "Nunca responde si ya ha sido sancionado administrativamente.",
      "Ante cualquier retraso puntual de un solo día en el ingreso de cuotas."
    ],
    "correcta": 1,
    "justificacion": "Según la jurisprudencia del TS para contingencias profesionales (que no exigen carencia), no se aplica proporcionalidad: descubiertos meramente ocasionales o transitorios no generan responsabilidad empresarial en prestaciones; pero incumplimientos graves y reiterados anteriores al hecho causante determinan la responsabilidad íntegra del empresario."
  },
  {
    "id": 188,
    "tema": 16,
    "pregunta": "En cambio, respecto a las CONTINGENCIAS COMUNES, ¿qué criterio aplica el Tribunal Supremo cuando existe un descubierto de cotización empresarial?",
    "opciones": [
      "El empresario responde siempre del 100 % de la pensión aunque el descubierto fuera de un día.",
      "El trabajador pierde íntegramente el derecho a la prestación.",
      "Responde siempre el FOGASA.",
      "Criterio de trascendencia (solo si afecta al reconocimiento o cuantía de la prestación) y de proporcionalidad (el empresario responde en proporción a la incidencia del descubierto en la cuantía o período de carencia; salvo infracotización, donde responde íntegramente de la diferencia)."
    ],
    "correcta": 3,
    "justificacion": "En contingencias comunes (Tema 16, epígrafe 4.2), la responsabilidad empresarial exige trascendencia en el derecho/cuantía (si es intrascendente solo hay sanción y apremio, evitando 'non bis in idem') y se modera con criterio de proporcionalidad según la incidencia del período no cotizado."
  },
  {
    "id": 189,
    "tema": 16,
    "pregunta": "¿En qué consiste el 'principio de automaticidad de las prestaciones' (art. 167 LGSS)?",
    "opciones": [
      "En que todas las pensiones suben automáticamente según el IPC sin ley previa.",
      "En que el trabajador cobra el doble si la empresa no cotizó.",
      "En la concesión automática de la jubilación anticipada a los 60 años.",
      "En que, ante el incumplimiento empresarial de afiliación, alta o cotización en los supuestos cubiertos (contingencias profesionales, desempleo, asistencia sanitaria, nacimiento/cuidado), la Entidad Gestora o Mutua anticipa el pago al beneficiario y luego se subroga para reclamarlo al empresario responsable."
    ],
    "correcta": 3,
    "justificacion": "El principio de automaticidad y pago anticipado (art. 167 LGSS) garantiza que el trabajador no quede desprotegido por incumplimiento empresarial: la Entidad Gestora o Mutua anticipa la prestación (en el ámbito del art. 166.4 LGSS) y se subroga en los derechos frente al empresario incumplidor."
  },
  {
    "id": 190,
    "tema": 17,
    "pregunta": "Según el art. 156 LGSS, ¿qué incluye el concepto de Accidente de Trabajo (AT) y qué presunción legal establece el art. 156.3 LGSS?",
    "opciones": [
      "Solo las lesiones violentas producidas por máquinas dentro de la fábrica; no incluye el trayecto.",
      "Excluye las enfermedades previas agravadas por el accidente y la imprudencia profesional.",
      "Exige siempre un período previo de carencia de 180 días cotizados.",
      "Toda lesión corporal que el trabajador sufra con ocasión o por consecuencia del trabajo por cuenta ajena, incluyendo el accidente 'in itinere'; además, se presumen AT salvo prueba en contrario las lesiones sufridas durante el tiempo y en el lugar de trabajo."
    ],
    "correcta": 3,
    "justificacion": "El art. 156 LGSS define ampliamente el AT (no exige golpe violento ni carencia previa), incluye el 'in itinere', enfermedades agravadas, actos de salvamento e imprudencia profesional (no excluye el AT, a diferencia de la imprudencia temeraria, dolo o fuerza mayor extraña al trabajo), y presume salvo prueba en contrario que son AT las lesiones en tiempo y lugar de trabajo (art. 156.3)."
  },
  {
    "id": 191,
    "tema": 17,
    "pregunta": "Si un trabajador contrae una enfermedad por causa exclusiva de su trabajo que NO figura en el cuadro cerrado de Enfermedades Profesionales del RD 1299/2006, ¿cómo se califica jurídicamente (art. 156.2.e LGSS)?",
    "opciones": [
      "Como Accidente de Trabajo (AT), siempre que se pruebe que tuvo por causa exclusiva la ejecución del trabajo.",
      "Como enfermedad común sin protección profesional.",
      "Queda excluida de la Seguridad Social.",
      "Como enfermedad profesional por analogía directa."
    ],
    "correcta": 0,
    "justificacion": "El cuadro de enfermedades profesionales del RD 1299/2006 es tasado y no admite analogía en cuanto a la patología (sí en profesiones). Las enfermedades contraídas exclusivamente con motivo del trabajo que no figuren en dicho cuadro se califican como Accidente de Trabajo (art. 156.2.e LGSS)."
  },
  {
    "id": 192,
    "tema": 17,
    "pregunta": "En la Incapacidad Temporal (IT, art. 169 ss. LGSS), ¿cuál es la duración máxima general, qué carencia previa se exige en enfermedad común y cuál es la cuantía del subsidio por contingencia común frente a contingencia profesional?",
    "opciones": [
      "Máximo 3 años; 360 días cotizados siempre; 100 % desde el día 1.",
      "Máximo 6 meses; sin carencia en ningún caso; 50 % desde el día 1.",
      "Máximo 12 meses (365 días) + prórroga de 6 meses (180 días); enfermedad común exige 180 días cotizados en los 5 años anteriores (0 días en AT/EP/accidente no laboral); cuantía común: días 1-3 sin subsidio, días 4-20 el 60 % BR (4-15 a cargo empresa) y desde día 21 el 75 % BR; cuantía profesional: 75 % BR desde el día siguiente a la baja.",
      "Máximo 12 meses sin prórroga; 60 % BR durante todo el proceso."
    ],
    "correcta": 2,
    "justificacion": "IT (art. 169-173 LGSS): duración máx. 365 + 180 días (prórroga por el INSS; tras 545 días se examina IP en 3 meses hasta máx. 730 días). En enfermedad común: 180 días en 5 años y subsidio del 60 % BR (días 4-20, asumiendo la empresa días 4-15) y 75 % BR (desde día 21). En AT/EP: sin carencia y 75 % BR desde el día siguiente al de la baja."
  },
  {
    "id": 193,
    "tema": 17,
    "pregunta": "¿Qué nuevas situaciones especiales de Incapacidad Temporal por contingencias comunes introdujo el RDL 2/2023 (LO 1/2023) en el art. 169 LGSS?",
    "opciones": [
      "El cansancio por trabajo a turnos.",
      "Únicamente las bajas por estrés laboral.",
      "La menstruación incapacitante secundaria, la interrupción del embarazo mientras reciba asistencia e impida trabajar, y el estado de gestación desde el día primero de la semana 39.ª.",
      "Ninguna situación nueva."
    ],
    "correcta": 2,
    "justificacion": "El art. 169.1.a) LGSS contempla como situaciones especiales de IT por contingencias comunes (con reglas específicas de carencia y abono desde el primer día en algunos supuestos): menstruación incapacitante secundaria, interrupción del embarazo (si deriva de AT/EP será profesional) y gestación desde el primer día de la semana 39.ª."
  },
  {
    "id": 194,
    "tema": 17,
    "pregunta": "Respecto a los grados de Incapacidad Permanente contributiva (arts. 193-196 LGSS), ¿cuál es la cuantía de la Incapacidad Permanente Total (IPT) y cuándo se convierte en 'cualificada'?",
    "opciones": [
      "IPT: 100 % de la base reguladora desde los 18 años.",
      "IPT: pensión vitalicia del 55 % de la base reguladora (inhabilita para la profesión habitual pero permite dedicarse a otra); se incrementa en un +20 % ('cualificada', hasta el 75 %) cuando por edad (automática ≥55 años), falta de preparación o circunstancias sociolaborales sea difícil obtener empleo en actividad distinta.",
      "IPT: igual que la Gran Invalidez.",
      "IPT: 24 mensualidades a tanto alzado; cualificada a los 40 años."
    ],
    "correcta": 1,
    "justificacion": "Grados de IP: Parcial (IPP, ≥33 % reducción rendimiento, 24 mensualidades BR a tanto alzado); Total (IPT, 55 % BR, +20 % si cualificada ≥55 años sin otro trabajo); Absoluta (IPA, 100 % BR para toda profesión); Gran Invalidez (GI, 100 % BR + complemento por ayuda de tercera persona: 45 % base mínima + 30 % última base)."
  },
  {
    "id": 195,
    "tema": 17,
    "pregunta": "Para causar derecho a la pensión de JUBILACIÓN contributiva (art. 205 LGSS), ¿qué período mínimo de cotización (carencia genérica y específica) se exige y qué porcentaje corresponde con esos años?",
    "opciones": [
      "Al menos 15 años cotizados (carencia genérica), de los cuales al menos 2 años deben estar comprendidos dentro de los 15 años inmediatamente anteriores al hecho causante (carencia específica); con 15 años corresponde el 50 % de la base reguladora.",
      "35 años cotizados; 100 % BR.",
      "10 años cotizados, 1 en los últimos 10; 40 % BR.",
      "25 años cotizados obligatorios; 75 % BR."
    ],
    "correcta": 0,
    "justificacion": "El art. 205 LGSS exige un mínimo de 15 años cotizados (sin cómputo de pagas extras a efectos de carencia) y que al menos 2 años se sitúen en los 15 inmediatamente anteriores (carencia específica). Con 15 años se alcanza el 50 % de la BR (llegando al 100 % en torno a 36,5 años). No se exige estar en alta."
  },
  {
    "id": 196,
    "tema": 17,
    "pregunta": "¿Qué novedades introdujeron el RDL 2/2023 y la Ley 21/2021 respecto al cálculo de la base reguladora de jubilación (sistema dual) y a la jubilación demorada?",
    "opciones": [
      "La jubilación forzosa convencional es válida desde los 60 años.",
      "Desde 2026 hasta 2044 rige un sistema dual (se aplica la opción más favorable entre últimos 25 años o 27 mejores años de los últimos 29); en jubilación demorada tras la edad ordinaria se elige por año trabajado entre +4 % adicional, un tanto alzado o fórmula mixta.",
      "Se volvió al factor de sostenibilidad de 2013.",
      "Se redujo la base reguladora a los últimos 5 años y se eliminó todo incentivo por demora."
    ],
    "correcta": 1,
    "justificacion": "El RDL 2/2023 derogó el factor de sostenibilidad (sustituido por el MEI) e implantó un sistema dual progresivo entre 2026 y 2044 (25 últimos años o 27 mejores de los últimos 29, mejorando la cobertura de lagunas). La Ley 21/2021 reforzó los incentivos a la jubilación demorada (+4 % por año, tanto alzado o mixto) y prohibió cláusulas de jubilación forzosa en convenio por debajo de los 68 años."
  },
  {
    "id": 197,
    "tema": 17,
    "pregunta": "¿Qué requisitos diferencian la jubilación anticipada VOLUNTARIA (art. 208 LGSS) de la NO IMPUTABLE al trabajador (art. 207 LGSS)?",
    "opciones": [
      "Ninguna exige años mínimos de cotización.",
      "La no imputable (reestructuración) permite adelantar hasta 4 años respecto a la edad ordinaria con 33 años cotizados y ≥6 meses como demandante; la voluntaria permite adelantar hasta 2 años con ≥35 años cotizados y pensión resultante superior a la mínima a los 65 años.",
      "La voluntaria no aplica coeficientes reductores.",
      "La voluntaria permite adelantar hasta 6 años con 20 años cotizados."
    ],
    "correcta": 1,
    "justificacion": "Jubilación anticipada involuntaria (art. 207 LGSS): máx. 4 años antes de la edad ordinaria, 33 años cotizados, ≥6 meses inscrito como demandante de empleo y cese por causas de reestructuración tasadas. Voluntaria (art. 208 LGSS): máx. 2 años antes, ≥35 años cotizados y pensión superior a la mínima."
  },
  {
    "id": 198,
    "tema": 17,
    "pregunta": "En la pensión vitalicia de VIUDEDAD (arts. 219-221 LGSS), ¿cuál es el porcentaje general sobre la base reguladora (y el ampliado con cargas familiares) y qué requisitos específicos se exigen a las PAREJAS DE HECHO?",
    "opciones": [
      "75 % general en todo caso; basta 1 mes de convivencia.",
      "52 % general (70 % con cargas familiares y límite de rentas); las parejas de hecho requieren convivencia estable y notoria de ≥5 años, ningún impedimento matrimonial e inscripción como pareja de hecho ≥2 años antes del fallecimiento.",
      "50 % general y 100 % con cargas; las parejas de hecho no tienen derecho en ningún caso.",
      "30 % general; solo para mayores de 65 años."
    ],
    "correcta": 1,
    "justificacion": "La pensión de viudedad es del 52 % de la BR con carácter general y del 70 % con cargas familiares y bajos ingresos. Para parejas de hecho (art. 221 LGSS) se exige convivencia estable ≥5 años (sin impedimento para contraer matrimonio) e inscripción formal ≥2 años antes del fallecimiento."
  },
  {
    "id": 199,
    "tema": 17,
    "pregunta": "Para causar derecho a la prestación CONTRIBUTIVA por DESEMPLEO (arts. 266-270 LGSS), ¿cuál es la cotización mínima exigida, la duración máxima y los porcentajes de la base reguladora?",
    "opciones": [
      "720 días cotizados; duración máxima de 180 días; 50 % BR.",
      "180 días cotizados en 5 años; duración máxima de 360 días; 80 % todo el período.",
      "360 días cotizados dentro de los 6 años anteriores (más situación legal de desempleo y acuerdo de actividad); duración entre 120 y 720 días (con ≥2.160 días cotizados); cuantía del 70 % de la BR los primeros 180 días y del 60 % desde el día 181 (con topes según IPREM e hijos).",
      "Sin cotización previa; 100 % del último salario."
    ],
    "correcta": 2,
    "justificacion": "La prestación contributiva por desempleo exige ≥360 días cotizados en los últimos 6 años y encontrarse en situación legal de desempleo (involuntario). Dura de 120 días (360-539 cotizados) hasta 720 días (≥2.160 cotizados), abonándose el 70 % BR los primeros 180 días y el 60 % a partir del día 181, sujeta a topes mínimos y máximos referenciados al IPREM."
  },
  {
    "id": 200,
    "tema": 17,
    "pregunta": "Sobre el Ingreso Mínimo Vital (IMV, Ley 19/2021), ¿cuál es la edad general mínima para ser titular individual (salvo excepciones como víctimas de violencia de género o ex tutelados 18-22) y cuál es su régimen de extinción por salida al extranjero?",
    "opciones": [
      "Edad mínima 18 años en todo caso; se extingue por cualquier viaje al extranjero de más de 15 días.",
      "Edad mínima general de 23 años (excepciones: 18-22 ex tutelados/huérfanos absolutos, víctimas de violencia de género/trata, o titulares con hijos/menores a cargo); se extingue por salida de España durante más de 90 días al año (sin comunicación/justificación), entre otras causas.",
      "Edad mínima 65 años; no tiene límite de estancia en el extranjero.",
      "Solo pueden percibirlo familias con al menos 3 hijos."
    ],
    "correcta": 1,
    "justificacion": "El IMV (prestación no contributiva de la Seguridad Social, Ley 19/2021) exige con carácter general ≥23 años para beneficiarios individuales o titulares de unidad de convivencia (con excepciones para 18-22 años ex tutelados/huérfanos, víctimas de violencia de género/trata o menores emancipados/con hijos). La salida de España por más de 90 días al año determina su extinción (art. 18 Ley 19/2021)."
  }
];
