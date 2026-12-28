// Idiomas de la web: español (el de siempre) y alemán. Mismo sistema que en la app de la bodega.
//
// Los textos se escriben en español en app.js y en index.html; ese texto es también la clave para buscar la traducción
// en DE. Si falta una traducción se ve el español, nunca una clave rara.
//   tr("Guardando…")                    → «Wird gespeichert…»
//   tr("{n} días", {n: 3})              → «3 Tage»
// Cuando un mismo texto español significa dos cosas, la clave lleva un contexto tras «§» («a§ritmo»): en español se ve
// lo que va antes. Los textos que llegan de la base (plan, informes) se traducen por frases, más abajo.
const DE={
  // Cabecera, navegación y entrada
  "Sin conexión · datos guardados":"Offline · gespeicherte Daten","Viendo la web de otro atleta · solo lectura":"Du siehst die Seite eines anderen Athleten · nur Lesen","Volver a la mía":"Zurück zu meiner",
  "Entrar":"Anmelden","Tu correo":"Deine E-Mail-Adresse","Enviarme el enlace":"Link schicken","Enviando…":"Wird gesendet…","No se pudo enviar: ":"Senden fehlgeschlagen: ",
  "Revisa tu correo y abre el enlace en este dispositivo.":"Schau in dein Postfach und öffne den Link auf diesem Gerät.",
  "Idioma":"Sprache","Actualizar":"Aktualisieren","Actualizando…":"Wird aktualisiert…","Hoy":"Heute","Hoy, ":"Heute, ","Progreso":"Fortschritt","Fuerza":"Kraft","Informes":"Berichte","Secciones":"Bereiche",
  "Día":"Tag","Día anterior":"Vorheriger Tag","Día siguiente":"Nächster Tag","Salir":"Abmelden","Cerrar":"Schließen","Cargando datos…":"Daten werden geladen…","SportAgents Entreno":"SportAgents Training",
  "Datos de Garmin hasta el {d}":"Garmin-Daten bis {d}","Sin datos todavía":"Noch keine Daten","No se ven datos: este correo no está autorizado o faltan permisos.":"Keine Daten sichtbar: Diese E-Mail-Adresse ist nicht freigeschaltet oder es fehlen Rechte.",
  "Error al cargar datos: ":"Fehler beim Laden der Daten: ","Sin conexión y sin datos guardados todavía":"Offline und noch keine gespeicherten Daten","Sin conexión":"Offline","Sin conexión · datos de Garmin hasta el {d}":"Offline · Garmin-Daten bis {d}",
  "Solo lectura":"Nur Lesen","Solo lectura: estás viendo la web de {name}":"Nur Lesen: Du siehst die Seite von {name}","otro atleta":"einem anderen Athleten","Viendo la web de {name} · solo lectura":"Du siehst die Seite von {name} · nur Lesen",
  "Atleta: {name}. Cambiar de atleta":"Athlet: {name}. Athlet wechseln","Atleta: {name}":"Athlet: {name}","Cambiar de atleta":"Athlet wechseln","¿Qué web quieres ver?":"Welche Seite möchtest du sehen?","Tu web":"Deine Seite",
  "Tendencias de Garmin y Withings":"Trends aus Garmin und Withings","Resumen semanal":"Wochenüberblick","generador":"Generator",
  "el plan empieza el {d}":"der Plan beginnt am {d}","plan terminado":"Plan beendet","semana {n} de {total}":"Woche {n} von {total}",
  // Actualizar
  "Sin conexión: no se puede actualizar ahora":"Offline: Aktualisieren gerade nicht möglich","1 actividad nueva":"1 neue Aktivität","{n} actividades nuevas":"{n} neue Aktivitäten","peso":"Gewicht","recuperación al día":"Erholung auf dem neuesten Stand",
  "No se ha podido actualizar {que}. Prueba dentro de unos minutos.":"{que} konnte nicht aktualisiert werden. Versuch es in ein paar Minuten noch einmal."," ni ":" und ","y":"und","Actualizado":"Aktualisiert",
  "Nada nuevo. Si falta algo, sincroniza antes el reloj con Garmin Connect.":"Nichts Neues. Falls etwas fehlt, synchronisiere zuerst die Uhr mit Garmin Connect.","No se ha podido actualizar. Prueba dentro de unos minutos.":"Aktualisieren fehlgeschlagen. Versuch es in ein paar Minuten noch einmal.",
  // Recuperación
  "Recuperación":"Erholung","Sin datos de Garmin todavía":"Noch keine Garmin-Daten","por debajo de lo normal":"unter dem Normalwert","Ver gráfico":"Diagramm ansehen",
  "Recuperado: entrena según plan":"Erholt: Trainiere nach Plan","Recuperado":"Erholt","Poco recuperado: valora algo suave":"Wenig erholt: Mach lieber etwas Lockeres",
  "Recuperación justa: haz la sesión sin pasarte":"Mäßig erholt: Mach die Einheit, ohne zu überziehen","Recuperación justa: no te pases hoy":"Mäßig erholt: Übertreib es heute nicht",
  "{a} de {n} métricas en tu rango · noche del {d}":"{a} von {n} Werten in deinem Bereich · Nacht vom {d}","rango":"Bereich","sin datos":"keine Daten","FC reposo":"Ruhepuls","ppm":"bpm","media":"Schnitt","Sueño":"Schlaf","puntos":"Punkte","máximo del día":"Tageshöchstwert",
  "Verde: en tu rango · ámbar: algo por debajo · rojo: muy por debajo. Línea: últimos 7 días. Toca una métrica para ver su gráfico.":"Grün: in deinem Bereich · Gelb: etwas darunter · Rot: deutlich darunter. Linie: letzte 7 Tage. Tippe auf einen Wert, um das Diagramm zu sehen.",
  // Sesión del día
  "Entrenamiento del día":"Training des Tages","Entreno de hoy":"Training heute","Entreno":"Training","min en total":"min insgesamt","clave":"Schlüsseleinheit","rodillo":"Rolle","bici fuera":"Rad draußen","carrera":"Laufen","fuerza":"Kraft","bici":"Rad",
  "Bici":"Rad","Carrera":"Laufen","¿Dónde entrenas?":"Wo trainierst du?","En casa":"Zu Hause","En el gimnasio":"Im Fitnessstudio","Ver los pasos":"Schritte ansehen","Ver la descripción":"Beschreibung ansehen",
  "Descanso. Si te apetece, paseo o movilidad suave.":"Ruhetag. Wenn du magst: Spaziergang oder leichte Mobilität.","Todavía no tienes un plan de entrenamiento.":"Du hast noch keinen Trainingsplan.","Cómo fue":"So lief es","Lo que hiciste":"Was du gemacht hast",
  "Próximos 7 días":"Nächste 7 Tage","Descanso§día":"Ruhetag","Intensidad de la sesión por bloques, {n} minutos. Pasa el ratón o toca un bloque para ver sus datos":"Intensität der Einheit nach Blöcken, {n} Minuten. Fahr mit der Maus über einen Block oder tippe darauf, um die Daten zu sehen",
  "Calentamiento":"Aufwärmen","Vuelta a la calma":"Ausfahren/Auslaufen","Suave":"Locker","Bloque":"Block","Paso":"Schritt","rep. {n} de {of}":"Wdh. {n} von {of}","Tiempo":"Zeit","Vatios":"Watt","Zona":"Zone","Cadencia":"Trittfrequenz","rpm (orientativa)":"U/min (Richtwert)","Ritmo":"Tempo","Pulso":"Puls","Nota":"Hinweis",
  "Resistencia":"Grundlage","Tempo":"Tempo","Umbral":"Schwelle","VO2 máx":"VO2max","Anaeróbico":"Anaerob","a§vatios":"bei","a§ritmo":"in","a§peso":"bei",
  // Peso
  "Peso":"Gewicht","Peso · media 7 días":"Gewicht · 7-Tage-Schnitt","media 7 días":"7-Tage-Schnitt","Sin pesadas todavía":"Noch keine Wägungen","Sin objetivo de peso":"Kein Gewichtsziel","En la línea":"Auf der Linie","por delante":"voraus","por detrás":"zurück","Camino hacia {kg} kg":"Weg zu {kg} kg","el":"am",
  "Pesadas":"Wägungen","Línea objetivo":"Ziellinie","Objetivo":"Ziel","Toca el gráfico para ver el valor":"Tippe auf das Diagramm, um den Wert zu sehen","kg/semana (4 sem.)":"kg/Woche (4 Wo.)","día":"Tag","días":"Tage","{n} días":"{n} Tage","de ventaja sobre la línea":"Vorsprung auf die Linie","de retraso sobre la línea":"Rückstand auf die Linie","justo en la línea":"genau auf der Linie","hasta":"bis","Peso frente a la línea objetivo":"Gewicht im Vergleich zur Ziellinie",
  // Fin de plan
  "El plan termina el {d}":"Der Plan endet am {d}","Termina hoy":"Endet heute","Queda 1 día":"Noch 1 Tag","Quedan {n} días":"Noch {n} Tage","El plan terminó el {d}":"Der Plan endete am {d}","Sin plan":"Kein Plan",
  "Pídele a Claude el siguiente bloque con algo como «revisemos el plan». Analizará cómo te ha ido y lo preparará contigo.":"Bitte Claude um den nächsten Block, zum Beispiel mit „Lass uns den Plan überprüfen“. Claude wertet aus, wie es lief, und bereitet ihn mit dir vor.",
  "Pídele a Claude el siguiente bloque con algo como «revisemos el plan».":"Bitte Claude um den nächsten Block, zum Beispiel mit „Lass uns den Plan überprüfen“.",
  // Semana y mes
  "Semana":"Woche","Mes":"Monat","Vista":"Ansicht","Hecha":"Erledigt","Parcial":"Teilweise","Pendiente":"Offen","Saltada":"Ausgelassen","Sin comprobar":"Ungeprüft","hecha":"erledigt","saltada":"ausgelassen","hoy":"heute","de":"von","{a} de {n} hechas":"{a} von {n} erledigt","parcial":"teilweise","parciales":"teilweise",
  "Ver las sesiones":"Einheiten ansehen","Sin sesiones planificadas esta semana.":"Diese Woche sind keine Einheiten geplant.","Ver este día en Hoy":"Diesen Tag unter „Heute“ ansehen","Nada planificado ni hecho.":"Nichts geplant und nichts gemacht.",
  "Semana anterior":"Vorherige Woche","Mes anterior":"Vorheriger Monat","Semana siguiente":"Nächste Woche","Mes siguiente":"Nächster Monat","Ahora":"Jetzt","Volver a hoy":"Zurück zu heute",
  "Bici y carrera aún no se comprueban: no se han podido leer tus actividades de Garmin.":"Rad und Laufen werden noch nicht geprüft: Deine Garmin-Aktivitäten konnten nicht gelesen werden.",
  // Progreso
  "Periodo de todos los gráficos":"Zeitraum aller Diagramme","30 días":"30 Tage","90 días":"90 Tage","Todo":"Alles","Estado de forma":"Formzustand","Con la carga de Garmin":"Mit der Garmin-Belastung","Forma (42 días)":"Form (42 Tage)","Fatiga (7 días)":"Ermüdung (7 Tage)","Discontinua: previsión con el plan":"Gestrichelt: Prognose mit dem Plan",
  "Frescura":"Frische","Entrenamiento productivo (−10 a −30)":"Produktives Training (−10 bis −30)","Sobrecarga (menos de −30)":"Überlastung (unter −30)","Garmin, cada mañana":"Garmin, jeden Morgen","HRV nocturna":"Nächtliche HRV","Tu rango normal":"Dein Normalbereich","Media 7 días":"7-Tage-Schnitt","Cada noche":"Jede Nacht",
  "FC en reposo":"Ruhepuls","Horas de sueño":"Schlafstunden","Body Battery máximo":"Höchste Body Battery","VO2 máx (Garmin)":"VO2max (Garmin)","Forma":"Form","VO2 máx bici":"VO2max Rad","Tests FTP":"FTP-Tests","Potencia/peso":"Leistung/Gewicht",
  "Sin datos de HRV.":"Keine HRV-Daten.","en {n} días":"in {n} Tagen","Sin datos de VO2 máx en este periodo":"Keine VO2max-Daten in diesem Zeitraum","Ampliar: ":"Vergrößern: ","gráfico":"Diagramm","Gráfico ampliado":"Vergrößertes Diagramm","Desde":"Von","Hasta":"Bis","Tramo rápido":"Schnellauswahl",
  "Arrastra los extremos de la barra para elegir las fechas. Toca el gráfico para ver cada valor.":"Zieh die Enden der Leiste, um den Zeitraum zu wählen. Tippe auf das Diagramm, um die Werte zu sehen.",
  "Descansado":"Ausgeruht","Neutro":"Neutral","Productivo":"Produktiv","Sobrecarga":"Überlastung","Sin carga de Garmin todavía.":"Noch keine Garmin-Belastung.","Fatiga":"Ermüdung","Forma y fatiga":"Form und Ermüdung","de forma":"Form","de frescura":"Frische",
  "Todavía no hay datos de Garmin. Se cargan cada mañana.":"Noch keine Garmin-Daten. Sie werden jeden Morgen geladen.","en 4 semanas":"in 4 Wochen","para «{nivel}»":"bis „{nivel}“","Líneas horizontales: niveles de Garmin":"Waagerechte Linien: Garmin-Stufen",
  "Intermedio":"Fortgeschritten","Entrenado":"Trainiert","Bien entrenado":"Gut trainiert","Experto":"Experte","Superior":"Überragend","Élite":"Elite",
  "con":"mit","sin tests en el plan":"keine Tests im Plan","Próximo test {d}":"Nächster Test {d}","Tests completados":"Tests abgeschlossen",
  // Generador de fuerza
  "Lugar":"Ort","Duración":"Dauer","Tipo de semana":"Art der Woche","Casa":"Zu Hause","Gimnasio":"Fitnessstudio","casa":"zu Hause","gimnasio":"Fitnessstudio","Normal":"Normal","Descarga":"Entlastung","Entreno de fuerza":"Krafttraining",
  "semana de descarga":"Entlastungswoche","semana normal":"normale Woche","{a} superseries × {b}":"{a} Supersätze × {b}","Unos {n}′ en total":"Etwa {n}′ insgesamt","Generar otro entreno":"Neues Training erstellen",
  "Calentamiento 5′. {sets} series de {reps} repeticiones dejando {rir} en recámara":"Aufwärmen 5′. {sets} Sätze mit {reps} Wiederholungen, {rir} in Reserve",", carga −20 %":", Gewicht −20 %","Descanso {t} entre rondas.":"Pause {t} zwischen den Runden.",
  " Recuperación baja: mismas series, pero quédate con 3 repeticiones en recámara (baja un poco la carga si hace falta).":" Geringe Erholung: gleiche Sätze, aber lass 3 Wiederholungen in Reserve (nimm bei Bedarf etwas weniger Gewicht).",
  "Tiempo estimado {n}′ con calentamiento y vuelta a la calma.":"Geschätzte Zeit {n}′ mit Aufwärmen und Cool-down."," Sale más corta por la semana de descarga.":" Wegen der Entlastungswoche ist es kürzer.",
  "última vez":"letztes Mal"," al tope":" am oberen Limit","primera vez: elige una carga con la que te sobren {rir}":"erstes Mal: Wähle ein Gewicht, bei dem {rir} in Reserve bleiben","Sin material para este patrón":"Kein Material für dieses Bewegungsmuster","Guía":"Anleitung","Cambiar ejercicio":"Übung wechseln",
  "Material disponible":"Verfügbares Material","Vuelta a la calma 3′.":"Cool-down 3′.","Empezar entreno":"Training starten","Enviar a Garmin":"An Garmin senden","Guardar como hecha":"Als erledigt speichern","Apunta kilos y repeticiones de la última serie, o usa «Empezar entreno» y se apuntan solos.":"Trag Kilos und Wiederholungen des letzten Satzes ein oder nutze „Training starten“, dann passiert das automatisch.",
  "rodilla":"Knie","tracción":"Ziehen","bisagra de cadera":"Hüftbeuge","empuje":"Drücken","unilateral":"einbeinig","core":"Rumpf",
  "Mancuernas de 8 kg":"8-kg-Kurzhanteln","2 kettlebells de 12 kg":"2 Kettlebells mit 12 kg","Banco":"Bank","Mancuernas (todos los pesos)":"Kurzhanteln (alle Gewichte)","Bancos":"Bänke","Barra de dominadas":"Klimmzugstange","Poleas":"Kabelzüge","Barra olímpica y rack":"Langhantel und Rack","Mancuernas":"Kurzhanteln","Multipower (máquina Smith)":"Multipresse (Smith Machine)","Extensión y curl de piernas del banco":"Beinstrecker und Beinbeuger der Bank",
  "misma carga":"gleiches Gewicht","+2,5 kg: la última vez llegaste al tope":"+2,5 kg: Letztes Mal warst du am oberen Limit","llegaste al tope: hazlo más lento (3-1-1) o pasa a la variante más difícil":"du warst am oberen Limit: Mach es langsamer (3-1-1) oder nimm die schwerere Variante","descarga: −20 %":"Entlastung: −20 %",
  "lastre":"Zusatz","Kilos":"Kilos","reps":"Wdh.","Repeticiones de la última serie":"Wiederholungen im letzten Satz","todas al tope":"alle am oberen Limit",
  "Solo lectura: no se ha guardado nada.":"Nur Lesen: Es wurde nichts gespeichert.","Guardando…":"Wird gespeichert…","No se pudo guardar: ":"Speichern fehlgeschlagen: ","Guardada como hecha. Si corriges algo, vuelve a pulsar y se actualiza.":"Als erledigt gespeichert. Wenn du etwas korrigierst, tippe noch einmal, dann wird es aktualisiert.","Entreno guardado como hecho":"Training als erledigt gespeichert",
  "Solo lectura: no se ha enviado nada.":"Nur Lesen: Es wurde nichts gesendet.","Guardada, pero no se pudo avisar a Garmin ahora: se subirá en la sincronización del domingo si el día no ha pasado.":"Gespeichert, aber Garmin war gerade nicht erreichbar: Das Training wird bei der Synchronisierung am Sonntag hochgeladen, falls der Tag noch nicht vorbei ist.",
  "Enviada: en 2–3 minutos estará en Garmin para el {d}. Sincroniza el reloj.":"Gesendet: In 2–3 Minuten ist es bei Garmin für {d}. Synchronisiere die Uhr."," Si la vuelves a enviar, sustituye a la de ese día.":" Wenn du es noch einmal sendest, ersetzt es das Training dieses Tages.",
  // Ficha y modo entreno
  "INICIO":"START","FINAL":"ENDE","Guía del ejercicio":"Übungsanleitung","3 claves":"3 Schlüsselpunkte","Errores típicos":"Typische Fehler","Más fácil":"Leichter","Más difícil":"Schwerer","Ver vídeo en YouTube":"Video auf YouTube ansehen","Modo entreno":"Trainingsmodus","Salir del modo entreno":"Trainingsmodus beenden","Progreso del entreno":"Trainingsfortschritt",
  "Entreno completado":"Training abgeschlossen","¡Hecho!":"Geschafft!","Bloque {b} · ronda {n} de {total}":"Block {b} · Runde {n} von {total}","Descanso":"Pause","Después":"Danach","serie":"Satz","Último descanso":"Letzte Pause","Saltar":"Überspringen","serie {n} de {total}":"Satz {n} von {total}","Superserie":"Supersatz","la última vez":"letztes Mal","serie anterior":"voriger Satz",
  "Menos kilos":"Weniger Kilos","Más kilos":"Mehr Kilos","lastre kg":"Zusatz kg","segundos":"Sekunden","repeticiones":"Wiederholungen","Menos segundos":"Weniger Sekunden","Más segundos":"Mehr Sekunden","Menos repeticiones":"Weniger Wiederholungen","Más repeticiones":"Mehr Wiederholungen","Serie hecha":"Satz erledigt",
  // Informes
  "Informes del domingo":"Sonntagsberichte","Todavía no hay informes. El primero llegará el domingo a las 20:00.":"Noch keine Berichte. Der erste kommt am Sonntag um 20:00 Uhr.","Semana del {d}":"Woche ab {d}","aviso":"Hinweis","avisos":"Hinweise","sin avisos":"keine Hinweise","Aviso":"Hinweis",
  // Rodillo de MyWhoosh
  "Rodillo de MyWhoosh":"MyWhoosh-Rolle","Crea una cuenta gratis en":"Erstelle ein kostenloses Konto bei","En sus ajustes (Settings), conecta MyWhoosh. No conectes Strava.":"Verbinde dort in den Einstellungen (Settings) MyWhoosh. Verbinde Strava nicht.","En esos mismos ajustes, en «Developer Settings», crea tu clave API y pégala aquí.":"Erstelle in denselben Einstellungen unter „Developer Settings“ deinen API-Schlüssel und füge ihn hier ein.",
  "Clave API de Intervals.icu":"API-Schlüssel von Intervals.icu","Conectar":"Verbinden","Desconectar":"Trennen","Sin conectar":"Nicht verbunden","Conectado, con un fallo":"Verbunden, mit einem Fehler","Conectado · última el {d}":"Verbunden · letzte Aktivität {d}","Conectado, sin actividades todavía":"Verbunden, noch keine Aktivitäten",
  "Último intento: {error}. Si se repite, desconecta y pega una clave nueva.":"Letzter Versuch: {error}. Falls es wieder passiert, trenne die Verbindung und füge einen neuen Schlüssel ein.","Desconectando…":"Wird getrennt…","Comprobando la clave…":"Schlüssel wird geprüft…","No se ha podido conectar. Prueba dentro de unos minutos.":"Verbindung fehlgeschlagen. Versuch es in ein paar Minuten noch einmal.","Esa clave no tiene el formato correcto. Cópiala entera.":"Dieser Schlüssel hat nicht das richtige Format. Kopiere ihn vollständig.",
  "Desconectado. Lo que ya estaba guardado sigue aquí.":"Getrennt. Was schon gespeichert war, bleibt hier.","Conectado. Tu próximo rodillo llegará solo, en unas 3 horas como mucho.":"Verbunden. Deine nächste Rolleneinheit kommt automatisch, nach höchstens etwa 3 Stunden.","Conectado. Actividades encontradas: {n}.":"Verbunden. Gefundene Aktivitäten: {n}."," Sin vatios: {n}; su carga es aproximada.":" Ohne Watt: {n}; ihre Belastung ist geschätzt.","Sin conexión. Prueba otra vez.":"Offline. Versuch es noch einmal."
};
const CALS={
  es:{dow:["dom","lun","mar","mié","jue","vie","sáb"],dowl:["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"],wd:"LMXJVSD",dot:"",
    mon:["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],monl:["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"]},
  de:{dow:["So","Mo","Di","Mi","Do","Fr","Sa"],dowl:["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],wd:"MDMDFSS",dot:".",
    mon:["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],monl:["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"]}
};
const LANGS=["es","de"], LANG_KEY="sportagents-idioma";
let lang=(()=>{try{const l=localStorage.getItem(LANG_KEY);return LANGS.includes(l)?l:"es"}catch(e){return "es"}})();
const locale=()=>lang==="de"?"de-DE":"es-ES";
const CAL=()=>CALS[lang];
function tr(key,vars){
  let s=lang==="de"&&Object.hasOwn(DE,key)?DE[key]:key.split("§")[0];
  if(vars)s=s.replace(/\{(\w+)\}/g,(m,k)=>k in vars?String(vars[k]):m);
  return s;
}
// ---- Ejercicios: guides-de.js, con el nombre en español como clave
const exN=n=>lang==="de"&&GUIDES_DE[n]?GUIDES_DE[n].n:n;
const guideT=n=>GUIDES[n]&&lang==="de"&&GUIDES_DE[n]?GUIDES_DE[n]:GUIDES[n];
const repsT=r=>lang==="de"?String(r).replace("por lado","pro Seite"):r;

// ---- Plan: nombres, descripciones y notas de las sesiones. Están en la base en español y siguen fórmulas fijas.
// Se traduce frase a frase; si alguna no se reconoce, el texto entero se queda en español, sin mezclar idiomas.
const NAME_DE={"Carrera muy suave":"Sehr lockerer Lauf","Carrera suave":"Lockerer Lauf","Carrera larga":"Langer Lauf","Carrera":"Lauf","Rodillo muy suave":"Rolle sehr locker","Rodillo suave":"Rolle locker","Rodillo largo":"Rolle lang","Rodillo":"Rolle",
  "Salida larga":"Lange Ausfahrt","Salida":"Ausfahrt","Series":"Intervalle","Umbral":"Schwelle","Tempo":"Tempo","Sweet spot":"Sweet Spot","VO2 máx":"VO2max","Test FTP":"FTP-Test","Fuerza corta":"Kurze Krafteinheit","Fuerza":"Kraft"};
const NAME_RE=new RegExp("^("+Object.keys(NAME_DE).join("|")+")(?= |$)(.*)$");
const TAIL_DE=[[/ con activación/," mit Aktivierung"],[/ aceleraciones/," Steigerungen"],[/ umbral/," Schwelle"],[/ sweet spot/i," Sweet Spot"],[/ VO2 ?m[aá]x/i," VO2max"],[/ con (?=\d)/," mit "],[/ a (?=\d)/," in "],[/ · empuje/," · Drücken"],[/ · pierna/," · Beine"],[/ · tirón/," · Ziehen"]];
const TAIL_OK=/^(?:[\d\s×′″.,:+·–/-]|\bh\b|\bkm\b|\bmin\b|Z\d|[ABC]\b|mit|in|Aktivierung|Steigerungen|Schwelle|Sweet Spot|VO2max|Drücken|Beine|Ziehen)*$/;
function nameDe(s){
  const m=NAME_RE.exec(s); if(!m)return null;
  let tail=m[2]; TAIL_DE.forEach(([a,b])=>{tail=tail.replace(a,b)});
  return TAIL_OK.test(tail)?NAME_DE[m[1]]+tail:null;
}
const PLAN_DE=[
  [/^San Silvestre$/,"Silvesterlauf (San Silvestre)"],
  // Bici
  [/^(\d+)×(\d+) min a ([\d–]+) W \(pedales\), recuperación (\d+) min suave$/,"$1×$2 min bei $3 W (Pedale), Erholung $4 min locker"],
  [/^(\d+)×(\d+) min a ([\d–]+) W, con (\d+) min suaves(?: entre series)?$/,"$1×$2 min bei $3 W, dazwischen $4 min locker"],
  [/^Las dos últimas tienen que costar$/,"Die letzten beiden sollen schwerfallen"],
  [/^20 min a tope y a ritmo constante, en modo libre \(sin ERG\)$/,"20 min voll und gleichmäßig, im freien Modus (ohne ERG)"],
  [/^FTP = media de los 20 min × 0,95$/,"FTP = Schnitt der 20 min × 0,95"],[/^FTP = media × 0,95$/,"FTP = Schnitt × 0,95"],
  [/^Con el resultado se recalculan los vatios de todo lo que queda de plan$/,"Mit dem Ergebnis werden die Wattwerte für den Rest des Plans neu berechnet"],
  [/^Test de 20 min sin ERG, con los pedales como referencia$/,"20-min-Test ohne ERG, die Pedale sind die Referenz"],[/^Actualizar FTP en Garmin y Strava$/,"FTP in Garmin und Strava aktualisieren"],
  [/^Descarga: solo (\d+)×(\d+) min a ([\d–]+) W y el resto suave$/,"Entlastung: nur $1×$2 min bei $3 W, der Rest locker"],
  [/^Día suave entre dos de fuerza: ([\d–]+) W$/,"Lockerer Tag zwischen zwei Krafttagen: $1 W"],[/^Hace de descanso activo, así que no lo aprietes$/,"Er dient als aktive Erholung, also nicht drücken"],
  [/^Fondo a ([\d–]+) W, con los últimos (\d+) min a ([\d–]+) W$/,"Grundlage bei $1 W, die letzten $2 min bei $3 W"],[/^Fondo a ([\d–]+) W$/,"Grundlage bei $1 W"],
  [/^Si hace buen tiempo, se puede cambiar por una salida fuera de la misma duración$/,"Bei gutem Wetter kannst du stattdessen gleich lang draußen fahren"],
  [/^Suave a ([\d–]+) W con (\d+) cambios de (\d+) min a ([\d–]+) W$/,"Locker bei $1 W mit $2 Tempowechseln à $3 min bei $4 W"],[/^Mañana toca test: acaba fresco$/,"Morgen ist Test: Komm frisch aus der Einheit"],
  [/^Z1 muy suave tras la fuerza$/,"Z1, sehr locker nach dem Krafttraining"],[/^Z2 constante a ([\d–]+) W$/,"Z2 gleichmäßig bei $1 W"],
  [/^Z2 constante: ([\d–]+) W pedales, pulso ([\d–]+)$/,"Z2 gleichmäßig: $1 W (Pedale), Puls $2"],[/^Nada de ([\d–]+) W$/,"Keine $1 W"],
  [/^Si notas las piernas cansadas, (\d+′)$/,"Bei müden Beinen nur $1"],[/^El test de FTP pasa al sábado (\d+)$/,"Der FTP-Test ist jetzt am Samstag, dem $1."],
  [/^Z2: ([\d–]+) W, pulso (<\d+)$/,"Z2: $1 W, Puls $2"],[/^MTB\/gravel\/carretera o rodillo$/,"MTB/Gravel/Straße oder Rolle"],[/^Salidas (>\d+′): ([\d–]+) g HC\/hora$/,"Ausfahrten $1: $2 g KH/Stunde"],
  // Carrera
  [/^Rodaje suave en Z2 de pulso \(([\d–]+) ppm\)$/,"Lockerer Dauerlauf in Puls-Z2 ($1 bpm)"],[/^Rodaje suave a (~[\d:]+ \/km) con el pulso como límite: ([\d–]+) ppm$/,"Lockerer Dauerlauf bei $1, der Puls ist die Grenze: $2 bpm"],[/^Si pasas de (\d+), baja el ritmo$/,"Über $1 langsamer laufen"],
  [/^Rodaje suave con (\d+) aceleraciones de (\d+) s$/,"Lockerer Dauerlauf mit $1 Steigerungen à $2 s"],[/^Carrera larga suave, pulso Z2$/,"Langer lockerer Lauf, Puls in Z2"],[/^Carrera popular$/,"Volkslauf"],[/^Córrela a gusto, sin buscar tiempo$/,"Lauf ihn nach Gefühl, ohne auf die Zeit zu schauen"],[/^Hora por confirmar$/,"Uhrzeit noch offen"],
  [/^Si molesta gemelo, Aquiles o tibia, acórtala$/,"Wenn Wade, Achillessehne oder Schienbein zwicken, lauf kürzer"],[/^Camina todo lo que puedas$/,"Geh so viel wie möglich zu Fuß"],[/^Miércoles (\d+): descanso$/,"Mittwoch, der $1.: Ruhetag"],
  [/^Objetivo: adelgazar, no ritmo$/,"Ziel: abnehmen, nicht Tempo"],[/^Si llueve, rodillo Z2 (\d+′)$/,"Bei Regen Rolle Z2 $1"],
  // Fuerza
  [/^Fuerza completa$/,"Komplettes Krafttraining"],[/^Carga ligera \(descarga\)$/,"Leichtes Gewicht (Entlastung)"],
  [/^Día de tren superior con pierna ligera, para llegar bien a las series del martes$/,"Oberkörpertag mit wenig Beinen, damit du am Dienstag frisch für die Intervalle bist"],
  [/^El día fuerte de pierna: el jueves es suave para recuperarla$/,"Der harte Beintag: Der Donnerstag ist locker, damit sie sich erholen"],[/^Espalda y cadera, sin cargar cuádriceps antes del rodillo del sábado$/,"Rücken und Hüfte, ohne den Quadrizeps vor der Rolle am Samstag zu belasten"],
  [/^(\d+) series por ejercicio, en superseries, dejando (\d+) repeticiones en recámara$/,"$1 Sätze pro Übung, als Supersätze, $2 Wiederholungen in Reserve"],
  [/^Cuando llegues arriba del rango en todas las series, sube 2,5 kg \(5 kg en pierna\)$/,"Wenn du in allen Sätzen das obere Ende des Bereichs erreichst, nimm 2,5 kg mehr (5 kg bei Beinen)"],
  [/^Semana de toma de contacto: busca los kilos de cada ejercicio$/,"Eingewöhnungswoche: Finde für jede Übung das passende Gewicht"],[/^Semana de descarga: menos series y un 20 % menos de kilos$/,"Entlastungswoche: weniger Sätze und 20 % weniger Gewicht"],
  [/^Una serie más que la semana pasada$/,"Ein Satz mehr als letzte Woche"],[/^Sube los kilos: menos repeticiones y más descanso$/,"Mehr Gewicht: weniger Wiederholungen und längere Pausen"],[/^La semana más fuerte del bloque$/,"Die härteste Woche des Blocks"],
  // Notas de los pasos
  [/^descanso$/,"Pause"],[/^cadencia ([\d–]+)$/,"Trittfrequenz $1"],[/^suave y constante$/,"locker und gleichmäßig"],[/^trote suave$/,"lockerer Trab"],[/^trote$/,"Trab"],[/^aceleración (~[\d:]+ \/km)$/,"Steigerung $1"],
  [/^pulso ([<\d–]+)$/,"Puls $1"],[/^pulso ([<\d–]+); en subidas no pasar de ([\d–]+) W$/,"Puls $1; bergauf nicht über $2 W"],[/^pulso ([<\d–]+); si sube, baja vatios$/,"Puls $1; wenn er steigt, weniger Watt"],
  [/^en subidas no pasar de ([\d–]+) W$/,"bergauf nicht über $1 W"],[/^si sube, baja vatios$/,"wenn er steigt, weniger Watt"],[/^muy suave, conversacional$/,"sehr locker, Reden ist möglich"],[/^conversacional$/,"Reden ist möglich"],[/^conversacional; en la vuelta$/,"Reden ist möglich; auf dem Rückweg"],
  [/^conversacional, (~[\d:–]+ \/km)$/,"Reden ist möglich, $1"],[/^muy suave, conversacional; pulso ([<\d–]+)$/,"sehr locker, Reden ist möglich; Puls $1"],[/^conversacional; pulso ([<\d–]+) en la vuelta$/,"Reden ist möglich; Puls $1 auf dem Rückweg"],
  [/^(~[\d:]+ \/km); si pasas de (\d+) ppm, baja el ritmo$/,"$1; über $2 bpm langsamer"],[/^lo más fuerte posible a ritmo constante(, SIN ERG)?$/,(m,e)=>"so hart wie möglich, gleichmäßig"+(e?", OHNE ERG":"")],
  [/^lo más fuerte que aguantes a ritmo constante; empieza algo por debajo y sube al final$/,"so hart, wie du es gleichmäßig durchhältst; etwas darunter beginnen und am Ende steigern"],[/^come ([\d–]+) g de hidratos por hora$/,"iss $1 g Kohlenhydrate pro Stunde"],
  [/^tienes que poder hablar sin esfuerzo$/,"du solltest mühelos reden können"],[/^tempo con las piernas ya cansadas$/,"Tempo mit schon müden Beinen"],[/^movilidad de cadera y hombro y dos series ligeras del primer ejercicio$/,"Mobilität für Hüfte und Schulter und zwei leichte Sätze der ersten Übung"]
];
function sentenceDe(s){
  for(const [re,to] of PLAN_DE)if(re.test(s))return s.replace(re,to);
  const ex=/^([A-C]\d) (.+?) · (.+)$/.exec(s);
  if(ex&&GUIDES_DE[ex[2]])return `${ex[1]} ${GUIDES_DE[ex[2]].n} · ${repsT(ex[3])}`;
  return nameDe(s);
}
function planT(text){
  if(lang!=="de"||!text)return text;
  const out=[];
  for(const part of String(text).trim().split(/(?<=\.)\s+/)){
    const dot=part.endsWith("."), de=sentenceDe(dot?part.slice(0,-1):part);
    if(de==null)return text;
    out.push(dot&&!de.endsWith(".")?de+".":de);
  }
  return out.join(" ");
}

// ---- Informe del domingo: lo escribe weekly-report (report.ts) en español con frases fijas. Aquí se traduce línea a línea;
// si cambia una frase allí, esa línea se verá en español hasta añadirla aquí.
const D3={dom:"So",lun:"Mo",mar:"Di","mié":"Mi",jue:"Do",vie:"Fr","sáb":"Sa"}, DR="(dom|lun|mar|mié|jue|vie|sáb)";
const dmDe=s=>s.replace(/(\d{1,2})\/(\d{1,2})(?!\d)/g,"$1.$2.").replace(/\.\.$/,".");
const REPORT_DE=[
  [/^\*?(📊 )?Semana del (\S+) al ([\d/]+)\*?$/,(m,i,a,b)=>dmDe(`*${i||""}Woche vom ${a} bis ${b}*`)],
  [/^\*Avisos\*$/,"*Hinweise*"],[/^\*Peso\*$/,"*Gewicht*"],[/^\*Plan de la semana\*$/,"*Wochenplan*"],[/^\*Carga\*$/,"*Belastung*"],[/^\*Semana que viene\*$/,"*Nächste Woche*"],
  [/^(Pesada|Media de (\d+) pesadas): (\S+) kg(?: · objetivo esta semana (\S+) kg \((\S+) kg (por encima|por debajo, vas adelantado|justo en la curva)\))?\.$/,(m,w,n,k,o,d,p)=>`${n?`Schnitt aus ${n} Wägungen`:"Wägung"}: ${k} kg${o?` · Ziel diese Woche ${o} kg (${d} kg, ${{"por encima":"darüber","por debajo, vas adelantado":"darunter, du bist voraus","justo en la curva":"genau auf der Kurve"}[p]})`:""}.`],
  [new RegExp(`^Esta semana no te has pesado\\. La última: (\\S+) kg el ${DR} ([\\d/]+)(?: \\(objetivo ese día (\\S+) kg\\))?\\.$`),(m,k,d,f,o)=>`Diese Woche hast du dich nicht gewogen. Letzte Wägung: ${k} kg am ${D3[d]} ${dmDe(f)}${o?` (Ziel an dem Tag ${o} kg)`:""}`.replace(/\.?$/,".")],
  [/^Todavía no hay pesadas\.$/,"Noch keine Wägungen."],
  [/^Meta: (\S+) kg el ([\d/]+)\. La curva pide (\S+) kg el domingo que viene \((\S+) kg\/semana\)\.$/,(m,a,f,b,c)=>`Ziel: ${a} kg am ${dmDe(f)} Laut Kurve ${b} kg am nächsten Sonntag (${c} kg/Woche).`],
  [/^Ritmo reciente \((\d+) pesadas en (\d+) días\): (\S+) kg\/semana; el máximo sano es (\S+)\.$/,"Aktuelles Tempo ($1 Wägungen in $2 Tagen): $3 kg/Woche; gesund sind höchstens $4."],
  [/^Aún no hay pesadas suficientes para medir el ritmo \(hacen falta 3 en 10 días o más\)\.$/,"Noch nicht genug Wägungen, um das Tempo zu messen (nötig sind 3 in mindestens 10 Tagen)."],
  [/^Potencia\/peso: (\S+) W\/kg \(FTP (\d+) W(?: del ([\d/]+))?, (\S+) kg\)\.(?: Con (\S+) kg y el mismo FTP: (\S+) W\/kg\.)?$/,(m,w,f,d,k,g,x)=>`Leistung/Gewicht: ${w} W/kg (FTP ${f} W${d?` vom ${dmDe(d)}`:""}, ${k} kg).${g?` Mit ${g} kg und derselben FTP: ${x} W/kg.`:""}`],
  [/^Para ver bien la tendencia, pésate al menos 2 veces por semana \(por ejemplo, martes y viernes al levantarte\)\.$/,"Damit der Trend gut sichtbar wird, wieg dich mindestens 2-mal pro Woche (zum Beispiel dienstags und freitags nach dem Aufstehen)."],
  [/^Hechas (\d+) de (\d+) sesiones(?: \((\d+) parcial(?:es)?\))? · (.+) de (.+) planificadas \((\d+) %\)\.$/,(m,a,b,p,h,g,q)=>`${a} von ${b} Einheiten erledigt${p?` (${p} teilweise)`:""} · ${h} von ${g} geplant (${q} %).`],
  [new RegExp(`^(🟡|✅|❌) ${DR} (.+?)( \\(clave\\))?: (?:(no hecha)|([\\dh ′]+?)(?: de ([\\dh ′]+) \\((\\d+) %\\))?(?:, el ${DR})?)$`),(m,i,d,n,k,no,a,b,q,o)=>`${i} ${D3[d]} ${planT(n)}${k?" (Schlüsseleinheit)":""}: ${no?"nicht gemacht":`${a}${b?` von ${b} (${q} %)`:""}${o?`, am ${D3[o]}`:""}`}`],
  [new RegExp(`^➕ ${DR} (.+): ([\\dh ′]+) \\(fuera del plan\\)$`),(m,d,n,h)=>`➕ ${D3[d]} ${n}: ${h} (außerhalb des Plans)`],
  [/^No había plan esta semana\.(?: Hiciste (\d+) actividades, (.+)\.)?$/,(m,n,h)=>`Diese Woche gab es keinen Plan.${n?` Du hast ${n} Aktivitäten gemacht, ${h}.`:""}`],
  [/^Carga (?:Garmin )?(\d+)(?: \(media de las 3 semanas anteriores (\d+), (\S+) %\))?(?: · TSS bici (\d+))?\.$/,(m,c,a,q,t)=>`Belastung ${c}${a?` (Schnitt der letzten 3 Wochen ${a}, ${q} %)`:""}${t?` · TSS Rad ${t}`:""}.`],
  [/^Recuperación \(media de (\d+) noches\): (.+)\.$/,(m,n,r)=>`Erholung (Schnitt aus ${n} Nächten): ${r.replace("nota de sueño","Schlafwert").replace("sueño","Schlaf")}.`],
  [/^Bici en el mes: (.+) de (\d+) h \(al día de hoy tocarían (.+)\)\.$/,"Rad in diesem Monat: $1 von $2 h (bis heute wären $3 fällig)."],
  [/^(\d+) sesiones, (.+?)\.(?: Clave: (.+)\.)?$/,(m,n,h,k)=>`${n} Einheiten, ${h}.${k?` Schlüsseleinheiten: ${k.split(", ").map(x=>{const y=new RegExp(`^${DR} (.+)$`).exec(x);return y?`${D3[y[1]]} ${planT(y[2])}`:x}).join(", ")}.`:""}`],
  // Avisos
  [/^Bajas (\S+) kg\/semana, más de (\S+): riesgo de perder músculo\. Come algo más, sobre todo proteína, los días de entreno\.$/,"Du verlierst $1 kg/Woche, mehr als $2: Gefahr, Muskeln abzubauen. Iss an Trainingstagen etwas mehr, vor allem Eiweiß."],
  [/^(\d+) semanas sin bajar \((\S+) kg\/semana\)\. Revisa lo que comes entre semana o pide ajustar el plan\.$/,"$1 Wochen ohne Abnahme ($2 kg/Woche). Prüf, was du unter der Woche isst, oder lass den Plan anpassen."],
  [/^Te saltaste (?:una sesión clave|(\d+) sesiones clave): (.+)\.$/,(m,n,l)=>`Du hast ${n?`${n} Schlüsseleinheiten`:"eine Schlüsseleinheit"} ausgelassen: ${l.split(", ").map(planT).join(", ")}.`],
  [/^La carga sube un (\d+) % sobre tu media: vigila el sueño y la fatiga\.$/,"Die Belastung liegt $1 % über deinem Schnitt: Achte auf Schlaf und Ermüdung."],
  [/^Vas (.+) por detrás en horas de bici del mes\.$/,"Du liegst bei den Radstunden des Monats $1 zurück."]
];
function reportT(text){
  if(lang!=="de"||!text)return text;
  return String(text).split("\n").map(line=>{
    const [,mark,rest]=/^(⚠️ )?([\s\S]*)$/.exec(line);
    for(const [re,to] of REPORT_DE)if(re.test(rest))return (mark||"")+rest.replace(re,to);
    return line;
  }).join("\n");
}

// ---- Textos fijos de index.html: la primera vez (antes de que app.js pinte nada) se apunta el español de cada nodo y
// atributo; después se pone en el idioma elegido.
let fixedTexts=null;
function collectFixed(){
  fixedTexts=[];
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  for(let n=walk.nextNode();n;n=walk.nextNode()){
    if(n.parentElement.closest("script, style, .idioma"))continue;
    const key=n.data.trim(); if(!key||!Object.hasOwn(DE,key))continue;
    const [,pre,,post]=/^(\s*)([\s\S]*?)(\s*)$/.exec(n.data);
    fixedTexts.push(()=>{n.data=pre+tr(key)+post});
  }
  document.body.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el=>["placeholder","aria-label","title"].forEach(a=>{
    const key=el.getAttribute(a); if(key&&Object.hasOwn(DE,key))fixedTexts.push(()=>el.setAttribute(a,tr(key)));
  }));
}
function traducirEstatico(){
  if(!fixedTexts)collectFixed();
  fixedTexts.forEach(f=>f());
  document.documentElement.lang=lang;
  document.querySelectorAll(".idioma").forEach(g=>{g.dataset.actual=lang;
    g.querySelectorAll("[data-idioma]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.idioma===lang)))});
}
// Banderas ES / DE (una pareja en la entrada y otra en la cabecera). onChange vuelve a pintar la web.
function enlazarIdioma(onChange){
  document.querySelectorAll(".idioma [data-idioma]").forEach(b=>b.onclick=()=>{
    if(b.dataset.idioma===lang)return;
    lang=b.dataset.idioma;
    try{localStorage.setItem(LANG_KEY,lang)}catch(e){}
    if(document.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.startViewTransition(onChange);
    else onChange();
  });
}
traducirEstatico();
