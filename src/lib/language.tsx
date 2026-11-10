import { createContext, useContext, useState, type ReactNode } from "react";

export const languages = { en: "English", es: "Español", fr: "Français" };
type Language = keyof typeof languages;
const translations: Record<string, [string, string]> = {
  "Oil Rig Services": ["Servicios de plataformas petrolíferas", "Services de plateformes pétrolières"],
  "VorTech · Onshore & offshore": ["VorTech · En tierra y en alta mar", "VorTech · À terre et en mer"],
  "Oil rig services and precision drilling for onshore and offshore energy projects.": ["Servicios de plataformas petrolíferas y perforación de precisión para proyectos energéticos terrestres y marinos.", "Services de plateformes pétrolières et forage de précision pour les projets énergétiques terrestres et offshore."],
  "Oil rig expertise. From deck to depth.": ["Experiencia petrolífera. De la cubierta a la profundidad.", "Expertise pétrolière. Du pont aux profondeurs."],
  "Onshore and offshore drilling services for oil and gas projects.": ["Servicios de perforación terrestre y marina para proyectos de petróleo y gas.", "Services de forage à terre et en mer pour les projets pétroliers et gaziers."],
  "Oil rig services and deep-drilling expertise for energy, mining and infrastructure.": ["Servicios de plataformas petrolíferas y perforación profunda para energía, minería e infraestructura.", "Services de plateformes pétrolières et expertise du forage profond pour l’énergie, les mines et les infrastructures."],
  "Capabilities": ["Capacidades", "Expertises"],
  "Projects": ["Proyectos", "Projets"],
  "Safety": ["Seguridad", "Sécurité"],
  "About": ["Nosotros", "À propos"],
  "Careers": ["Carreras", "Carrières"],
  "Contact": ["Contacto", "Contact"],
  "Request a Quote": ["Solicitar presupuesto", "Demander un devis"],
  "Deep-drilling specialists · Est. 2001": ["Especialistas en perforación profunda · Desde 2001", "Spécialistes du forage profond · Depuis 2001"],
  "WE GO WHERE": ["LLEGAMOS DONDE", "NOUS ALLONS LÀ OÙ"],
  "OTHERS STOP.": ["OTROS SE DETIENEN.", "LES AUTRES S’ARRÊTENT."],
  "DEEPER": ["MÁS PROFUNDO", "PLUS PROFOND"],
  "FURTHER": ["MÁS LEJOS", "PLUS LOIN"],
  "HARDER": ["CON MÁS FUERZA", "PLUS FORT"],
  "Precision deep-drilling solutions for energy, mining, and infrastructure — engineered for the most demanding ground on Earth.": ["Soluciones de perforación profunda de precisión para energía, minería e infraestructura, diseñadas para los terrenos más exigentes del planeta.", "Des solutions de forage profond de précision pour l’énergie, les mines et les infrastructures, conçues pour les terrains les plus exigeants au monde."],
  "Explore Capabilities": ["Explorar capacidades", "Découvrir nos expertises"],
  "Wells drilled": ["Pozos perforados", "Puits forés"],
  "Countries": ["Países", "Pays"],
  "Years in operation": ["Años de actividad", "Années d’activité"],
  "Lost-time incidents target": ["Objetivo de accidentes con baja", "Objectif d’accidents avec arrêt"],
  "01 — Capabilities": ["01 — Capacidades", "01 — Expertises"],
  "Three disciplines. One standard.": ["Tres disciplinas. Un estándar.", "Trois disciplines. Une exigence."],
  "Oil & Gas": ["Petróleo y gas", "Pétrole et gaz"],
  "Mining Exploration": ["Exploración minera", "Exploration minière"],
  "Geothermal & Infrastructure": ["Geotermia e infraestructura", "Géothermie et infrastructures"],
  "Onshore and offshore wells to 9,000 m TVD.": ["Pozos terrestres y marinos hasta 9.000 m de profundidad vertical.", "Puits terrestres et offshore jusqu’à 9 000 m de profondeur verticale."],
  "Diamond core recovery above 98% in fractured rock.": ["Recuperación de testigos superior al 98% en roca fracturada.", "Récupération de carottes supérieure à 98 % en roche fracturée."],
  "High-temp wells operating at 350°C bottomhole.": ["Pozos de alta temperatura a 350 °C en el fondo.", "Puits haute température à 350 °C en fond de trou."],
  "PDC cutters · 13 mm": ["Cortadores PDC · 13 mm", "Taillants PDC · 13 mm"],
  "Hydraulic nozzles ×6": ["Boquillas hidráulicas ×6", "Buses hydrauliques ×6"],
  "API reg. connection": ["Conexión API regular", "Raccord API standard"],
  "02 — Technology": ["02 — Tecnología", "02 — Technologie"],
  "Engineered to the": ["Diseñado al", "Conçu au"],
  "millimeter.": ["milímetro.", "millimètre."],
  "Our proprietary VTX™ steering platform fuses real-time downhole telemetry with predictive geomechanics, holding wellbore trajectory within ±2 mm per 100 m — even through interbedded, high-pressure formations.": ["Nuestra plataforma de dirección VTX™ combina telemetría en tiempo real con geomecánica predictiva, manteniendo la trayectoria dentro de ±2 mm por cada 100 m, incluso en formaciones intercaladas de alta presión.", "Notre plateforme de guidage VTX™ associe télémétrie en temps réel et géomécanique prédictive, maintenant la trajectoire à ±2 mm par 100 m, même dans les formations stratifiées à haute pression."],
  "Trajectory tolerance": ["Tolerancia de trayectoria", "Tolérance de trajectoire"],
  "Faster rate of penetration": ["Mayor velocidad de penetración", "Gain de vitesse de pénétration"],
  "Remote ops center": ["Centro de operaciones remoto", "Centre d’opérations à distance"],
  "Telemetry latency": ["Latencia de telemetría", "Latence de télémétrie"],
  "03 — Featured projects": ["03 — Proyectos destacados", "03 — Projets à la une"],
  "Proof, measured in meters.": ["Resultados medidos en metros.", "Des preuves mesurées en mètres."],
  "Depth achieved": ["Profundidad alcanzada", "Profondeur atteinte"],
  "04 — Safety & standards": ["04 — Seguridad y normas", "04 — Sécurité et normes"],
  "Safety isn't a policy.": ["La seguridad no es una política.", "La sécurité n’est pas une politique."],
  "It's physics.": ["Es física.", "C’est de la physique."],
  "“VorTech reached target depth eleven days ahead of plan — in ground three other contractors had walked away from.”": ["«VorTech alcanzó la profundidad objetivo once días antes de lo previsto, en un terreno que otros tres contratistas habían abandonado».", "« VorTech a atteint la profondeur cible onze jours avant la date prévue, dans un terrain que trois autres entreprises avaient abandonné. »"],
  "Ingrid Halvorsen · VP Drilling Operations, Nordsea Energy": ["Ingrid Halvorsen · VP de operaciones de perforación, Nordsea Energy", "Ingrid Halvorsen · VP des opérations de forage, Nordsea Energy"],
  "Have a project below the surface?": ["¿Tiene un proyecto bajo la superficie?", "Un projet sous la surface ?"],
  "Let's talk.": ["Hablemos.", "Parlons-en."],
  "Start a conversation →": ["Iniciar una conversación →", "Engager la conversation →"],
  "05 — Contact": ["05 — Contacto", "05 — Contact"],
  "Request a quote.": ["Solicite un presupuesto.", "Demandez un devis."],
  "Tell us about the ground, the depth and the deadline. A drilling engineer will respond within one business day.": ["Cuéntenos sobre el terreno, la profundidad y el plazo. Un ingeniero de perforación responderá en un día hábil.", "Parlez-nous du terrain, de la profondeur et du délai. Un ingénieur de forage vous répondra sous un jour ouvré."],
  "Deep-drilling services for energy, mining, geothermal and infrastructure.": ["Servicios de perforación profunda para energía, minería, geotermia e infraestructura.", "Services de forage profond pour l’énergie, les mines, la géothermie et les infrastructures."],
  "Company": ["Empresa", "Entreprise"],
  "Certifications": ["Certificaciones", "Certifications"],
  "Follow": ["Síganos", "Suivez-nous"],
  "Name": ["Nombre", "Nom"],
  "Project type": ["Tipo de proyecto", "Type de projet"],
  "Select…": ["Seleccionar…", "Sélectionner…"],
  "Geothermal": ["Geotermia", "Géothermie"],
  "Infrastructure": ["Infraestructura", "Infrastructures"],
  "Message": ["Mensaje", "Message"],
  "Send request": ["Enviar solicitud", "Envoyer la demande"],
  "Thank you.": ["Gracias.", "Merci."],
  "We'll be in touch within one business day.": ["Nos pondremos en contacto en un día hábil.", "Nous vous contacterons sous un jour ouvré."],
  "Drilled with precision.": ["Perforado con precisión.", "Foré avec précision."],
};
const LanguageContext = createContext({ language: "en", setLanguage: (_value: string) => {}, t: (text: string | undefined) => text ?? "" });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const changeLanguage = (value: string) => {
    if (value === "en" || value === "es" || value === "fr") {
      setLanguage(value);
      document.documentElement.lang = value;
    }
  };
  const t = (text: string | undefined) => {
    if (!text) return "";
    return language === "en" ? text : translations[text]?.[language === "es" ? 0 : 1] ?? text;
  };
  return <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);