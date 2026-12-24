/** Words only the Studio layout uses; the rest come from ../i18n */
import type { LangCode } from '../i18n';

const LANGS: readonly LangCode[] = ['en', 'hr', 'de', 'sl', 'pl', 'es', 'fr'];

// prettier-ignore
const STRINGS = {
	overview:   ['Overview', 'Pregled', 'Übersicht', 'Pregled', 'Przegląd', 'Resumen', 'Aperçu'],
	climate:    ['Climate', 'Klima', 'Klima', 'Klima', 'Klimat', 'Clima', 'Climat'],
	charging:   ['Charging', 'Punjenje', 'Laden', 'Polnjenje', 'Ładowanie', 'Carga', 'Charge'],
	doors:      ['Doors', 'Vrata', 'Türen', 'Vrata', 'Drzwi', 'Puertas', 'Portes'],
	driving:    ['Driving', 'Vožnja', 'Fahrt', 'Vožnja', 'Jazda', 'Viaje', 'Conduite'],
	map:        ['Map', 'Karta', 'Karte', 'Zemljevid', 'Mapa', 'Mapa', 'Carte'],
	service:    ['Service', 'Servis', 'Service', 'Servis', 'Serwis', 'Servicio', 'Entretien'],
	views:      ['Views', 'Prikazi', 'Ansichten', 'Pogledi', 'Widoki', 'Vistas', 'Vues'],
	paint:      ['Paint', 'Boja', 'Farbe', 'Barva', 'Kolor', 'Color', 'Couleur'],
	day:        ['Day light', 'Dnevno svjetlo', 'Tageslicht', 'Dnevna svetloba', 'Światło dzienne', 'Luz de día', 'Lumière du jour'],
	night:      ['Night light', 'Noćno svjetlo', 'Nachtlicht', 'Nočna svetloba', 'Światło nocne', 'Luz de noche', 'Lumière de nuit'],
	setup:      ['Layout and setup', 'Izgled i postavke', 'Ansicht einrichten', 'Videz in nastavitve', 'Wygląd i ustawienia', 'Diseño y ajustes', 'Apparence et réglages'],
	not_charging: ['Not charging', 'Ne puni se', 'Lädt nicht', 'Se ne polni', 'Nie ładuje się', 'No está cargando', 'Ne charge pas'],
	charging_until: ['Charging, done at {x}', 'Puni se, gotov u {x}', 'Lädt, fertig um {x}', 'Se polni, končano ob {x}', 'Ładuje się, gotowe o {x}', 'Cargando, listo a las {x}', 'En charge, prêt à {x}'],
	total:      ['total', 'ukupno', 'gesamt', 'skupaj', 'łącznie', 'total', 'au total'],
	battery:    ['battery', 'baterija', 'Batterie', 'baterija', 'bateria', 'batería', 'batterie'],
	per100:     ['per 100 km', 'na 100 km', 'pro 100 km', 'na 100 km', 'na 100 km', 'por 100 km', 'aux 100 km'],
	days_to:    ['days to\nservice', 'dana do\nservisa', 'Tage bis\nService', 'dni do\nservisa', 'dni do\nserwisu', 'días para\nel servicio', 'jours avant\nentretien'],
	to_service: ['to service', 'do servisa', 'bis Service', 'do servisa', 'do serwisu', 'para el servicio', 'avant entretien'],
	on_battery: ['{x} on electricity', '{x} na struju', '{x} elektrisch', '{x} na elektriko', '{x} na prądzie', '{x} en eléctrico', '{x} en électrique'],
	on_fuel:    ['{x} on fuel', '{x} na gorivo', '{x} mit Kraftstoff', '{x} na gorivo', '{x} na paliwie', '{x} con combustible', '{x} en carburant'],
	clim_on:    ['Climate is on', 'Klima radi', 'Klima läuft', 'Klima deluje', 'Klimatyzacja działa', 'Clima encendido', 'La clim tourne'],
	clim_off:   ['Climate is off', 'Klima je isključena', 'Klima ist aus', 'Klima je izklopljena', 'Klimatyzacja wyłączona', 'Clima apagado', 'La clim est éteinte'],
	cabin:      ['Cabin {x}', 'U kabini {x}', 'Innenraum {x}', 'V kabini {x}', 'W kabinie {x}', 'Habitáculo {x}', 'Habitacle {x}'],
	humidity:   [' and {x} % humidity', ' i {x} % vlage', ' und {x} % Feuchte', ' in {x} % vlage', ' i {x} % wilgotności', ' y {x} % de humedad', ' et {x} % d’humidité'],
	outside:    ['outside {x}', 'vani {x}', 'außen {x}', 'zunaj {x}', 'na zewnątrz {x}', 'fuera {x}', 'dehors {x}'],
	target:     ['Target temperature', 'Ciljana temperatura', 'Zieltemperatur', 'Ciljna temperatura', 'Temperatura docelowa', 'Temperatura objetivo', 'Température cible'],
	heating:    ['Heating', 'Grijanje', 'Heizung', 'Gretje', 'Grzanie', 'Calefacción', 'Chauffage'],
	venting:    ['Ventilation', 'Ventilacija', 'Lüftung', 'Prezračevanje', 'Wentylacja', 'Ventilación', 'Ventilation'],
	until:      ['{x} % at {y}', 'Do {x} % u {y}', '{x} % um {y}', 'Do {x} % ob {y}', '{x} % o {y}', '{x} % a las {y}', '{x} % à {y}'],
	stopped:    ['Charging is stopped', 'Punjenje je zaustavljeno', 'Laden ist gestoppt', 'Polnjenje je ustavljeno', 'Ładowanie zatrzymane', 'Carga detenida', 'Charge arrêtée'],
	left:       ['{x} left', 'Još {x}', 'Noch {x}', 'Še {x}', 'Jeszcze {x}', 'Quedan {x}', 'Encore {x}'],
	about:      [', about {x} kWh', ', oko {x} kWh', ', etwa {x} kWh', ', približno {x} kWh', ', około {x} kWh', ', unos {x} kWh', ', environ {x} kWh'],
	stop:       ['Stop charging', 'Zaustavi punjenje', 'Laden stoppen', 'Ustavi polnjenje', 'Zatrzymaj ładowanie', 'Detener la carga', 'Arrêter la charge'],
	resume:     ['Start charging', 'Nastavi punjenje', 'Laden starten', 'Začni polnjenje', 'Rozpocznij ładowanie', 'Iniciar la carga', 'Lancer la charge'],
	current:    ['Current and voltage', 'Struja i napon', 'Strom und Spannung', 'Tok in napetost', 'Prąd i napięcie', 'Corriente y tensión', 'Courant et tension'],
	from_to:    ['From, to', 'Od, do', 'Von, bis', 'Od, do', 'Od, do', 'Desde, hasta', 'De, à'],
	all_closed: ['Everything is closed', 'Sve je zatvoreno', 'Alles ist geschlossen', 'Vse je zaprto', 'Wszystko zamknięte', 'Todo está cerrado', 'Tout est fermé'],
	open_n:     ['Open in {x} places', 'Otvoreno na {x} mjesta', 'An {x} Stellen offen', 'Odprto na {x} mestih', 'Otwarte w {x} miejscach', 'Abierto en {x} sitios', 'Ouvert à {x} endroits'],
	tyres_ok:   ['Tire pressure is fine.', 'Tlak u gumama je uredan.', 'Reifendruck ist in Ordnung.', 'Tlak v gumah je v redu.', 'Ciśnienie w oponach w normie.', 'La presión es correcta.', 'La pression est correcte.'],
	tap_hint:   ['Tap a part of the car for details.', 'Dodirni dio auta za detalje.', 'Teil des Autos antippen für Details.', 'Dotakni se dela avta za podrobnosti.', 'Dotknij części auta, by zobaczyć szczegóły.', 'Toca una parte del coche para ver detalles.', 'Touchez une partie pour les détails.'],
	tyre_fl:    ['Front left', 'Prednja lijeva', 'Vorne links', 'Sprednja leva', 'Przednia lewa', 'Delantera izq.', 'Avant gauche'],
	tyre_fr:    ['Front right', 'Prednja desna', 'Vorne rechts', 'Sprednja desna', 'Przednia prawa', 'Delantera der.', 'Avant droit'],
	tyre_rl:    ['Rear left', 'Stražnja lijeva', 'Hinten links', 'Zadnja leva', 'Tylna lewa', 'Trasera izq.', 'Arrière gauche'],
	tyre_rr:    ['Rear right', 'Stražnja desna', 'Hinten rechts', 'Zadnja desna', 'Tylna prawa', 'Trasera der.', 'Arrière droit'],
	split:      ['{x} % of distance on electricity', '{x} % kilometara na struju', '{x} % der Strecke elektrisch', '{x} % poti na elektriko', '{x} % trasy na prądzie', '{x} % del trayecto en eléctrico', '{x} % du trajet en électrique'],
	total_x:    ['{x} in total', 'Ukupno {x}', 'Gesamt {x}', 'Skupaj {x}', 'Łącznie {x}', 'Total {x}', 'Total {x}'],
	average_x:  ['average {x}', 'prosječno {x}', 'im Schnitt {x}', 'povprečno {x}', 'średnio {x}', 'media {x}', 'moyenne {x}'],
	electricity: ['Electricity', 'Struja', 'Strom', 'Elektrika', 'Prąd', 'Electricidad', 'Électricité'],
	average:    ['Average', 'Prosjek', 'Schnitt', 'Povprečje', 'Średnia', 'Media', 'Moyenne'],
	trip:       ['Trip {x}', 'Putomjer {x}', 'Tageskilometer {x}', 'Števec {x}', 'Licznik {x}', 'Parcial {x}', 'Trajet {x}'],
	parked:     ['Parked', 'Parkiran', 'Geparkt', 'Parkiran', 'Zaparkowany', 'Aparcado', 'Garé'],
	navigate:   ['Navigate to the car', 'Navigiraj do auta', 'Zum Auto navigieren', 'Navigiraj do avta', 'Nawiguj do auta', 'Ir al coche', 'Aller à la voiture'],
	find:       ['Find the car', 'Pronađi auto', 'Auto finden', 'Poišči avto', 'Znajdź auto', 'Encontrar el coche', 'Trouver la voiture'],
	brake_on:   ['Engaged', 'Zategnuta', 'Angezogen', 'Zategnjena', 'Zaciągnięty', 'Puesto', 'Serré'],
	brake_off:  ['Released', 'Otpuštena', 'Gelöst', 'Sproščena', 'Zwolniony', 'Suelto', 'Desserré'],
	fine:       ['Everything is fine', 'Sve je u redu', 'Alles in Ordnung', 'Vse je v redu', 'Wszystko w porządku', 'Todo está bien', 'Tout va bien'],
	service_in: ['Service in {x}', 'Servis za {x}', 'Service in {x}', 'Servis čez {x}', 'Serwis za {x}', 'Servicio en {x}', 'Entretien dans {x}'],
	or_first:   ['{x} or {y}, whichever comes first', '{x} ili {y}, što prije dođe', '{x} oder {y}, je nachdem, was zuerst kommt', '{x} ali {y}, kar bo prej', '{x} lub {y}, co nastąpi wcześniej', '{x} o {y}, lo que llegue antes', '{x} ou {y}, au premier terme'],
	oil:        ['Oil', 'Ulje', 'Öl', 'Olje', 'Olej', 'Aceite', 'Huile'],
	volt:       ['12 V voltage', 'Napon 12 V', '12-V-Spannung', 'Napetost 12 V', 'Napięcie 12 V', 'Tensión 12 V', 'Tension 12 V'],
	rpm:        ['rpm', 'o/min', 'U/min', 'vrt/min', 'obr./min', 'rpm', 'tr/min'],
	coolant:    ['Coolant', 'Rashladna tekućina', 'Kühlmittel', 'Hladilna tekočina', 'Płyn chłodzący', 'Refrigerante', 'Liquide de refroid.'],
	odometer:   ['Odometer', 'Ukupno prijeđeno', 'Kilometerstand', 'Skupaj prevoženo', 'Przebieg', 'Kilometraje', 'Kilométrage'],
	ventilate:  ['Ventilate', 'Provjetri', 'Lüften', 'Prezrači', 'Wietrz', 'Ventilar', 'Aérer'],
	sent:       ['Sent to the car', 'Poslano autu', 'Ans Auto gesendet', 'Poslano avtu', 'Wysłano do auta', 'Enviado al coche', 'Envoyé à la voiture']
} as const satisfies Record<string, readonly [string, string, string, string, string, string, string]>;

export type StudioKey = keyof typeof STRINGS;

export function studioTranslator(lang: LangCode) {
	const i = Math.max(0, LANGS.indexOf(lang));
	return (key: StudioKey, x: string | number = '', y: string | number = '') =>
		STRINGS[key][i].replace('{x}', String(x)).replace('{y}', String(y));
}
