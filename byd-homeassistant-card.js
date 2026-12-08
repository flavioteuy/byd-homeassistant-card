/* Mi BYD Card para Home Assistant
 * Version modificada de BYD 3D Card v1.0.25 (https://github.com/moshiko2312/BYD-CARD)
 * para usar entidades propias. Se conserva la licencia original:
 *
 * MIT License
 *
 * Copyright (c) 2026 moshiko2312
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

const CARD_TYPE = "mi-byd-card";
const CARD_NAME = "Mi BYD Card";
const CARD_VERSION = "1.4.1";
const DEFAULT_ASSET_BASE_PATH = (() => {
  try {
    const base = new URL(".", import.meta.url).pathname;
    return base.replace(/\/$/, "") || "/local/mi-byd-card";
  } catch (_err) {
    return "/local/mi-byd-card";
  }
})();
const DEFAULT_IMAGE_BASE_PATH = DEFAULT_ASSET_BASE_PATH;
const LEGACY_IMAGE_BASE_PATHS = new Set(["/local/byd-card/pic", `${DEFAULT_ASSET_BASE_PATH}/pic`]);

const PROFILE_IMAGES = {

  atto3Evo:
    "data:image/svg+xml;utf8," +
    encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520">
  <defs>
    <linearGradient id="bg" x1="0" x2="1">
      <stop offset="0%" stop-color="#26384a"/>
      <stop offset="100%" stop-color="#0f141d"/>
    </linearGradient>
    <linearGradient id="car" x1="0" x2="1">
      <stop offset="0%" stop-color="#f7fbff"/>
      <stop offset="60%" stop-color="#cfd9e5"/>
      <stop offset="100%" stop-color="#9caab8"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="520" fill="url(#bg)"/>
  <ellipse cx="600" cy="425" rx="430" ry="50" fill="rgba(0,0,0,0.38)"/>
  <path d="M170 323c21-57 78-108 146-130l160-50c42-14 86-16 130-7l219 41c58 11 110 42 148 88l63 75-18 35H128l42-52z" fill="url(#car)"/>
  <path d="M298 262l155-71c30-13 63-15 95-9l194 31c35 6 68 23 94 48l49 46H283l15-45z" fill="#1d2a37"/>
  <path d="M382 275h453c14 0 25 11 25 24v7H358v-6c0-14 11-25 24-25z" fill="#2a3a4d"/>
  <circle cx="360" cy="379" r="74" fill="#111822"/>
  <circle cx="360" cy="379" r="41" fill="#8ea0b3"/>
  <circle cx="849" cy="379" r="74" fill="#111822"/>
  <circle cx="849" cy="379" r="41" fill="#8ea0b3"/>
  <rect x="253" y="331" width="104" height="20" rx="10" fill="#d7e8f8"/>
  <rect x="858" y="331" width="90" height="20" rx="10" fill="#d7e8f8"/>
  <text x="74" y="92" fill="#ecf5ff" font-size="48" font-family="ui-sans-serif,Arial" font-weight="700">BYD ATTO 3 Evo</text>
</svg>
`),
  atto3:
    "data:image/svg+xml;utf8," +
    encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520">
  <defs>
    <linearGradient id="bg" x1="0" x2="1">
      <stop offset="0%" stop-color="#26384a"/>
      <stop offset="100%" stop-color="#0f141d"/>
    </linearGradient>
    <linearGradient id="car" x1="0" x2="1">
      <stop offset="0%" stop-color="#f7fbff"/>
      <stop offset="60%" stop-color="#cfd9e5"/>
      <stop offset="100%" stop-color="#9caab8"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="520" fill="url(#bg)"/>
  <ellipse cx="600" cy="425" rx="430" ry="50" fill="rgba(0,0,0,0.38)"/>
  <path d="M170 323c21-57 78-108 146-130l160-50c42-14 86-16 130-7l219 41c58 11 110 42 148 88l63 75-18 35H128l42-52z" fill="url(#car)"/>
  <path d="M298 262l155-71c30-13 63-15 95-9l194 31c35 6 68 23 94 48l49 46H283l15-45z" fill="#1d2a37"/>
  <path d="M382 275h453c14 0 25 11 25 24v7H358v-6c0-14 11-25 24-25z" fill="#2a3a4d"/>
  <circle cx="360" cy="379" r="74" fill="#111822"/>
  <circle cx="360" cy="379" r="41" fill="#8ea0b3"/>
  <circle cx="849" cy="379" r="74" fill="#111822"/>
  <circle cx="849" cy="379" r="41" fill="#8ea0b3"/>
  <rect x="253" y="331" width="104" height="20" rx="10" fill="#d7e8f8"/>
  <rect x="858" y="331" width="90" height="20" rx="10" fill="#d7e8f8"/>
  <text x="74" y="92" fill="#ecf5ff" font-size="48" font-family="ui-sans-serif,Arial" font-weight="700">BYD ATTO 3</text>
</svg>
`),
  seal:
    "data:image/svg+xml;utf8," +
    encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520">
  <defs>
    <linearGradient id="bg2" x1="0" x2="1">
      <stop offset="0%" stop-color="#1f2a3a"/>
      <stop offset="100%" stop-color="#0f1118"/>
    </linearGradient>
    <linearGradient id="car2" x1="0" x2="1">
      <stop offset="0%" stop-color="#72dbff"/>
      <stop offset="100%" stop-color="#2398d0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="520" fill="url(#bg2)"/>
  <ellipse cx="600" cy="426" rx="420" ry="46" fill="rgba(0,0,0,0.35)"/>
  <path d="M160 338c34-61 103-108 179-123l149-28c44-8 88-6 131 8l165 52c50 16 96 45 132 86l43 48-14 17H143l17-60z" fill="url(#car2)"/>
  <path d="M315 279l138-51c38-14 80-15 118-3l182 55c29 9 56 24 77 45H287z" fill="#0d2130"/>
  <circle cx="350" cy="381" r="70" fill="#101720"/>
  <circle cx="350" cy="381" r="38" fill="#95a2b1"/>
  <circle cx="848" cy="381" r="70" fill="#101720"/>
  <circle cx="848" cy="381" r="38" fill="#95a2b1"/>
  <text x="74" y="92" fill="#e7f8ff" font-size="48" font-family="ui-sans-serif,Arial" font-weight="700">BYD SEAL</text>
</svg>
`),
  dolphin:
    "data:image/svg+xml;utf8," +
    encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520">
  <defs>
    <linearGradient id="bg3" x1="0" x2="1">
      <stop offset="0%" stop-color="#283b47"/>
      <stop offset="100%" stop-color="#0e151f"/>
    </linearGradient>
    <linearGradient id="car3" x1="0" x2="1">
      <stop offset="0%" stop-color="#f8fafd"/>
      <stop offset="100%" stop-color="#c3d3de"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="520" fill="url(#bg3)"/>
  <ellipse cx="600" cy="430" rx="402" ry="44" fill="rgba(0,0,0,0.35)"/>
  <path d="M185 333c26-56 84-103 151-122l159-41c42-10 86-9 127 4l164 49c53 16 101 47 136 89l42 50H170l15-29z" fill="url(#car3)"/>
  <path d="M332 273l128-44c36-12 75-12 111 1l184 64c23 8 44 20 61 36H299z" fill="#1e2f3f"/>
  <circle cx="355" cy="384" r="67" fill="#111a25"/>
  <circle cx="355" cy="384" r="36" fill="#9dabba"/>
  <circle cx="846" cy="384" r="67" fill="#111a25"/>
  <circle cx="846" cy="384" r="36" fill="#9dabba"/>
  <text x="74" y="92" fill="#f2fbff" font-size="48" font-family="ui-sans-serif,Arial" font-weight="700">BYD DOLPHIN</text>
</svg>
`),
  sealion7:
    "data:image/svg+xml;utf8," +
    encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520">
  <defs>
    <linearGradient id="bg4" x1="0" x2="1">
      <stop offset="0%" stop-color="#313540"/>
      <stop offset="100%" stop-color="#0d1016"/>
    </linearGradient>
    <linearGradient id="car4" x1="0" x2="1">
      <stop offset="0%" stop-color="#d5dae2"/>
      <stop offset="100%" stop-color="#a8b5c4"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="520" fill="url(#bg4)"/>
  <ellipse cx="600" cy="430" rx="444" ry="49" fill="rgba(0,0,0,0.42)"/>
  <path d="M155 341c24-66 89-116 170-132l182-34c43-8 86-6 128 6l187 55c55 16 103 49 137 94l31 43H139l16-32z" fill="url(#car4)"/>
  <path d="M327 275l133-45c44-15 93-14 136 4l180 72c19 8 36 19 49 33H290z" fill="#253140"/>
  <circle cx="345" cy="386" r="72" fill="#131c26"/>
  <circle cx="345" cy="386" r="39" fill="#8f9eae"/>
  <circle cx="860" cy="386" r="72" fill="#131c26"/>
  <circle cx="860" cy="386" r="39" fill="#8f9eae"/>
  <text x="74" y="92" fill="#ecf4ff" font-size="48" font-family="ui-sans-serif,Arial" font-weight="700">BYD SEALION 7</text>
</svg>
`),
};

PROFILE_IMAGES.e2 = PROFILE_IMAGES.dolphin.replace(encodeURIComponent("BYD DOLPHIN"), "");

const VEHICLE_PROFILES = {
  e2: {
    label: "BYD e2",
    image: PROFILE_IMAGES.e2,
    icon: "mdi:car-electric",
  },
  atto3: {
    label: "BYD ATTO 3",
    image: PROFILE_IMAGES.atto3,
    icon: "mdi:car-electric",
  },
  atto3Evo: {
    label: "BYD ATTO 3 Evo",
    image: PROFILE_IMAGES.atto3Evo,
    icon: "mdi:car-electric",
  },
  seal: {
    label: "BYD SEAL",
    image: PROFILE_IMAGES.seal,
    icon: "mdi:car-sports",
  },
  dolphin: {
    label: "BYD DOLPHIN",
    image: PROFILE_IMAGES.dolphin,
    icon: "mdi:car-electric-outline",
  },
  sealion7: {
    label: "BYD SEALION 7",
    image: PROFILE_IMAGES.sealion7,
    icon: "mdi:car-estate",
  },
  atto2: {
    label: "BYD ATTO 2",
    image: PROFILE_IMAGES.atto3,
    icon: "mdi:car-electric",
  },
  seal5: {
    label: "BYD SEAL 5",
    image: PROFILE_IMAGES.seal,
    icon: "mdi:car-sports",
  },
  dolphin_surf: {
    label: "BYD DOLPHIN SURF",
    image: PROFILE_IMAGES.dolphin,
    icon: "mdi:car-electric-outline",
  },
  tang: {
    label: "BYD TANG",
    image: PROFILE_IMAGES.sealion7,
    icon: "mdi:car-estate",
  },
};

const PROFILE_DEFAULTS = {
  e2: { title: "BYD e2" },
  atto3: { title: "BYD ATTO 3" },
  atto3Evo: { title: "BYD ATTO 3 Evo" },
  seal: { title: "BYD SEAL" },
  dolphin: { title: "BYD DOLPHIN" },
  sealion7: { title: "BYD SEALION 7" },
  atto2: { title: "BYD ATTO 2" },
  seal5: { title: "BYD SEAL 5" },
  dolphin_surf: { title: "BYD DOLPHIN SURF" },
  tang: { title: "BYD TANG" },
};

const HYBRID_PROFILE_KEYS = new Set(["tang", "seal5"]);

const ENTITY_HINTS = {
  battery: {
    domains: ["sensor"],
    suffixes: [
      "elec_percent",
      "battery_level",
      "livello_batteria",
      "ladezustand",
      "nivel_de_bateria",
      "niveau_de_batterie",
    ],
  },
  fuel: {
    domains: ["sensor"],
    suffixes: [
      "oil_percent",
      "oil_percentage",
      "fuel_level",
      "fuel_percent",
      "fuel_percentage",
      "oil_level",
      "livello_carburante",
      "kraftstofffullstand",
      "kraftstoffstand",
      "nivel_de_combustible",
      "niveau_de_carburant",
    ],
  },
  fuel_range: {
    domains: ["sensor"],
    suffixes: [
      "oil_endurance",
      "fuel_endurance",
      "fuel_range",
      "autonomia_carburante",
      "restreichweite_kraftstoff",
      "rango_de_combustible",
      "autonomie_carburant",
    ],
  },
  range: {
    domains: ["sensor"],
    suffixes: [
      "range",
      "endurance_mileage",
      "endurance_mileage_v2",
      "autonomia",
      "autonomia_v2",
      "autonomia_ev",
      "reichweite",
      "reichweite_v2",
      "autonomie",
    ],
  },
  charging: {
    domains: ["binary_sensor", "sensor"],
    suffixes: [
      "charging",
      "is_charging",
      "in_carica",
      "stato_di_ricarica",
      "stato_di_carica",
      "laden",
      "cargando",
      "chargement",
    ],
  },
  charging_energy: {
    domains: ["sensor"],
    suffixes: [
      "charging_energy",
      "charge_energy",
      "total_charging_energy",
      "charged_energy",
      "total_charged_energy",
      "charging_kwh",
      "charge_added",
      "session_energy",
      "energia_di_ricarica",
      "energia_caricata",
      "energia_totale",
      "ladeenergie",
      "geladene_energie",
      "energia_de_carga",
      "energie_de_charge",
    ],
  },
  charging_type: {
    domains: ["sensor", "binary_sensor", "select"],
    suffixes: [
      "charging_type",
      "charge_type",
      "charger_type",
      "charging_mode",
      "charge_mode",
      "fast_charging",
      "dc_charging",
      "ac_charging",
      "tipo_di_ricarica",
      "tipo_ricarica",
      "ladetyp",
      "lademodus",
      "tipo_de_carga",
      "type_de_charge",
    ],
  },
  battery_power: {
    domains: ["sensor"],
    suffixes: [
      "battery_power",
      "total_power",
      "potenza_totale",
      "potenza_batteria",
      "batterieleistung",
      "gesamtleistung",
      "potencia_de_la_bateria",
      "potencia_total",
      "puissance_de_la_batterie",
      "puissance_totale",
    ],
  },
  climate: {
    domains: ["climate", "switch"],
    suffixes: [
      "climate",
      "a_c_on",
      "car_on",
      "climatizzazione",
      "climatizzatore_acceso",
      "klima",
      "klimaanlage_an",
      "climat",
      "climatisation_allumee",
    ],
  },
  ac_switch: {
    domains: ["switch"],
    suffixes: [
      "a_c_on",
      "climate",
      "car_on",
      "climatizzatore_acceso",
      "climatizzazione",
      "klimaanlage_an",
      "klima",
      "ac_encendido",
      "climatisation_allumee",
    ],
  },
  battery_heat: {
    domains: ["binary_sensor", "switch"],
    suffixes: [
      "battery_heat",
      "battery_heat_state",
      "riscaldamento_batteria",
      "batterievorkonditionierung",
      "batterieheizung",
      "calefaccion_por_bateria",
      "chauffage_de_la_batterie",
    ],
  },
  cabin_temp: {
    domains: ["sensor"],
    suffixes: [
      "cabin_temperature",
      "temp_in_car",
      "temperatura_abitacolo",
      "innenraumtemperatur",
      "temperatura_de_la_cabina",
      "temperature_de_la_cabine",
    ],
  },
  exterior_temp: {
    domains: ["sensor"],
    suffixes: [
      "exterior_temperature",
      "temp_out_car",
      "temperatura_esterna",
      "auentemperatur",
      "aussentemperatur",
      "temperatura_exterior",
      "temperature_exterieure",
    ],
  },
  doors: {
    domains: ["binary_sensor"],
    suffixes: [
      "doors",
      "is_any_door_open",
      "porte",
      "turen_offen",
      "tueren_offen",
      "puertas_abiertas",
      "portes_ouvertes",
    ],
  },
  windows: {
    domains: ["binary_sensor"],
    suffixes: [
      "windows",
      "is_any_window_open",
      "finestrini",
      "fenster_offen",
      "ventanas_abiertas",
      "fenetres_ouvertes",
    ],
  },
  speed: {
    domains: ["sensor"],
    suffixes: [
      "speed",
      "velocita",
      "geschwindigkeit",
      "velocidad",
      "vitesse",
    ],
  },
  odometer: {
    domains: ["sensor"],
    suffixes: [
      "odometer",
      "total_mileage",
      "total_mileage_v2",
      "contachilometri",
      "contachilometri_v2",
      "kilometerzahler",
      "kilometerzaehler",
      "cuentakilometros",
      "odometre",
    ],
  },
  lock: {
    domains: ["lock", "binary_sensor"],
    suffixes: [
      "lock",
      "serratura",
      "bloccato",
      "is_locked",
      "abschliessen",
      "verriegelt",
      "cerrar",
      "bloqueado",
      "verrouillage",
      "verrouille",
    ],
  },
  online: {
    domains: ["binary_sensor", "sensor"],
    suffixes: [
      "online",
      "is_online",
      "en_linea",
      "en_ligne",
    ],
  },
  tire_fl: {
    domains: ["sensor"],
    suffixes: [
      "front_left_tire_pressure",
      "left_front_tire_pressure",
      "pressione_pneumatico_anteriore_sinistro",
      "reifendruck_vorne_links",
      "presion_neumatico_delantero_izquierdo",
      "pression_des_pneus_avant_gauche",
    ],
  },
  tire_fr: {
    domains: ["sensor"],
    suffixes: [
      "front_right_tire_pressure",
      "right_front_tire_pressure",
      "pressione_pneumatico_anteriore_destro",
      "reifendruck_vorne_rechts",
      "presion_neumatico_delantero_derecho",
      "pression_des_pneus_avant_droit",
    ],
  },
  tire_rl: {
    domains: ["sensor"],
    suffixes: [
      "rear_left_tire_pressure",
      "left_rear_tire_pressure",
      "pressione_pneumatico_posteriore_sinistro",
      "reifendruck_hinten_links",
      "presion_neumatico_trasero_izquierdo",
      "pression_pneu_arriere_gauche",
    ],
  },
  tire_rr: {
    domains: ["sensor"],
    suffixes: [
      "rear_right_tire_pressure",
      "right_rear_tire_pressure",
      "pressione_pneumatico_posteriore_destro",
      "reifendruck_hinten_rechts",
      "presion_neumatico_trasero_derecho",
      "pression_pneu_arriere_droit",
    ],
  },
  location: {
    domains: ["device_tracker"],
    suffixes: [
      "location",
      "posizione",
      "standort",
      "ubicacion",
      "emplacement",
    ],
  },
  flash_lights: {
    domains: ["button"],
    suffixes: [
      "flash_lights",
      "lampeggia_luci",
      "lichthupe",
      "luces_de_destello",
      "appels_de_phares",
    ],
  },
  find_car: {
    domains: ["button"],
    suffixes: [
      "find_car",
      "trova_auto",
      "auto_finden",
      "encontrar_auto",
      "trouver_une_voiture",
    ],
  },
  close_windows: {
    domains: ["button"],
    suffixes: [
      "close_windows",
      "chiudi_finestrini",
      "fenster_schlieen",
      "fenster_schliessen",
      "cerrar_ventanas",
      "fermer_les_fenetres",
    ],
  },
  trunk_lid: {
    domains: ["binary_sensor"],
    suffixes: [
      "trunk",
      "trunk_lid",
      "bagagliaio",
      "kofferraum",
      "maletero",
      "coffre",
    ],
  },
  open_trunk: {
    domains: ["button"],
    suffixes: [
      "open_trunk",
      "apri_bagagliaio",
      "kofferraum_offnen",
      "kofferraum_oeffnen",
      "abrir_maletero",
      "ouvrir_le_coffre",
    ],
  },
  close_trunk: {
    domains: ["button"],
    suffixes: [
      "close_trunk",
      "chiudi_bagagliaio",
      "kofferraum_schlieen",
      "kofferraum_schliessen",
      "cerrar_maletero",
      "fermer_le_coffre",
    ],
  },
  shutdown_vehicle: {
    domains: ["button"],
    suffixes: [
      "shutdown_vehicle",
      "spegni_veicolo",
      "fahrzeug_ausschalten",
      "apagar_vehiculo",
      "eteindre_le_vehicule",
    ],
  },
  driver_seat_heat: {
    domains: ["select"],
    suffixes: [
      "driver_seat_heat",
      "driver_seat_heating",
      "driver_seat_ventilation",
      "riscaldamento_sedile_conducente",
      "ventilazione_sedile_conducente",
      "sitzheizung_fahrer",
      "sitzbeluftung_fahrer",
      "calefaccion_del_asiento_del_conductor",
    ],
  },
  driver_seat_ventilation: {
    domains: ["select"],
    suffixes: [
      "driver_seat_ventilation",
      "ventilazione_sedile_conducente",
      "sitzbeluftung_fahrer",
      "sitzbelueftung_fahrer",
      "ventilacion_del_asiento_del_conductor",
      "ventilation_du_siege_conducteur",
    ],
  },
  passenger_seat_heat: {
    domains: ["select"],
    suffixes: [
      "passenger_seat_heat",
      "passenger_seat_heating",
      "passenger_seat_ventilation",
      "riscaldamento_sedile_passeggero",
      "ventilazione_sedile_passeggero",
      "sitzheizung_beifahrer",
      "sitzbeluftung_beifahrer",
      "calefaccion_del_asiento_del_pasajero",
    ],
  },
  passenger_seat_ventilation: {
    domains: ["select"],
    suffixes: [
      "passenger_seat_ventilation",
      "ventilazione_sedile_passeggero",
      "sitzbeluftung_beifahrer",
      "sitzbelueftung_beifahrer",
      "ventilacion_del_asiento_del_pasajero",
      "ventilation_du_siege_passager",
    ],
  },
  rear_left_seat_heat: {
    domains: ["select"],
    suffixes: [
      "rear_left_seat_heat",
      "rear_left_seat_heating",
      "riscaldamento_sedile_posteriore_sinistro",
      "sitzheizung_hinten_links",
    ],
  },
  rear_right_seat_heat: {
    domains: ["select"],
    suffixes: [
      "rear_right_seat_heat",
      "rear_right_seat_heating",
      "riscaldamento_sedile_posteriore_destro",
      "sitzheizung_hinten_rechts",
    ],
  },
  tirepressure_system: {
    domains: ["binary_sensor"],
    suffixes: [
      "tirepressure_system",
      "stato_tpms",
      "tpms_status",
      "estado_tpms",
      "etat_tpms",
    ],
  },
  rapid_tire_leak: {
    domains: ["binary_sensor"],
    suffixes: [
      "rapid_tire_leak",
      "perdita_rapida_pneumatico",
      "plotzlicher_druckverlust",
      "ploetzlicher_druckverlust",
      "fuga_rapida_de_neumaticos",
      "fuite_rapide_des_pneus",
    ],
  },
  left_front_tire_status: {
    domains: ["binary_sensor"],
    suffixes: [
      "left_front_tire_status",
      "stato_pneumatico_anteriore_sinistro",
      "status_reifen_vorne_links",
      "estado_neumatico_delantero_izquierdo",
      "etat_pneu_avant_gauche",
    ],
  },
  right_front_tire_status: {
    domains: ["binary_sensor"],
    suffixes: [
      "right_front_tire_status",
      "stato_pneumatico_anteriore_destro",
      "status_reifen_vorne_rechts",
      "estado_neumatico_delantero_derecho",
      "etat_pneu_avant_droit",
    ],
  },
  left_rear_tire_status: {
    domains: ["binary_sensor"],
    suffixes: [
      "left_rear_tire_status",
      "stato_pneumatico_posteriore_sinistro",
      "status_reifen_hinten_links",
      "estado_neumatico_trasero_izquierdo",
      "etat_pneu_arriere_gauche",
    ],
  },
  right_rear_tire_status: {
    domains: ["binary_sensor"],
    suffixes: [
      "right_rear_tire_status",
      "stato_pneumatico_posteriore_destro",
      "status_reifen_hinten_rechts",
      "estado_neumatico_trasero_derecho",
      "etat_pneu_arriere_droit",
    ],
  },
  abs_warning: {
    domains: ["binary_sensor"],
    suffixes: [
      "abs_warning",
      "avviso_abs",
      "abs_warnung",
      "advertencia_abs",
      "avertissement_abs",
    ],
  },
  braking_system: {
    domains: ["binary_sensor"],
    suffixes: [
      "braking_system",
      "sistema_frenante",
      "bremssystem",
      "sistema_de_frenado",
    ],
  },
  steering_system: {
    domains: ["binary_sensor"],
    suffixes: [
      "steering_system",
      "sterzo_elettrico",
      "elektrische_servolenkung",
      "direccion_asistida_electrica",
    ],
  },
  charging_system: {
    domains: ["binary_sensor"],
    suffixes: [
      "charging_system",
      "riscaldamento_carica",
      "ladesystem",
      "sistema_de_carga",
    ],
  },
  srs: {
    domains: ["binary_sensor"],
    suffixes: [
      "srs",
      "avviso_airbag",
      "airbagwarnung",
      "advertencia_de_bolsa_de_aire",
      "avertissement_dairbag",
    ],
  },
  svs: {
    domains: ["binary_sensor"],
    suffixes: [
      "svs",
      "manutenzione_veicolo_richiesta",
      "wartung_erforderlich",
      "servicio_requerido_pronto",
      "entretien_requis_bientot",
    ],
  },
};

const DEFAULT_CONFIG = {
  type: `custom:${CARD_TYPE}`,
  vehicle_profile: "e2",
  title: "BYD e2",
  title_font_size: 42,
  entity_prefix: "",
  image_url: "",
  image_base_path: DEFAULT_IMAGE_BASE_PATH,
  show_tires: true,
  show_actions: true,
  show_climate: true,
  show_seat_cooling: false,
  seat_passenger_mode: "heat",
  show_vehicle: true,
  show_location: true,
  require_unlock_pin: false,
  unlock_pin_code: "",
  show_external_entities: true,
  show_charging_cost: false,
  show_trunk_button: false,
  show_shutdown_button: false,
  charging_cost_per_kwh: 0,
  charging_cost_per_kwh_ac: 0,
  charging_cost_per_kwh_dc: 0,
  charging_type_default: "ac",
  charging_type_infer_from_power: true,
  charging_type_power_ac_min_w: 10000,
  charging_type_power_ac_max_w: 16000,
  charging_cost_mode: "monthly",
  tire_pressure_unit: "psi",
  refresh_interval_seconds: 0,
  language: "es",
  category_order: ["summary", "climate", "vehicle", "tires", "location", "actions"],
  custom_entities: [],
  custom_entity_names: {},
  custom_entity_icons: {},
  entities: {},
  invert: [],
  extra_entities: [],
  currency: "",
  hybrid: false,
  charging_active_states: [],
  climate_hvac_mode: "",
  climate_preset_cool: "max_cool",
  climate_preset_heat: "max_heat",
};

/* ---------------------------------------------------------------------------
 * Mapeo de entidades: cada "casillero" de la card se puede conectar a cualquier
 * entidad tuya, desde el editor ("Mis entidades") o por YAML en `entities:`.
 * ------------------------------------------------------------------------- */
const ACTION_DOMAINS = [
  "button", "input_button", "script", "scene", "automation", "switch",
  "input_boolean", "light", "fan", "cover", "lock", "siren",
];
const VALUE_DOMAINS = ["sensor", "input_number", "number"];
const BOOL_DOMAINS = ["binary_sensor", "sensor", "switch", "input_boolean", "cover"];
const SEAT_DOMAINS = ["select", "input_select", "number", "input_number", "switch", "input_boolean"];

const slot = (key, es, en, domains, extra = {}) => ({ key, es, en, domains, ...extra });
const faultSlot = (key, es, en) => slot(key, es, en, ["binary_sensor", "sensor"], { invertible: true });

const ENTITY_SLOTS = [
  {
    id: "battery", es: "Batería y carga", en: "Battery & charging",
    slots: [
      slot("battery", "Batería (%)", "Battery (%)", VALUE_DOMAINS),
      slot("range", "Autonomía", "Range", VALUE_DOMAINS),
      slot("charging", "Estado de carga", "Charging state", ["binary_sensor", "sensor", "switch", "input_boolean"]),
      slot("charge_remaining", "Tiempo restante de carga", "Charge time remaining", VALUE_DOMAINS),
      slot("charging_energy", "Energía cargada (kWh)", "Charged energy (kWh)", VALUE_DOMAINS),
      slot("charging_type", "Tipo de carga AC/DC", "Charging type AC/DC", ["sensor", "binary_sensor", "select", "input_select"]),
      slot("battery_power", "Potencia de batería", "Battery power", VALUE_DOMAINS),
      slot("fuel", "Combustible % (solo híbridos)", "Fuel % (hybrids)", VALUE_DOMAINS),
      slot("fuel_range", "Autonomía a combustible (híbridos)", "Fuel range (hybrids)", VALUE_DOMAINS),
    ],
  },
  {
    id: "climate", es: "Climatización", en: "Climate",
    slots: [
      slot("climate", "A/C (climate o switch)", "A/C (climate or switch)", ["climate", "switch", "input_boolean", "binary_sensor", "fan"]),
      slot("ac_switch", "A/C secundario (switch o estado)", "A/C switch or state", ["switch", "input_boolean", "binary_sensor"]),
      slot("climate_on", "Acción: encender A/C", "Action: A/C on", ACTION_DOMAINS),
      slot("climate_off", "Acción: apagar A/C", "Action: A/C off", ACTION_DOMAINS),
      slot("target_temp", "Temperatura objetivo", "Target temperature", ["number", "input_number"]),
      slot("max_cool", "Acción: frío máximo", "Action: max cool", ACTION_DOMAINS),
      slot("max_heat", "Acción: calor máximo", "Action: max heat", ACTION_DOMAINS),
      slot("cabin_temp", "Temperatura interior", "Cabin temperature", VALUE_DOMAINS),
      slot("exterior_temp", "Temperatura exterior", "Exterior temperature", VALUE_DOMAINS),
      slot("battery_heat", "Calefacción de batería (estado)", "Battery heat (state)", ["binary_sensor", "switch", "input_boolean", "sensor"], { invertible: true }),
      slot("battery_heat_action", "Acción: calefacción de batería", "Action: battery heat", ACTION_DOMAINS),
    ],
  },
  {
    id: "seats", es: "Asientos", en: "Seats",
    slots: [
      slot("driver_seat_heat", "Calefacción conductor", "Driver heat", SEAT_DOMAINS),
      slot("passenger_seat_heat", "Calefacción acompañante", "Passenger heat", SEAT_DOMAINS),
      slot("driver_seat_ventilation", "Ventilación conductor", "Driver ventilation", SEAT_DOMAINS),
      slot("passenger_seat_ventilation", "Ventilación acompañante", "Passenger ventilation", SEAT_DOMAINS),
      slot("rear_left_seat_heat", "Trasero izquierdo", "Rear left", SEAT_DOMAINS),
      slot("rear_right_seat_heat", "Trasero derecho", "Rear right", SEAT_DOMAINS),
    ],
  },
  {
    id: "body", es: "Cerraduras, puertas, vidrios y valija", en: "Locks, doors, windows & trunk",
    slots: [
      slot("lock", "Cerradura (estado / control)", "Lock (state / control)", ["lock", "binary_sensor", "switch", "input_boolean", "sensor"], { invertible: true }),
      slot("lock_action", "Acción: bloquear (si va aparte)", "Action: lock", ACTION_DOMAINS),
      slot("unlock_action", "Acción: desbloquear (si va aparte)", "Action: unlock", ACTION_DOMAINS),
      slot("doors", "Puertas (una o varias)", "Doors (one or many)", BOOL_DOMAINS, { multi: true, invertible: true }),
      slot("windows", "Vidrios (uno o varios)", "Windows (one or many)", BOOL_DOMAINS, { multi: true, invertible: true }),
      slot("close_windows", "Acción: cerrar vidrios", "Action: close windows", ACTION_DOMAINS),
      slot("trunk_lid", "Valija (estado)", "Trunk (state)", BOOL_DOMAINS, { multi: true, invertible: true }),
      slot("open_trunk", "Acción: abrir valija", "Action: open trunk", ACTION_DOMAINS),
      slot("close_trunk", "Acción: cerrar valija", "Action: close trunk", ACTION_DOMAINS),
    ],
  },
  {
    id: "vehicle", es: "Vehículo", en: "Vehicle",
    slots: [
      slot("speed", "Velocidad", "Speed", VALUE_DOMAINS),
      slot("odometer", "Odómetro", "Odometer", VALUE_DOMAINS),
      slot("online", "En línea", "Online", ["binary_sensor", "sensor"], { invertible: true }),
      slot("flash_lights", "Acción: ráfaga de luces", "Action: flash lights", ACTION_DOMAINS),
      slot("find_car", "Acción: buscar auto", "Action: find car", ACTION_DOMAINS),
      slot("shutdown_vehicle", "Acción: apagar vehículo", "Action: shut down", ACTION_DOMAINS),
    ],
  },
  {
    id: "location", es: "Ubicación", en: "Location",
    slots: [
      slot("location", "Ubicación (device_tracker)", "Location (device_tracker)", ["device_tracker", "person", "sensor"]),
      slot("latitude", "Latitud (si va aparte)", "Latitude (separate)", VALUE_DOMAINS),
      slot("longitude", "Longitud (si va aparte)", "Longitude (separate)", VALUE_DOMAINS),
      slot("gps_speed", "Velocidad GPS", "GPS speed", VALUE_DOMAINS),
    ],
  },
  {
    id: "tires", es: "Neumáticos", en: "Tires",
    slots: [
      slot("tire_fl", "Delantero izquierdo", "Front left", VALUE_DOMAINS),
      slot("tire_fr", "Delantero derecho", "Front right", VALUE_DOMAINS),
      slot("tire_rl", "Trasero izquierdo", "Rear left", VALUE_DOMAINS),
      slot("tire_rr", "Trasero derecho", "Rear right", VALUE_DOMAINS),
    ],
  },
  {
    id: "alerts", es: "Avisos de fallas", en: "Fault alerts",
    slots: [
      faultSlot("tirepressure_system", "Sistema TPMS", "TPMS system"),
      faultSlot("rapid_tire_leak", "Pérdida rápida de presión", "Rapid tire leak"),
      faultSlot("left_front_tire_status", "Falla neumático del. izq.", "Front left tire fault"),
      faultSlot("right_front_tire_status", "Falla neumático del. der.", "Front right tire fault"),
      faultSlot("left_rear_tire_status", "Falla neumático tras. izq.", "Rear left tire fault"),
      faultSlot("right_rear_tire_status", "Falla neumático tras. der.", "Rear right tire fault"),
      faultSlot("abs_warning", "ABS", "ABS"),
      faultSlot("braking_system", "Frenos", "Brakes"),
      faultSlot("steering_system", "Dirección", "Steering"),
      faultSlot("charging_system", "Sistema de carga", "Charging system"),
      faultSlot("srs", "Airbag (SRS)", "SRS"),
      faultSlot("svs", "Servicio (SVS)", "SVS"),
    ],
  },
];

const SLOT_BY_KEY = Object.fromEntries(ENTITY_SLOTS.flatMap((g) => g.slots).map((s) => [s.key, s]));
const ALL_SLOT_KEYS = Object.keys(SLOT_BY_KEY);
const SEAT_KEYS = new Set(ENTITY_SLOTS.find((g) => g.id === "seats").slots.map((s) => s.key));

const STATE_KINDS = {
  doors: "open", windows: "open", trunk_lid: "open", lock: "lock", online: "online", battery_heat: "active",
  ...Object.fromEntries(ENTITY_SLOTS.find((g) => g.id === "alerts").slots.map((s) => [s.key, "fault"])),
};

const STATE_WORDS = {
  open: {
    on: ["on", "open", "opening", "closing", "true", "abierto", "abierta", "abiertos", "abiertas"],
    off: ["off", "closed", "false", "cerrado", "cerrada", "cerrados", "cerradas"],
  },
  online: {
    on: ["on", "online", "connected", "true", "conectado", "en linea"],
    off: ["off", "offline", "disconnected", "false", "desconectado", "fuera de linea"],
  },
  active: {
    on: ["on", "true", "heating", "active", "encendido", "activo", "calentando"],
    off: ["off", "false", "idle", "inactive", "not_heating", "apagado", "inactivo"],
  },
  fault: {
    on: ["on", "true", "problem", "fault", "warning", "alarm", "error", "falla", "alerta"],
    off: ["off", "false", "ok", "normal", "none"],
  },
};

const SNAPSHOT_ATTRS = [
  "unit_of_measurement", "friendly_name", "icon", "temperature", "min_temp", "max_temp", "min", "max", "step",
  "preset_mode", "preset_modes", "hvac_mode", "hvac_modes", "hvac_action", "latitude", "longitude", "gps_speed", "options",
];

function domainOf(entityId) {
  return String(entityId || "").split(".")[0];
}

function normText(value) {
  return String(value ?? "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function toEntityList(value) {
  const raw = Array.isArray(value) ? value : [value];
  return [...new Set(raw.map((v) => String(v ?? "").trim()).filter((v) => /^[a-z_]+\.[a-z0-9_]+$/i.test(v)))];
}

function normalizeExtraEntities(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === "string" ? { entity: item.trim(), name: "" } : { entity: String(item?.entity || "").trim(), name: String(item?.name || "").trim() }))
    .filter((item) => item.entity.includes("."));
}

function normalizeStringList(value) {
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
  return String(value || "").split(",").map((v) => v.trim()).filter(Boolean);
}

/* Traduce el estado crudo de una entidad a un vocabulario fijo:
 * cerradura -> locked/unlocked; el resto -> on/off; sin dato -> unavailable. */
function canonicalState(kind, entityId, stateObj, invert = false) {
  const raw = normText(stateObj?.state);
  if (!raw || raw === "unknown" || raw === "unavailable") return "unavailable";
  const domain = domainOf(entityId);

  if (kind === "lock") {
    if (domain === "lock") {
      if (raw === "locked" || raw === "locking") return "locked";
      if (["unlocked", "unlocking", "open", "opening", "jammed"].includes(raw)) return "unlocked";
      return "unavailable";
    }
    let locked = null;
    if (domain === "binary_sensor") {
      // Convención de Home Assistant (device_class lock): on = desbloqueado.
      if (raw === "on") locked = false;
      if (raw === "off") locked = true;
    } else if (["on", "locked", "bloqueado", "cerrado", "closed", "true"].includes(raw)) {
      locked = true;
    } else if (["off", "unlocked", "desbloqueado", "abierto", "open", "false"].includes(raw)) {
      locked = false;
    }
    if (locked === null) return "unavailable";
    return (invert ? !locked : locked) ? "locked" : "unlocked";
  }

  const words = STATE_WORDS[kind];
  let on = null;
  if (words.on.includes(raw)) on = true;
  else if (words.off.includes(raw)) on = false;
  else if (Number.isFinite(Number(raw))) on = Number(raw) > 0;
  if (on === null) return "unavailable";
  return (invert ? !on : on) ? "on" : "off";
}

/* ---------------------------------------------------------------------------
 * Costo por franja horaria (UTE Triple Horario): ayudas compartidas entre la
 * card y su editor. Las horas son enteras (0 a 24). Una ventana "22-6" cruza
 * la medianoche. Valle manda sobre Punta si se superponen.
 * ------------------------------------------------------------------------- */
const BAND_DEFAULT_VALLE = { from: 0, to: 7 };
const BAND_DEFAULT_PUNTA = { from: 18, to: 22 };
const BAND_DEFAULT_RATES = { punta: 12.034, llano: 5.172, valle: 2.443 };
const BAND_DEFAULT_VAT = 22;
const BAND_DEFAULT_HOLIDAYS = ["01-01", "05-01", "07-18", "08-25", "12-25"];

function parseBandWindow(raw, fallback) {
  const found = String(raw ?? "").match(/^\s*(\d{1,2})(?::00)?\s*(?:-|–|a|to)\s*(\d{1,2})(?::00)?\s*$/i);
  if (found) {
    let from = Number(found[1]);
    const to = Number(found[2]);
    if (from === 24 && to !== 24) from = 0;
    if (from <= 24 && to <= 24 && from !== to) return { from, to };
  }
  return { ...fallback };
}

function bandWindowHas(win, hour) {
  return win.from < win.to ? hour >= win.from && hour < win.to : hour >= win.from || hour < win.to;
}

/* Acepta "MM-DD", "AAAA-MM-DD", "DD/MM", "DD/MM/AAAA" y fechas de YAML. Devuelve "MM-DD" o "AAAA-MM-DD". */
function normalizeBandHoliday(item) {
  if (item instanceof Date) return Number.isNaN(item.getTime()) ? null : item.toISOString().slice(0, 10);
  const raw = String(item ?? "").trim();
  const pad = (n) => String(n).padStart(2, "0");
  const valid = (m, d) => m >= 1 && m <= 12 && d >= 1 && d <= 31;
  let m = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m && valid(Number(m[2]), Number(m[3]))) return `${m[1]}-${pad(m[2])}-${pad(m[3])}`;
  m = raw.match(/^(\d{1,2})-(\d{1,2})$/);
  if (m && valid(Number(m[1]), Number(m[2]))) return `${pad(m[1])}-${pad(m[2])}`;
  m = raw.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?$/);
  if (m && valid(Number(m[2]), Number(m[1]))) return m[3] ? `${m[3]}-${pad(m[2])}-${pad(m[1])}` : `${pad(m[2])}-${pad(m[1])}`;
  return null;
}

function bandHolidayList(raw) {
  const source = Array.isArray(raw) ? raw : BAND_DEFAULT_HOLIDAYS;
  const out = [];
  for (const item of source) {
    const norm = normalizeBandHoliday(item);
    if (norm && !out.includes(norm)) out.push(norm);
  }
  return out;
}

/* "25/12" o "16/02/2027" (como se escribe en Uruguay). */
function bandHolidayLabel(norm) {
  const parts = String(norm).split("-");
  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : `${parts[1]}/${parts[0]}`;
}

/* Cómo queda repartido un día de semana: rangos por franja y si Valle y Punta se pisan. */
function bandSchedule(valle, punta) {
  const owner = [];
  let overlap = false;
  for (let h = 0; h < 24; h++) {
    const inValle = bandWindowHas(valle, h);
    const inPunta = bandWindowHas(punta, h);
    if (inValle && inPunta) overlap = true;
    owner.push(inValle ? "valle" : inPunta ? "punta" : "llano");
  }
  const ranges = { valle: [], punta: [], llano: [] };
  let start = 0;
  for (let h = 1; h <= 24; h++) {
    if (h === 24 || owner[h] !== owner[start]) {
      ranges[owner[start]].push([start, h]);
      start = h;
    }
  }
  return { ranges, overlap };
}

function bandRangesText(list) {
  const pad = (n) => String(n).padStart(2, "0");
  return list.length ? list.map(([a, b]) => `${pad(a)}–${pad(b)}`).join(", ") : "–";
}

async function ensureHaPickers() {
  if (customElements.get("ha-selector")) return true;
  try {
    const helpers = await window.loadCardHelpers?.();
    if (!helpers) return false;
    const card = await helpers.createCardElement({ type: "entities", entities: [] });
    await card?.constructor?.getConfigElement?.();
  } catch (_err) {
    return false;
  }
  return Boolean(customElements.get("ha-selector"));
}

const CATEGORY_DEFS = [
  { key: "summary", labelKey: "category_summary", icon: "mdi:car-electric" },
  { key: "climate", labelKey: "category_climate", icon: "mdi:air-conditioner" },
  { key: "vehicle", labelKey: "category_vehicle", icon: "mdi:car-info" },
  { key: "tires", labelKey: "category_tires", icon: "mdi:car-tire-alert" },
  { key: "location", labelKey: "category_location", icon: "mdi:map-marker-radius" },
  { key: "actions", labelKey: "category_actions", icon: "mdi:gesture-tap-button" },
];

const MDI_ICON_SUGGESTIONS = [
  "mdi:script-text-outline",
  "mdi:gate-open",
  "mdi:gate",
  "mdi:garage-open",
  "mdi:garage",
  "mdi:lightbulb",
  "mdi:lightbulb-outline",
  "mdi:toggle-switch-outline",
  "mdi:power",
  "mdi:power-plug",
  "mdi:flash",
  "mdi:flash-outline",
  "mdi:window-open-variant",
  "mdi:window-closed-variant",
  "mdi:blinds-open",
  "mdi:blinds",
  "mdi:door-open",
  "mdi:door-closed",
  "mdi:lock-open-variant-outline",
  "mdi:lock",
  "mdi:security",
  "mdi:cctv",
  "mdi:camera",
  "mdi:air-conditioner",
  "mdi:fan",
  "mdi:weather-night",
  "mdi:white-balance-sunny",
  "mdi:weather-partly-cloudy",
  "mdi:home",
  "mdi:home-outline",
  "mdi:home-automation",
  "mdi:robot",
  "mdi:calendar-check",
  "mdi:bell",
  "mdi:bell-ring",
  "mdi:alarm-light",
  "mdi:playlist-play",
  "mdi:play",
  "mdi:pause",
  "mdi:stop",
  "mdi:cast",
  "mdi:television",
  "mdi:speaker",
  "mdi:music",
  "mdi:car",
  "mdi:car-electric",
  "mdi:map-marker",
  "mdi:map-search",
  "mdi:water",
  "mdi:water-pump",
  "mdi:shower",
  "mdi:sprinkler",
  "mdi:leaf",
  "mdi:flower",
  "mdi:tree",
];
const MDI_ICON_META_URLS = [
  "https://cdn.jsdelivr.net/npm/@mdi/svg@latest/meta.json",
  "https://raw.githubusercontent.com/Templarian/MaterialDesign-SVG/master/meta.json",
];

const FALLBACK_I18N = {
  yes: "כן",
  no: "לא",
  not_available: "לא זמין",
  locked: "נעול",
  unlocked: "פתוח",
  battery: "סוללה",
  fuel: "דלק",
  battery_status: "סטטוס סוללה",
  charging: "בטעינה",
  not_charging: "לא בטעינה",
  charging_active: "הרכב בטעינה",
  charging_inactive: "לא בטעינה",
  power: "הספק",
  range_km: "ק״מ",
  speed_kmh: "קמ״ש",
  odometer_km: "ק״מ",
  interior_temp: "טמפ׳ פנים",
  exterior_temp: "טמפ׳ חוץ",
  speed: "מהירות",
  odometer: "קילומטראז׳",
  doors: "דלתות",
  windows: "חלונות",
  lock: "נעילה",
  online: "אונליין",
  category_summary: "סיכום",
  category_climate: "אקלים",
  category_vehicle: "רכב",
  category_tires: "צמיגים",
  category_actions: "פעולות מהירות",
  unlock: "פתיחה",
  category_location: "מיקום",
  ac: "מזגן",
  battery_heat: "חימום סוללה",
  flash_lights: "הבהוב אורות",
  find_car: "מצא רכב",
  close_windows: "סגור חלונות",
  open_trunk: "פתח תא מטען",
  close_trunk: "סגור תא מטען",
  shutdown_vehicle: "כבה רכב",
  open_map: "פתח מפה",
  close: "סגור",
  map_dialog_title: "מיקום רכב",
  map_unavailable: "אין נתוני מיקום זמינים",
  open_in_external_map: "פתח במפה חיצונית",
  settings_tire_pressure_unit: "יחידת לחץ צמיגים",
  tire_unit_psi: "PSI",
  tire_unit_kpa: "kPa",
  seat_heating: "חימום מושבים",
  seat_climate: "מצב מושבים",
  seat_driver: "נהג",
  seat_passenger: "נוסע",
  seat_rear_left: "אחורי שמאל",
  seat_rear_right: "אחורי ימין",
  level_off: "כבוי",
  level_low: "נמוך",
  level_medium: "בינוני",
  level_high: "גבוה",
  level_cool: "קירור",
  level_cooling: "קירור",
  level_heat: "חימום",
  level_heating: "חימום",
  level_ventilation: "אוורור",
  front_left: "קדמי שמאל",
  front_right: "קדמי ימין",
  rear_left: "אחורי שמאל",
  rear_right: "אחורי ימין",
  latitude: "קו רוחב",
  longitude: "קו אורך",
  gps_speed: "מהירות GPS",
  settings_title: "BYD 3D Card",
  settings_hint: "בחר פרופיל רכב, שפה וקטגוריות תצוגה.",
  settings_card_title: "כותרת",
  settings_title_font_size: "גודל כותרת (פיקסלים)",
  settings_title_font_size_hint: "שליטה בגודל הטקסט של כותרת הרכב בראש הכרטיס",
  settings_prefix: "קידומת ישות",
  settings_prefix_help: "לדוגמה: byd_atto_3 עבור sensor.byd_atto_3_battery_level",
  settings_image_url: "תמונת רכב (אופציונלי)",
  settings_image_base_path: "נתיב בסיס לתמונות פרופיל",
  settings_i18n_base_path: "נתיב בסיס לקבצי שפה",
  settings_refresh_interval: "רענון סטייט (שניות)",
  settings_refresh_interval_hint: "כמה מהר לעדכן חיווי מהשרת (מומלץ 20-30)",
  settings_language: "שפה",
  settings_categories: "קטגוריות",
  settings_category_order: "סדר קטגוריות",
  settings_category_order_hint: "גרור ושחרר כדי לשנות את הסדר בכפתורי הקטגוריות",
  settings_show_tires: "הצג צמיגים",
  settings_show_actions: "הצג פעולות מהירות",
  settings_show_climate: "הצג אקלים",
  settings_show_seat_cooling: "הצג קירור מושבים",
  settings_seat_mode: "מצב מושב נוסע",
  seat_mode_heat: "חימום",
  seat_mode_cool: "קירור",
  seat_mode_both: "שניהם",
  settings_show_vehicle: "הצג רכב",
  settings_show_location: "הצג מיקום",
  settings_show_charging_cost: "הצג עלות טעינה",
  settings_show_trunk_button: "הצג כפתור תא מטען",
  settings_show_shutdown_button: "הצג כפתור כיבוי רכב",
  settings_charging_cost_per_kwh: "מחיר לקוט״ש",
  settings_charging_cost_per_kwh_hint: "הערך משמש לחישוב עלות הטעינה לפי אנרגיה נצרכת",
  settings_charging_cost_per_kwh_ac: "מחיר לקוט״ש בטעינת AC",
  settings_charging_cost_per_kwh_dc: "מחיר לקוט״ש בטעינת DC",
  settings_charging_type_default: "סוג טעינה כברירת מחדל",
  charging_type_default_ac: "AC (איטית)",
  charging_type_default_dc: "DC (מהירה)",
  settings_charging_type_infer_from_power: "זיהוי AC/DC לפי הספק טעינה",
  settings_charging_type_power_ac_min_w: "סף תחתון לטעינה רגילה (W)",
  settings_charging_type_power_ac_max_w: "סף עליון לטעינה רגילה (W)",
  settings_charging_cost_mode: "אופן חישוב צריכה",
  charging_cost_mode_monthly: "חודשי פנימי",
  charging_cost_mode_sensor: "ערך חיישן נוכחי",
  settings_require_unlock_pin: "דרוש קוד PIN לפני פתיחה",
  settings_unlock_pin_code: "קוד PIN לפתיחת רכב",
  settings_unlock_pin_hint: "הזן 4-8 ספרות. הקוד נשמר בהגדרות הכרטיס.",
  settings_external_actions: "פעולות חיצוניות",
  settings_show_external_entities: "הפעל פעולות חיצוניות",
  settings_external_config_open: "פתח הגדרות",
  settings_external_config_close: "סגור הגדרות",
  settings_external_customize_open: "ערוך שמות ואייקונים",
  settings_external_customize_close: "הסתר עריכת שמות ואייקונים",
  settings_external_selected_count: "יישויות שנבחרו",
  settings_external_entities: "ישויות להפעלה",
  settings_external_entities_hint: "בחירה מרובה (מכל דומיין). לחיצה על האייקון בתמונה תפתח פופ-אפ פעולות.",
  settings_external_entities_search_placeholder: "חפש ישויות בשם או ב-ID",
  settings_external_entities_available: "ישויות זמינות",
  settings_external_entities_selected: "ישויות נבחרות",
  settings_external_icons: "אייקונים מותאמים",
  settings_external_icons_hint: "לכל ישות אפשר להגדיר אייקון Material Design, לדוגמה: mdi:gate-open",
  settings_external_icon_placeholder: "mdi:script-text-outline",
  settings_external_name_placeholder: "שם תצוגה ליישות",
  settings_external_name_label: "שם",
  settings_external_icon_label: "אייקון",
  external_actions_title: "פעולות מהבית",
  external_actions_subtitle: "בחר פעולה להפעלה מהירה",
  external_actions_empty: "לא נבחרו ישויות",
  open_external_actions: "פתח פעולות חיצוניות",
  open_charging_cost: "הצג עלות טעינה",
  charging_cost_title: "עלות טעינה",
  charging_cost_subtitle: "חישוב לפי אנרגיית טעינה ומחיר לקוט״ש",
  charging_consumption_value: "צריכה",
  charging_type_value: "סוג טעינה",
  charging_period_value: "תקופה",
  charging_period_sensor: "נוכחי",
  charging_duration_value: "משך טעינה",
  charging_rate_value: "מחיר לקוט״ש",
  charging_total_cost: "עלות משוערת",
  charging_cost_unavailable: "אין נתוני צריכה זמינים",
  add_external_entity: "הוסף יישות",
  state_on: "דולק",
  state_off: "כבוי",
  state_open: "פתוח",
  state_closed: "סגור",
  state_opening: "נפתח",
  state_closing: "נסגר",
  state_running: "פועל",
  state_idle: "מוכן",
  state_unavailable: "לא זמין",
  state_playing: "מנגן",
  state_paused: "מושהה",
  state_locked: "נעול",
  state_unlocked: "פתוח",
  climate_controls: "שליטת מזגן",
  turn_on: "הדלק",
  turn_off: "כבה",
  target_temp: "טמפ׳ יעד",
  max_cool: "מקסימום קירור",
  max_heat: "מקסימום חימום",
  comfort_21: "נוחות 21°",
  alert_header: "התראת רכב",
  confirm_unlock: "האם אתה בטוח שברצונך לפתוח את הרכב?",
  confirm_open_trunk: "האם אתה בטוח שברצונך לפתוח את תא המטען?",
  confirm_close_trunk: "האם אתה בטוח שברצונך לסגור את תא המטען?",
  confirm_shutdown_vehicle: "האם אתה בטוח שברצונך לכבות את הרכב?",
  unlock_pin_placeholder: "הזן PIN",
  unlock_pin_clear: "ניקוי",
  unlock_pin_enter: "Enter",
  unlock_pin_required: "נא להזין קוד PIN.",
  unlock_pin_incorrect: "קוד PIN שגוי.",
  unlock_pin_not_configured: "לא הוגדר קוד PIN תקין בהגדרות הכרטיס.",
  executed: "בוצע",
  alert_more: "תקלות נוספות",
  alert_tire_pressure_low: "לחץ אוויר נמוך",
  alert_tire_pressure_critical: "לחץ אוויר קריטי",
  alert_system_fault: "תקלה במערכת",
  alert_header_single: "התראה ברכב",
  alert_tpms: "TPMS",
  alert_abs: "ABS",
  alert_brake: "בלם",
  alert_steering: "הגה",
  alert_charging: "טעינה",
  alert_srs: "SRS",
  alert_svs: "SVS",
  settings_vehicle_profile: "פרופיל רכב",
  aria_vehicle_categories: "קטגוריות רכב",
};

const EMBEDDED_I18N = {"ca":{"yes":"Sí","no":"No","not_available":"No disponible","locked":"Blocat","unlocked":"Desblocat","battery":"Bateria","fuel":"Combustible","battery_status":"Estat de la bateria","charging":"Carregant-se","not_charging":"No carregant-se","charging_active":"El vehicle s'està carregant","charging_inactive":"El vehicle no s'està carregant","power":"Energia","range_km":"km","speed_kmh":"km/h","odometer_km":"km","interior_temp":"Temp. interior","exterior_temp":"Temp. exterior","speed":"Velocitat","odometer":"Hodòmetre","doors":"Portes","windows":"Finestra","lock":"Bloca","online":"En línica","category_summary":"Resum","category_climate":"Climatització","category_vehicle":"Vehicle","category_tires":"Pneumàtics","category_actions":"Accions ràpides","unlock":"Desbloca","category_location":"Ubicació","ac":"A/C","battery_heat":"Preescalf. de bateria","flash_lights":"Flaix de llums","find_car":"Troba el cotxe","close_windows":"Tanca les finestres","open_trunk":"Obre el maleter","close_trunk":"Tanca el maleter","shutdown_vehicle":"Apaga el vehicle","seat_heating":"Calefacció dels seients","seat_driver":"Conductor","seat_passenger":"Passatger","seat_rear_left":"Posterior esquerra","seat_rear_right":"Posterior dreta","level_off":"Desact.","level_low":"Baix","level_high":"Alt","front_left":"Frontal esquerra","front_right":"Frontal dreta","rear_left":"Posterior esquerra","rear_right":"Posterior dreta","latitude":"Latitud","longitude":"Longitud","gps_speed":"Vel. GPS","settings_title":"Targeta BYD 3D","settings_hint":"Trieu un perfil de vehicle, llengua i categories visibles.","settings_card_title":"Títol de la targeta","settings_title_font_size":"Mida del títol (px)","settings_title_font_size_hint":"Controla la mida de text del títol del a la part superior de la targeta","settings_prefix":"Prefix d'entitat","settings_prefix_help":"Exemple: byd_atto_3 per a sensor.byd_atto_3_battery_level","settings_image_url":"Imatge del vehicle (opcional)","settings_image_base_path":"Camí base per a les imatges del perfil","settings_i18n_base_path":"Camí base per als fitxers de llengua","settings_language":"Llengua","settings_categories":"Categories","settings_show_tires":"Mostra els pneumàtics","settings_show_actions":"Mostra les accions ràpides","settings_show_climate":"Mostra la climatització","settings_show_vehicle":"Mostra el vehicle","settings_show_location":"Mostra la ubicació","settings_show_charging_cost":"Mostra el cost de càrrega","settings_show_trunk_button":"Mostra el botó del maleter","settings_show_shutdown_button":"Mostra el botó d'apagada del vehicle","settings_charging_cost_per_kwh":"Cost per kWh","settings_charging_cost_per_kwh_hint":"S'utilitza per calcular el cost de la càrrega segons l'energia consumida","settings_charging_cost_mode":"Mode de càlcul del consum","charging_cost_mode_monthly":"Mensual intern","charging_cost_mode_sensor":"Valor actual del sensor","climate_controls":"Controls de climatització","turn_on":"Activa","turn_off":"Desactiva","target_temp":"Temp. objectiu","max_cool":"Refredament màx.","max_heat":"Calefacció màx.","comfort_21":"Confort 21°","alert_header":"Alerta de vehicle","confirm_unlock":"Esteu segur de voler desblocar el cotxe?","confirm_open_trunk":"Esteu segur de voler obrir el maleter?","confirm_close_trunk":"Esteu segur de voler tancar el maleter?","confirm_shutdown_vehicle":"Esteu segur de voler apagar el vehicle?","executed":"Fet","alert_more":"més qüestions","alert_tire_pressure_low":"Pressió de pneumàtic baixa","alert_tire_pressure_critical":"Pressió de pneumàtic crítica","alert_system_fault":"Fallada de sistema","alert_header_single":"Alerta en el vehicle","alert_tpms":"TPMS","alert_abs":"ABS","alert_brake":"Fre","alert_steering":"Direcció","alert_charging":"Càrrega","alert_srs":"SRS","alert_svs":"SVS","settings_vehicle_profile":"Perfil del vehicle","aria_vehicle_categories":"Categories del vehicle","rapid_tire_leak":"Pèrdua de pressió de pneumàtics","seat_mode_heat":"Calor","seat_mode_cool":"Fred","seat_mode_both":"Ambdós","settings_seat_mode":"Mode del seient del passatger","open_charging_cost":"Mostra el cost de càrrega","charging_cost_title":"Cost de càrrega","charging_cost_subtitle":"Calculat segons l'energia de càrrega i el cost per kWh","charging_consumption_value":"Consum","charging_period_value":"Període","charging_period_sensor":"Actual","charging_duration_value":"Durada de càrrega","charging_rate_value":"Cost per kWh","charging_total_cost":"Cost estimat","charging_cost_unavailable":"No hi ha dades de consum disponibles","settings_charging_cost_per_kwh_ac":"Cost AC per kWh","settings_charging_cost_per_kwh_dc":"Cost DC per kWh","settings_charging_type_default":"Tipus de càrrega per defecte","charging_type_default_ac":"AC (lenta)","charging_type_default_dc":"DC (ràpida)","charging_type_value":"Tipus de càrrega","settings_charging_type_infer_from_power":"Detecta AC/DC segons la potència de càrrega","settings_charging_type_power_ac_min_w":"Llindar inferior de càrrega normal (W)","settings_charging_type_power_ac_max_w":"Llindar superior de càrrega normal (W)"},"en":{"yes":"Yes","no":"No","not_available":"Not available","locked":"Locked","unlocked":"Unlocked","battery":"Battery","fuel":"Fuel","battery_status":"Battery status","charging":"Charging","not_charging":"Not charging","charging_active":"Vehicle is charging","charging_inactive":"Vehicle is not charging","power":"Power","range_km":"km","speed_kmh":"km/h","odometer_km":"km","interior_temp":"Cabin temp","exterior_temp":"Exterior temp","speed":"Speed","odometer":"Odometer","doors":"Doors","windows":"Windows","lock":"Lock","online":"Online","category_summary":"Summary","category_climate":"Climate","category_vehicle":"Vehicle","category_tires":"Tires","category_actions":"Quick actions","unlock":"Unlock","category_location":"Location","ac":"A/C","battery_heat":"Battery heat","flash_lights":"Flash lights","find_car":"Find car","close_windows":"Close windows","open_trunk":"Open trunk","close_trunk":"Close trunk","shutdown_vehicle":"Shut down vehicle","seat_heating":"Seat heating","seat_driver":"Driver","seat_passenger":"Passenger","seat_rear_left":"Rear left","seat_rear_right":"Rear right","level_off":"Off","level_low":"Low","level_high":"High","front_left":"Front left","front_right":"Front right","rear_left":"Rear left","rear_right":"Rear right","latitude":"Latitude","longitude":"Longitude","gps_speed":"GPS speed","settings_title":"BYD 3D Card","settings_hint":"Pick a vehicle profile, language and visible categories.","settings_card_title":"Card title","settings_title_font_size":"Title size (px)","settings_title_font_size_hint":"Controls the vehicle title text size at the top of the card","settings_prefix":"Entity Prefix","settings_prefix_help":"Example: byd_atto_3 for sensor.byd_atto_3_battery_level","settings_image_url":"Vehicle image (optional)","settings_image_base_path":"Base path for profile images","settings_i18n_base_path":"Base path for language files","settings_language":"Language","settings_categories":"Categories","settings_show_tires":"Show tires","settings_show_actions":"Show quick actions","settings_show_climate":"Show climate","settings_show_vehicle":"Show vehicle","settings_show_location":"Show location","settings_show_charging_cost":"Show charging cost","settings_show_trunk_button":"Show trunk button","settings_show_shutdown_button":"Show vehicle shutdown button","settings_charging_cost_per_kwh":"Cost per kWh","settings_charging_cost_per_kwh_hint":"Used to calculate charging cost from consumed energy","settings_charging_cost_mode":"Consumption calculation mode","charging_cost_mode_monthly":"Internal monthly","charging_cost_mode_sensor":"Current sensor value","settings_require_unlock_pin":"Require PIN before unlock","settings_unlock_pin_code":"Vehicle unlock PIN","settings_unlock_pin_hint":"Enter 4-8 digits. The code is stored in card configuration.","climate_controls":"Climate controls","turn_on":"Turn on","turn_off":"Turn off","target_temp":"Target temp","max_cool":"Max cool","max_heat":"Max heat","comfort_21":"Comfort 21°","alert_header":"Vehicle alert","confirm_unlock":"Are you sure you want to unlock the car?","confirm_open_trunk":"Are you sure you want to open the trunk?","confirm_close_trunk":"Are you sure you want to close the trunk?","confirm_shutdown_vehicle":"Are you sure you want to shut down the vehicle?","unlock_pin_placeholder":"Enter PIN","unlock_pin_clear":"Clear","unlock_pin_enter":"Enter","unlock_pin_required":"Please enter PIN code.","unlock_pin_incorrect":"Incorrect PIN code.","unlock_pin_not_configured":"A valid PIN is not configured in card settings.","executed":"Executed","alert_more":"more issues","alert_tire_pressure_low":"Low tire pressure","alert_tire_pressure_critical":"Critical tire pressure","alert_system_fault":"System fault","alert_header_single":"Alert in vehicle","alert_tpms":"TPMS","alert_abs":"ABS","alert_brake":"Brake","alert_steering":"Steering","alert_charging":"Charging","alert_srs":"SRS","alert_svs":"SVS","settings_vehicle_profile":"Vehicle Profile","aria_vehicle_categories":"Vehicle categories","rapid_tire_leak":"Rapid tire leak","seat_mode_heat":"Heat","seat_mode_cool":"Cool","seat_mode_both":"Both","settings_seat_mode":"Passenger seat mode","settings_external_actions":"External actions","settings_external_entities":"Entities to control","settings_external_entities_hint":"Multi-select from any domain. Tapping the hero icon opens a popup with these actions.","settings_external_entities_search_placeholder":"Search entities by name or ID","settings_external_entities_available":"Available entities","settings_external_entities_selected":"Selected entities","external_actions_title":"Home actions","external_actions_subtitle":"Tap any action to run it","external_actions_empty":"No entities selected","open_external_actions":"Open external actions","open_charging_cost":"Show charging cost","charging_cost_title":"Charging cost","charging_cost_subtitle":"Calculated from charging energy and cost per kWh","charging_consumption_value":"Consumption","charging_period_value":"Period","charging_period_sensor":"Current","charging_duration_value":"Charging duration","charging_rate_value":"Cost per kWh","charging_total_cost":"Estimated cost","charging_cost_unavailable":"No consumption data available","settings_external_icons":"Custom icons","settings_external_icons_hint":"Set a Material Design icon per entity, for example: mdi:gate-open","settings_external_icon_placeholder":"mdi:script-text-outline","state_on":"On","state_off":"Off","state_open":"Open","state_closed":"Closed","state_opening":"Opening","state_closing":"Closing","state_running":"Running","state_idle":"Idle","state_unavailable":"Unavailable","state_playing":"Playing","state_paused":"Paused","state_locked":"Locked","state_unlocked":"Unlocked","add_external_entity":"Add entity","settings_external_name_placeholder":"Entity display name","settings_external_name_label":"Name","settings_external_icon_label":"Icon","settings_show_external_entities":"Enable external actions","settings_external_config_open":"Open settings","settings_external_config_close":"Close settings","settings_external_customize_open":"Edit names and icons","settings_external_customize_close":"Hide names and icons editor","settings_external_selected_count":"Selected entities","open_map":"Open map","close":"Close","map_dialog_title":"Vehicle location","map_unavailable":"Map is unavailable","open_in_external_map":"Open in external map","settings_tire_pressure_unit":"Tire pressure unit","tire_unit_psi":"PSI","tire_unit_kpa":"kPa","seat_climate":"Seat climate","level_medium":"Medium","level_cool":"Cool","level_cooling":"Cooling","level_heat":"Heat","level_heating":"Heating","level_ventilation":"Ventilation","settings_refresh_interval":"State refresh (seconds)","settings_refresh_interval_hint":"How often to refresh status from server (recommended 20-30)","settings_category_order":"Category order","settings_category_order_hint":"Drag and drop to reorder category buttons","settings_show_seat_cooling":"Show seat cooling","settings_charging_cost_per_kwh_ac":"AC cost per kWh","settings_charging_cost_per_kwh_dc":"DC cost per kWh","settings_charging_type_default":"Default charging type","charging_type_default_ac":"AC (slow)","charging_type_default_dc":"DC (fast)","charging_type_value":"Charging type","settings_charging_type_infer_from_power":"Infer AC/DC from charging power","settings_charging_type_power_ac_min_w":"Normal charging lower threshold (W)","settings_charging_type_power_ac_max_w":"Normal charging upper threshold (W)"},"es":{"yes":"Sí","no":"No","not_available":"No disp.","locked":"Bloqueado","unlocked":"Desbloqueado","battery":"Batería","fuel":"Combustible","battery_status":"Estado de la batería","charging":"Cargando","not_charging":"No cargando","charging_active":"El vehículo está cargando","charging_inactive":"El vehículo no está cargando","power":"Potencia","range_km":"km","speed_kmh":"km/h","odometer_km":"km","interior_temp":"Temp. habitáculo","exterior_temp":"Temp. exterior","speed":"Velocidad","odometer":"Cuentakilómetros","doors":"Puertas","windows":"Ventanillas","lock":"Bloqueo","online":"En línea","category_summary":"Resumen","category_climate":"Clima","category_vehicle":"Vehículo","category_tires":"Neumáticos","category_actions":"Acciones rápidas","unlock":"Desbloquear","category_location":"Ubicación","ac":"A/C","battery_heat":"Calef. batería","flash_lights":"Ráfaga de luces","find_car":"Buscar coche","close_windows":"Cerrar ventanillas","open_trunk":"Abrir maletero","close_trunk":"Cerrar maletero","shutdown_vehicle":"Apagar vehículo","seat_heating":"Calef. asientos","seat_driver":"Conductor","seat_passenger":"Pasajero","seat_rear_left":"Trasero izquierdo","seat_rear_right":"Trasero derecho","level_off":"Apagado","level_low":"Bajo","level_high":"Alto","front_left":"Delantero izquierdo","front_right":"Delantero derecho","rear_left":"Trasero izquierdo","rear_right":"Trasero derecho","latitude":"Latitud","longitude":"Longitud","gps_speed":"Velocidad GPS","settings_title":"Tarjeta 3D BYD","settings_hint":"Selecciona un perfil de vehículo, idioma y categorías visibles.","settings_card_title":"Título de tarjeta","settings_title_font_size":"Tamaño del título (px)","settings_title_font_size_hint":"Ajusta el tamaño del título del vehículo en la parte superior","settings_prefix":"Prefijo de entidad","settings_prefix_help":"Ejemplo: byd_atto_3 para sensor.byd_atto_3_battery_level","settings_image_url":"Imagen del vehículo (opcional)","settings_image_base_path":"Ruta base para imágenes de perfil","settings_i18n_base_path":"Ruta base para archivos de idioma","settings_language":"Idioma","settings_categories":"Categorías","settings_show_tires":"Mostrar neumáticos","settings_show_actions":"Mostrar acciones rápidas","settings_show_climate":"Mostrar climatización","settings_show_vehicle":"Mostrar vehículo","settings_show_location":"Mostrar ubicación","settings_show_charging_cost":"Mostrar coste de carga","settings_show_trunk_button":"Mostrar botón de maletero","settings_show_shutdown_button":"Mostrar botón de apagado del vehículo","settings_charging_cost_per_kwh":"Coste por kWh","settings_charging_cost_per_kwh_hint":"Utilizado para calcular el coste de carga a partir de la energía consumida","settings_charging_cost_mode":"Modo de cálculo de consumo","charging_cost_mode_monthly":"Mensual interno","charging_cost_mode_sensor":"Valor actual del sensor","settings_require_unlock_pin":"Requerir PIN antes de desbloquear","settings_unlock_pin_code":"PIN de desbloqueo del vehículo","settings_unlock_pin_hint":"Introduce de 4 a 8 dígitos. El código se guarda en la configuración de la tarjeta.","climate_controls":"Controles de climatización","turn_on":"Encender","turn_off":"Apagar","target_temp":"Temp. objetivo","max_cool":"Refrig. máx","max_heat":"Calef. máx","comfort_21":"Confort 21°","alert_header":"Aviso del vehículo","confirm_unlock":"¿Estás seguro de que deseas desbloquear el coche?","confirm_open_trunk":"¿Estás seguro de que deseas abrir el maletero?","confirm_close_trunk":"¿Estás seguro de que deseas cerrar el maletero?","confirm_shutdown_vehicle":"¿Estás seguro de que deseas apagar el vehículo?","unlock_pin_placeholder":"Introduce el PIN","unlock_pin_clear":"Borrar","unlock_pin_enter":"Entrar","unlock_pin_required":"Por favor, introduce el código PIN.","unlock_pin_incorrect":"Código PIN incorrecto.","unlock_pin_not_configured":"No hay un PIN válido configurado en los ajustes de la tarjeta.","executed":"Ejecutado","alert_more":"más problemas","alert_tire_pressure_low":"Presión de neumáticos baja","alert_tire_pressure_critical":"Presión de neumáticos crítica","alert_system_fault":"Fallo del sistema","alert_header_single":"Aviso en el vehículo","alert_tpms":"TPMS","alert_abs":"ABS","alert_brake":"Frenos","alert_steering":"Dirección","alert_charging":"Carga","alert_srs":"SRS","alert_svs":"SVS","settings_vehicle_profile":"Perfil del vehículo","aria_vehicle_categories":"Categorías del vehículo","rapid_tire_leak":"Pérdida rápida de presión","seat_mode_heat":"Calefacción","seat_mode_cool":"Ventilación","seat_mode_both":"Ambos","settings_seat_mode":"Modo de asiento del pasajero","settings_external_actions":"Acciones externas","settings_external_entities":"Entidades a controlar","settings_external_entities_hint":"Selección múltiple de cualquier dominio. Tocar el icono principal abre un menú con estas acciones.","settings_external_entities_search_placeholder":"Buscar entidades por nombre o ID","settings_external_entities_available":"Entidades disponibles","settings_external_entities_selected":"Entidades seleccionadas","external_actions_title":"Acciones de casa","external_actions_subtitle":"Toca una acción para ejecutarla","external_actions_empty":"No hay entidades seleccionadas","open_external_actions":"Abrir acciones externas","open_charging_cost":"Mostrar coste de carga","charging_cost_title":"Coste de carga","charging_cost_subtitle":"Calculado a partir de la energía de carga y el coste por kWh","charging_consumption_value":"Consumo","charging_period_value":"Período","charging_period_sensor":"Actual","charging_duration_value":"Duración de carga","charging_rate_value":"Coste por kWh","charging_total_cost":"Coste estimado","charging_cost_unavailable":"No hay datos de consumo disponibles","settings_external_icons":"Iconos personalizados","settings_external_icons_hint":"Define un icono Material Design por entidad, por ejemplo: mdi:gate-open","settings_external_icon_placeholder":"mdi:script-text-outline","state_on":"Encendido","state_off":"Apagado","state_open":"Abierto","state_closed":"Cerrado","state_opening":"Abriendo","state_closing":"Cerrando","state_running":"En marcha","state_idle":"En reposo","state_unavailable":"No disp.","state_playing":"Reproduciendo","state_paused":"En pausa","state_locked":"Bloqueado","state_unlocked":"Desbloqueado","add_external_entity":"Añadir entidad","settings_external_name_placeholder":"Nombre a mostrar de la entidad","settings_external_name_label":"Nombre","settings_external_icon_label":"Icono","settings_show_external_entities":"Habilitar acciones externas","settings_external_config_open":"Abrir ajustes","settings_external_config_close":"Cerrar ajustes","settings_external_customize_open":"Editar nombres e iconos","settings_external_customize_close":"Ocultar editor de nombres e iconos","settings_external_selected_count":"Entidades seleccionadas","open_map":"Abrir mapa","close":"Cerrar","map_dialog_title":"Ubicación del vehículo","map_unavailable":"Mapa no disponible","open_in_external_map":"Abrir en un mapa externo","settings_tire_pressure_unit":"Unidad de presión de neumáticos","tire_unit_psi":"PSI","tire_unit_kpa":"kPa","seat_climate":"Clima de asientos","level_medium":"Medio","level_cool":"Fresco","level_cooling":"Ventilación","level_heat":"Calor","level_heating":"Calefacción","level_ventilation":"Ventilación","settings_refresh_interval":"Actualización de estado (segundos)","settings_refresh_interval_hint":"Frecuencia de actualización desde el servidor (recomendado 20-30)","settings_category_order":"Orden de categorías","settings_category_order_hint":"Arrastra y suelta para reordenar los botones de categorías","settings_show_seat_cooling":"Mostrar ventilación de asientos","settings_charging_cost_per_kwh_ac":"Coste AC por kWh","settings_charging_cost_per_kwh_dc":"Coste DC por kWh","settings_charging_type_default":"Tipo de carga predeterminado","charging_type_default_ac":"AC (lenta)","charging_type_default_dc":"DC (rápida)","charging_type_value":"Tipo de carga","settings_charging_type_infer_from_power":"Deducir AC/DC según potencia de carga","settings_charging_type_power_ac_min_w":"Umbral inferior carga normal (W)","settings_charging_type_power_ac_max_w":"Umbral superior carga normal (W)"},"fr":{"yes":"Oui","no":"Non","not_available":"Indisponible","locked":"Verrouillé","unlocked":"Déverrouillé","battery":"Batterie","fuel":"Carburant","battery_status":"État de la batterie","charging":"En charge","not_charging":"Pas en charge","charging_active":"Le véhicule est en charge","charging_inactive":"Le véhicule n'est pas en charge","power":"Puissance","range_km":"km","speed_kmh":"km/h","odometer_km":"km","interior_temp":"Temp. intérieure","exterior_temp":"Temp. extérieure","speed":"Vitesse","odometer":"Kilométrage","doors":"Portes","windows":"Fenêtres","lock":"Verrouillage","online":"En ligne","category_summary":"Résumé","category_climate":"Climat","category_vehicle":"Véhicule","category_tires":"Pneus","category_actions":"Actions rapides","unlock":"Déverrouiller","category_location":"Position","ac":"Climatisation","battery_heat":"Chauffage batterie","flash_lights":"Flash des phares","find_car":"Localiser la voiture","close_windows":"Fermer les fenêtres","open_trunk":"Ouvrir le coffre","close_trunk":"Fermer le coffre","shutdown_vehicle":"Éteindre le véhicule","seat_heating":"Chauffage des sièges","seat_driver":"Conducteur","seat_passenger":"Passager","seat_mode_heat":"Chauffage","seat_mode_cool":"Refroidissement","seat_mode_both":"Les deux","seat_rear_left":"Arrière gauche","seat_rear_right":"Arrière droite","level_off":"Off","level_low":"Bas","level_high":"Élevé","front_left":"Avant gauche","front_right":"Avant droite","rear_left":"Arrière gauche","rear_right":"Arrière droite","latitude":"Latitude","longitude":"Longitude","gps_speed":"Vitesse GPS","settings_title":"BYD 3D Card","settings_hint":"Choisissez un profil, une langue et les catégories visibles.","settings_card_title":"Titre de la carte","settings_title_font_size":"Taille du titre (px)","settings_title_font_size_hint":"Contrôle la taille du texte du titre du véhicule en haut de la carte","settings_prefix":"Préfixe d'entité","settings_prefix_help":"Exemple: byd_atto_3 pour sensor.byd_atto_3_battery_level","settings_image_url":"Image du véhicule (optionnel)","settings_image_base_path":"Chemin de base des images de profil","settings_i18n_base_path":"Chemin de base des fichiers de langue","settings_language":"Langue","settings_categories":"Catégories","settings_show_tires":"Afficher les pneus","settings_show_actions":"Afficher les actions rapides","settings_show_climate":"Afficher le climat","settings_show_vehicle":"Afficher le véhicule","settings_show_location":"Afficher la position","settings_show_charging_cost":"Afficher le coût de charge","settings_show_trunk_button":"Afficher le bouton du coffre","settings_show_shutdown_button":"Afficher le bouton d'extinction du véhicule","settings_charging_cost_per_kwh":"Coût par kWh","settings_charging_cost_per_kwh_hint":"Utilisé pour calculer le coût de charge selon l'énergie consommée","settings_charging_cost_mode":"Mode de calcul de la consommation","charging_cost_mode_monthly":"Mensuel interne","charging_cost_mode_sensor":"Valeur actuelle du capteur","climate_controls":"Contrôle du climat","turn_on":"Allumer","turn_off":"Éteindre","target_temp":"Temp. cible","max_cool":"Refroidissement max","max_heat":"Chauffage max","comfort_21":"Confort 21°","alert_header":"Alerte véhicule","confirm_unlock":"Êtes-vous sûr de vouloir déverrouiller la voiture ?","confirm_open_trunk":"Êtes-vous sûr de vouloir ouvrir le coffre ?","confirm_close_trunk":"Êtes-vous sûr de vouloir fermer le coffre ?","confirm_shutdown_vehicle":"Êtes-vous sûr de vouloir éteindre le véhicule ?","executed":"Exécuté","alert_more":"autres anomalies","alert_tire_pressure_low":"Pression pneu faible","alert_tire_pressure_critical":"Pression pneu critique","alert_system_fault":"Défaut système","alert_header_single":"Alerte dans le véhicule","alert_tpms":"TPMS","alert_abs":"ABS","alert_brake":"Frein","alert_steering":"Direction","alert_charging":"Charge","alert_srs":"SRS","alert_svs":"SVS","settings_vehicle_profile":"Profil du véhicule","aria_vehicle_categories":"Catégories de véhicule","rapid_tire_leak":"Fuite rapide du pneu","settings_seat_mode":"Mode siège passager","settings_external_actions":"Actions externes","settings_external_entities":"Entités à contrôler","settings_external_entities_hint":"Sélection multiple (tous domaines). L'icône sur l'image ouvre un pop-up avec ces actions.","settings_external_entities_search_placeholder":"Rechercher une entité par nom ou ID","settings_external_entities_available":"Entités disponibles","settings_external_entities_selected":"Entités sélectionnées","external_actions_title":"Actions maison","external_actions_subtitle":"Touchez une action pour l'exécuter","external_actions_empty":"Aucune entité sélectionnée","open_external_actions":"Ouvrir les actions externes","open_charging_cost":"Afficher le coût de charge","charging_cost_title":"Coût de charge","charging_cost_subtitle":"Calculé selon l'énergie de charge et le coût par kWh","charging_consumption_value":"Consommation","charging_period_value":"Période","charging_period_sensor":"Actuelle","charging_duration_value":"Durée de charge","charging_rate_value":"Coût par kWh","charging_total_cost":"Coût estimé","charging_cost_unavailable":"Aucune donnée de consommation disponible","settings_external_icons":"Icônes personnalisées","settings_external_icons_hint":"Définissez une icône Material Design par entité, par exemple : mdi:gate-open","settings_external_icon_placeholder":"mdi:script-text-outline","state_on":"Allumé","state_off":"Éteint","state_open":"Ouvert","state_closed":"Fermé","state_opening":"Ouverture","state_closing":"Fermeture","state_running":"En cours","state_idle":"Prêt","state_unavailable":"Indisponible","state_playing":"Lecture","state_paused":"En pause","state_locked":"Verrouillé","state_unlocked":"Déverrouillé","add_external_entity":"Ajouter une entité","settings_external_name_placeholder":"Nom d'affichage de l'entité","settings_external_name_label":"Nom","settings_external_icon_label":"Icône","settings_show_external_entities":"Activer les actions externes","settings_external_config_open":"Ouvrir les paramètres","settings_external_config_close":"Fermer les paramètres","settings_external_customize_open":"Modifier noms et icônes","settings_external_customize_close":"Masquer l'édition des noms et icônes","settings_external_selected_count":"Entités sélectionnées","open_map":"Ouvrir la carte","close":"Fermer","map_dialog_title":"Position du véhicule","map_unavailable":"Carte indisponible","open_in_external_map":"Ouvrir dans une carte externe","settings_tire_pressure_unit":"Unité de pression des pneus","tire_unit_psi":"PSI","tire_unit_kpa":"kPa","seat_climate":"Climat des sièges","level_medium":"Moyen","level_cool":"Froid","level_cooling":"Refroidissement","level_heat":"Chaud","level_heating":"Chauffage","level_ventilation":"Ventilation","settings_refresh_interval":"Rafraîchissement de l’état (secondes)","settings_refresh_interval_hint":"Fréquence de mise à jour depuis le serveur (recommandé 20-30)","settings_category_order":"Ordre des catégories","settings_category_order_hint":"Glissez-déposez pour réorganiser les boutons de catégories","settings_show_seat_cooling":"Afficher le refroidissement des sièges","settings_charging_cost_per_kwh_ac":"Coût AC par kWh","settings_charging_cost_per_kwh_dc":"Coût DC par kWh","settings_charging_type_default":"Type de charge par défaut","charging_type_default_ac":"AC (lente)","charging_type_default_dc":"DC (rapide)","charging_type_value":"Type de charge","settings_charging_type_infer_from_power":"Déduire AC/DC selon la puissance de charge","settings_charging_type_power_ac_min_w":"Seuil bas de charge normale (W)","settings_charging_type_power_ac_max_w":"Seuil haut de charge normale (W)"},"he":{"yes":"כן","no":"לא","not_available":"לא זמין","locked":"נעול","unlocked":"פתוח","battery":"סוללה","fuel":"דלק","battery_status":"סטטוס סוללה","charging":"בטעינה","not_charging":"לא בטעינה","charging_active":"הרכב בטעינה","charging_inactive":"לא בטעינה","power":"הספק","range_km":"ק״מ","speed_kmh":"קמ״ש","odometer_km":"ק״מ","interior_temp":"טמפ׳ פנים","exterior_temp":"טמפ׳ חוץ","speed":"מהירות","odometer":"קילומטראז׳","doors":"דלתות","windows":"חלונות","lock":"נעילה","online":"אונליין","category_summary":"סיכום","category_climate":"אקלים","category_vehicle":"רכב","category_tires":"צמיגים","category_actions":"פעולות מהירות","unlock":"פתיחה","category_location":"מיקום","ac":"מזגן","battery_heat":"חימום סוללה","flash_lights":"הבהוב אורות","find_car":"מצא רכב","close_windows":"סגור חלונות","open_trunk":"פתח תא מטען","close_trunk":"סגור תא מטען","shutdown_vehicle":"כבה רכב","seat_heating":"חימום מושבים","seat_driver":"נהג","seat_passenger":"נוסע","seat_rear_left":"אחורי שמאל","seat_rear_right":"אחורי ימין","level_off":"כבוי","level_low":"נמוך","level_high":"גבוה","front_left":"קדמי שמאל","front_right":"קדמי ימין","rear_left":"אחורי שמאל","rear_right":"אחורי ימין","latitude":"קו רוחב","longitude":"קו אורך","gps_speed":"מהירות GPS","settings_title":"BYD 3D Card","settings_hint":"בחר פרופיל רכב, שפה וקטגוריות תצוגה.","settings_card_title":"כותרת","settings_title_font_size":"גודל כותרת (פיקסלים)","settings_title_font_size_hint":"שליטה בגודל הטקסט של כותרת הרכב בראש הכרטיס","settings_prefix":"קידומת ישות","settings_prefix_help":"לדוגמה: byd_atto_3 עבור sensor.byd_atto_3_battery_level","settings_image_url":"תמונת רכב (אופציונלי)","settings_image_base_path":"נתיב בסיס לתמונות פרופיל","settings_i18n_base_path":"נתיב בסיס לקבצי שפה","settings_language":"שפה","settings_categories":"קטגוריות","settings_show_tires":"הצג צמיגים","settings_show_actions":"הצג פעולות מהירות","settings_show_climate":"הצג אקלים","settings_show_vehicle":"הצג רכב","settings_show_location":"הצג מיקום","settings_show_charging_cost":"הצג עלות טעינה","settings_show_trunk_button":"הצג כפתור תא מטען","settings_show_shutdown_button":"הצג כפתור כיבוי רכב","settings_charging_cost_per_kwh":"מחיר לקוט״ש","settings_charging_cost_per_kwh_hint":"הערך משמש לחישוב עלות הטעינה לפי אנרגיה נצרכת","settings_charging_cost_mode":"אופן חישוב צריכה","charging_cost_mode_monthly":"חודשי פנימי","charging_cost_mode_sensor":"ערך חיישן נוכחי","settings_require_unlock_pin":"דרוש קוד PIN לפני פתיחה","settings_unlock_pin_code":"קוד PIN לפתיחת רכב","settings_unlock_pin_hint":"הזן 4-8 ספרות. הקוד נשמר בהגדרות הכרטיס.","climate_controls":"שליטת מזגן","turn_on":"הדלק","turn_off":"כבה","target_temp":"טמפ׳ יעד","max_cool":"מקסימום קירור","max_heat":"מקסימום חימום","comfort_21":"נוחות 21°","alert_header":"התראת רכב","confirm_unlock":"האם אתה בטוח שברצונך לפתוח את הרכב?","confirm_open_trunk":"האם אתה בטוח שברצונך לפתוח את תא המטען?","confirm_close_trunk":"האם אתה בטוח שברצונך לסגור את תא המטען?","confirm_shutdown_vehicle":"האם אתה בטוח שברצונך לכבות את הרכב?","unlock_pin_placeholder":"הזן PIN","unlock_pin_clear":"ניקוי","unlock_pin_enter":"Enter","unlock_pin_required":"נא להזין קוד PIN.","unlock_pin_incorrect":"קוד PIN שגוי.","unlock_pin_not_configured":"לא הוגדר קוד PIN תקין בהגדרות הכרטיס.","alert_more":"תקלות נוספות","alert_tire_pressure_low":"לחץ אוויר נמוך","alert_tire_pressure_critical":"לחץ אוויר קריטי","alert_system_fault":"תקלה במערכת","alert_header_single":"התראה ברכב","alert_tpms":"TPMS","alert_abs":"ABS","alert_brake":"בלם","alert_steering":"הגה","alert_charging":"טעינה","alert_srs":"SRS","alert_svs":"SVS","settings_vehicle_profile":"פרופיל רכב","aria_vehicle_categories":"קטגוריות רכב","rapid_tire_leak":"דליפת אוויר מהירה","seat_mode_heat":"חימום","seat_mode_cool":"קירור","seat_mode_both":"שניהם","settings_seat_mode":"מצב מושב נוסע","settings_external_actions":"פעולות חיצוניות","settings_external_entities":"ישויות להפעלה","settings_external_entities_hint":"בחירה מרובה (מכל דומיין). לחיצה על האייקון בתמונה תפתח פופ-אפ פעולות.","settings_external_entities_search_placeholder":"חפש ישויות בשם או ב-ID","settings_external_entities_available":"ישויות זמינות","settings_external_entities_selected":"ישויות נבחרות","external_actions_title":"פעולות מהבית","external_actions_subtitle":"בחר פעולה להפעלה מהירה","external_actions_empty":"לא נבחרו ישויות","open_external_actions":"פתח פעולות חיצוניות","open_charging_cost":"הצג עלות טעינה","charging_cost_title":"עלות טעינה","charging_cost_subtitle":"חישוב לפי אנרגיית טעינה ומחיר לקוט״ש","charging_consumption_value":"צריכה","charging_period_value":"תקופה","charging_period_sensor":"נוכחי","charging_rate_value":"מחיר לקוט״ש","charging_total_cost":"עלות משוערת","charging_cost_unavailable":"אין נתוני צריכה זמינים","settings_external_icons":"אייקונים מותאמים","settings_external_icons_hint":"לכל ישות אפשר להגדיר אייקון Material Design, לדוגמה: mdi:gate-open","settings_external_icon_placeholder":"mdi:script-text-outline","state_on":"דולק","state_off":"כבוי","state_open":"פתוח","state_closed":"סגור","state_opening":"נפתח","state_closing":"נסגר","state_running":"פועל","state_idle":"מוכן","state_unavailable":"לא זמין","state_playing":"מנגן","state_paused":"מושהה","state_locked":"נעול","state_unlocked":"פתוח","add_external_entity":"הוסף יישות","settings_external_name_placeholder":"שם תצוגה ליישות","settings_external_name_label":"שם","settings_external_icon_label":"אייקון","settings_show_external_entities":"הפעל פעולות חיצוניות","settings_external_config_open":"פתח הגדרות","settings_external_config_close":"סגור הגדרות","settings_external_customize_open":"ערוך שמות ואייקונים","settings_external_customize_close":"הסתר עריכת שמות ואייקונים","settings_external_selected_count":"יישויות שנבחרו","open_map":"פתח מפה","close":"סגור","map_dialog_title":"מיקום הרכב","map_unavailable":"מפה לא זמינה","open_in_external_map":"פתח במפה חיצונית","settings_tire_pressure_unit":"יחידת לחץ אוויר","tire_unit_psi":"PSI","tire_unit_kpa":"kPa","seat_climate":"אקלים מושבים","level_medium":"בינוני","level_cool":"קר","level_cooling":"קירור","level_heat":"חם","level_heating":"חימום","level_ventilation":"אוורור","settings_refresh_interval":"רענון סטייט (שניות)","settings_refresh_interval_hint":"כמה מהר לעדכן חיווי מהשרת (מומלץ 20-30)","settings_category_order":"סדר קטגוריות","settings_category_order_hint":"גרור ושחרר כדי לשנות את הסדר בכפתורי הקטגוריות","settings_show_seat_cooling":"הצג קירור מושבים","executed":"בוצע","settings_charging_cost_per_kwh_ac":"מחיר לקוט״ש בטעינת AC","settings_charging_cost_per_kwh_dc":"מחיר לקוט״ש בטעינת DC","settings_charging_type_default":"סוג טעינה כברירת מחדל","charging_type_default_ac":"AC (איטית)","charging_type_default_dc":"DC (מהירה)","charging_type_value":"סוג טעינה","settings_charging_type_infer_from_power":"זיהוי AC/DC לפי הספק טעינה","settings_charging_type_power_ac_min_w":"סף תחתון לטעינה רגילה (W)","settings_charging_type_power_ac_max_w":"סף עליון לטעינה רגילה (W)","charging_duration_value":"משך טעינה"},"it":{"yes":"Sì","no":"No","not_available":"Non disp.","locked":"Bloccato","unlocked":"Sbloccato","battery":"Batteria","fuel":"Carburante","battery_status":"Stato batteria","charging":"In carica","not_charging":"Non in carica","charging_active":"Il veicolo è in carica","charging_inactive":"Il veicolo non è in carica","power":"Potenza","range_km":"km","speed_kmh":"km/h","odometer_km":"km","interior_temp":"Temp. abitacolo","exterior_temp":"Temp. esterna","speed":"Velocità","odometer":"Contachilometri","doors":"Portiere","windows":"Finestrini","lock":"Blocca","online":"Online","category_summary":"Riepilogo","category_climate":"Clima","category_vehicle":"Veicolo","category_tires":"Pneumatici","category_actions":"Azioni rapide","unlock":"Sblocca","category_location":"Posizione","ac":"A/C","battery_heat":"Riscald. batteria","flash_lights":"Lampeggio fari","find_car":"Trova auto","close_windows":"Chiudi finestrini","open_trunk":"Apri bagagliaio","close_trunk":"Chiudi bagagliaio","shutdown_vehicle":"Spegni veicolo","seat_heating":"Riscald. sedili","seat_driver":"Conducente","seat_passenger":"Passeggero","seat_rear_left":"Posteriore sinistro","seat_rear_right":"Posteriore destro","level_off":"Spento","level_low":"Basso","level_high":"Alto","front_left":"Anteriore sinistro","front_right":"Anteriore destro","rear_left":"Posteriore sinistro","rear_right":"Posteriore destro","latitude":"Latitudine","longitude":"Longitudine","gps_speed":"Velocità GPS","settings_title":"Scheda 3D BYD","settings_hint":"Scegli un profilo veicolo, la lingua e le categorie visibili.","settings_card_title":"Titolo scheda","settings_title_font_size":"Dimensione titolo (px)","settings_title_font_size_hint":"Regola la dimensione del testo del titolo del veicolo in cima alla scheda","settings_prefix":"Prefisso entità","settings_prefix_help":"Esempio: byd_atto_3 per sensor.byd_atto_3_battery_level","settings_image_url":"Immagine veicolo (opzionale)","settings_image_base_path":"Percorso base per le immagini del profilo","settings_i18n_base_path":"Percorso base per i file della lingua","settings_language":"Lingua","settings_categories":"Categorie","settings_show_tires":"Mostra pneumatici","settings_show_actions":"Mostra azioni rapide","settings_show_climate":"Mostra climatizzazione","settings_show_vehicle":"Mostra veicolo","settings_show_location":"Mostra posizione","settings_show_charging_cost":"Mostra costo di ricarica","settings_show_trunk_button":"Mostra pulsante bagagliaio","settings_show_shutdown_button":"Mostra pulsante spegnimento veicolo","settings_charging_cost_per_kwh":"Costo per kWh","settings_charging_cost_per_kwh_hint":"Utilizzato per calcolare il costo di ricarica dall'energia consumata","settings_charging_cost_mode":"Modalità calcolo consumi","charging_cost_mode_monthly":"Mensile interno","charging_cost_mode_sensor":"Valore attuale del sensore","settings_require_unlock_pin":"Richiedi PIN prima dello sblocco","settings_unlock_pin_code":"PIN sblocco veicolo","settings_unlock_pin_hint":"Inserisci da 4 a 8 cifre. Il codice viene salvato nella configurazione della scheda.","climate_controls":"Controlli clima","turn_on":"Accendi","turn_off":"Spegni","target_temp":"Temp. desiderata","max_cool":"Raffred. max","max_heat":"Riscald. max","comfort_21":"Comfort 21°","alert_header":"Avviso veicolo","confirm_unlock":"Sei sicuro di voler sbloccare l'auto?","confirm_open_trunk":"Sei sicuro di voler aprire il bagagliaio?","confirm_close_trunk":"Sei sicuro di voler chiudere il bagagliaio?","confirm_shutdown_vehicle":"Sei sicuro di voler spegnere il veicolo?","unlock_pin_placeholder":"Inserisci PIN","unlock_pin_clear":"Cancella","unlock_pin_enter":"Invia","unlock_pin_required":"Inserisci il codice PIN.","unlock_pin_incorrect":"Codice PIN errato.","unlock_pin_not_configured":"PIN valido non configurato nelle impostazioni della scheda.","executed":"Eseguito","alert_more":"altri problemi","alert_tire_pressure_low":"Pressione pneumatici bassa","alert_tire_pressure_critical":"Pressione pneumatici critica","alert_system_fault":"Guasto di sistema","alert_header_single":"Avviso nel veicolo","alert_tpms":"TPMS","alert_abs":"ABS","alert_brake":"Freni","alert_steering":"Sterzo","alert_charging":"Ricarica","alert_srs":"SRS","alert_svs":"SVS","settings_vehicle_profile":"Profilo veicolo","aria_vehicle_categories":"Categorie veicolo","rapid_tire_leak":"Perdita rapida pressione pneumatico","seat_mode_heat":"Riscaldamento","seat_mode_cool":"Raffrescamento","seat_mode_both":"Entrambi","settings_seat_mode":"Modalità sedile passeggero","settings_external_actions":"Azioni esterne","settings_external_entities":"Entità da controllare","settings_external_entities_hint":"Selezione multipla da qualsiasi dominio. Toccando l'icona principale si apre un menu con queste azioni.","settings_external_entities_search_placeholder":"Cerca entità per nome o ID","settings_external_entities_available":"Entità disponibili","settings_external_entities_selected":"Entità selezionate","external_actions_title":"Azioni per la casa","external_actions_subtitle":"Tocca un'azione per eseguirla","external_actions_empty":"Nessuna entità selezionata","open_external_actions":"Apri azioni esterne","open_charging_cost":"Mostra costo di ricarica","charging_cost_title":"Costo di ricarica","charging_cost_subtitle":"Calcolato dall'energia di ricarica e dal costo per kWh","charging_consumption_value":"Consumo","charging_period_value":"Periodo","charging_period_sensor":"Attuale","charging_duration_value":"Durata ricarica","charging_rate_value":"Costo per kWh","charging_total_cost":"Costo stimato","charging_cost_unavailable":"Nessun dato di consumo disponibile","settings_external_icons":"Icone personalizzate","settings_external_icons_hint":"Imposta un'icona Material Design per entità, ad esempio: mdi:gate-open","settings_external_icon_placeholder":"mdi:script-text-outline","state_on":"Acceso","state_off":"Spento","state_open":"Aperto","state_closed":"Chiuso","state_opening":"In apertura","state_closing":"In chiusura","state_running":"In funzione","state_idle":"Inattivo","state_unavailable":"Non disp.","state_playing":"In riproduzione","state_paused":"In pausa","state_locked":"Bloccato","state_unlocked":"Sbloccato","add_external_entity":"Aggiungi entità","settings_external_name_placeholder":"Nome visualizzato dell'entità","settings_external_name_label":"Nome","settings_external_icon_label":"Icona","settings_show_external_entities":"Abilita azioni esterne","settings_external_config_open":"Apri impostazioni","settings_external_config_close":"Chiudi impostazioni","settings_external_customize_open":"Modifica nomi e icone","settings_external_customize_close":"Nascondi editor nomi e icone","settings_external_selected_count":"Entità selezionate","open_map":"Apri mappa","close":"Chiudi","map_dialog_title":"Posizione veicolo","map_unavailable":"Mappa non disp.","open_in_external_map":"Apri in una mappa esterna","settings_tire_pressure_unit":"Unità di pressione pneumatici","tire_unit_psi":"PSI","tire_unit_kpa":"kPa","seat_climate":"Clima sedili","level_medium":"Medio","level_cool":"Fresco","level_cooling":"Raffrescamento","level_heat":"Calore","level_heating":"Riscaldamento","level_ventilation":"Ventilazione","settings_refresh_interval":"Aggiornamento stato (secondi)","settings_refresh_interval_hint":"Frequenza di aggiornamento dello stato dal server (consigliato 20-30)","settings_category_order":"Ordine categorie","settings_category_order_hint":"Trascina e rilascia per riordinare i pulsanti delle categorie","settings_show_seat_cooling":"Mostra raffrescamento sedili","settings_charging_cost_per_kwh_ac":"Costo AC per kWh","settings_charging_cost_per_kwh_dc":"Costo DC per kWh","settings_charging_type_default":"Tipo di ricarica predefinito","charging_type_default_ac":"AC (lenta)","charging_type_default_dc":"DC (rapida)","charging_type_value":"Tipo di ricarica","settings_charging_type_infer_from_power":"Deduci AC/DC dalla potenza di ricarica","settings_charging_type_power_ac_min_w":"Soglia inferiore ricarica normale (W)","settings_charging_type_power_ac_max_w":"Soglia superiore ricarica normale (W)"},"ru":{"yes":"Да","no":"Нет","not_available":"Недоступно","locked":"Закрыто","unlocked":"Открыто","battery":"Батарея","fuel":"Топливо","battery_status":"Состояние батареи","charging":"Заряжается","not_charging":"Не заряжается","charging_active":"Автомобиль заряжается","charging_inactive":"Автомобиль не заряжается","power":"Мощность","range_km":"км","speed_kmh":"км/ч","odometer_km":"км","interior_temp":"Темп. в салоне","exterior_temp":"Темп. снаружи","speed":"Скорость","odometer":"Пробег","doors":"Двери","windows":"Окна","lock":"Замок","online":"Онлайн","category_summary":"Сводка","category_climate":"Климат","category_vehicle":"Авто","category_tires":"Шины","category_actions":"Быстрые действия","unlock":"Разблокировать","category_location":"Местоположение","ac":"Кондиционер","battery_heat":"Подогрев батареи","flash_lights":"Мигнуть фарами","find_car":"Найти авто","close_windows":"Закрыть окна","open_trunk":"Открыть багажник","close_trunk":"Закрыть багажник","shutdown_vehicle":"Выключить автомобиль","seat_heating":"Подогрев сидений","seat_driver":"Водитель","seat_passenger":"Пассажир","seat_mode_heat":"Нагрев","seat_mode_cool":"Охлаждение","seat_mode_both":"Оба","seat_rear_left":"Заднее левое","seat_rear_right":"Заднее правое","level_off":"Выкл","level_low":"Низкий","level_high":"Высокий","front_left":"Передняя левая","front_right":"Передняя правая","rear_left":"Задняя левая","rear_right":"Задняя правая","latitude":"Широта","longitude":"Долгота","gps_speed":"Скорость GPS","settings_title":"BYD 3D Card","settings_hint":"Выберите профиль, язык и видимые категории.","settings_card_title":"Заголовок карточки","settings_title_font_size":"Размер заголовка (px)","settings_title_font_size_hint":"Управляет размером текста заголовка автомобиля в верхней части карточки","settings_prefix":"Префикс сущности","settings_prefix_help":"Пример: byd_atto_3 для sensor.byd_atto_3_battery_level","settings_image_url":"Изображение авто (опционально)","settings_image_base_path":"Базовый путь для изображений профилей","settings_i18n_base_path":"Базовый путь для языковых файлов","settings_language":"Язык","settings_categories":"Категории","settings_show_tires":"Показывать шины","settings_show_actions":"Показывать быстрые действия","settings_show_climate":"Показывать климат","settings_show_vehicle":"Показывать авто","settings_show_location":"Показывать местоположение","settings_show_charging_cost":"Показывать стоимость зарядки","settings_show_trunk_button":"Показывать кнопку багажника","settings_show_shutdown_button":"Показывать кнопку выключения автомобиля","settings_charging_cost_per_kwh":"Стоимость за кВт⋅ч","settings_charging_cost_per_kwh_hint":"Используется для расчета стоимости зарядки по потребленной энергии","settings_charging_cost_mode":"Режим расчета потребления","charging_cost_mode_monthly":"Внутренний помесячный","charging_cost_mode_sensor":"Текущее значение датчика","climate_controls":"Управление климатом","turn_on":"Включить","turn_off":"Выключить","target_temp":"Целевая температура","max_cool":"Макс. охлаждение","max_heat":"Макс. нагрев","comfort_21":"Комфорт 21°","alert_header":"Предупреждение авто","confirm_unlock":"Вы уверены, что хотите разблокировать автомобиль?","confirm_open_trunk":"Вы уверены, что хотите открыть багажник?","confirm_close_trunk":"Вы уверены, что хотите закрыть багажник?","confirm_shutdown_vehicle":"Вы уверены, что хотите выключить автомобиль?","executed":"Выполнено","alert_more":"доп. неисправности","alert_tire_pressure_low":"Низкое давление в шине","alert_tire_pressure_critical":"Критическое давление в шине","alert_system_fault":"Системная неисправность","alert_header_single":"Предупреждение в авто","alert_tpms":"TPMS","alert_abs":"ABS","alert_brake":"Тормоз","alert_steering":"Рулевое управление","alert_charging":"Зарядка","alert_srs":"SRS","alert_svs":"SVS","settings_vehicle_profile":"Профиль автомобиля","aria_vehicle_categories":"Категории автомобиля","rapid_tire_leak":"Быстрая утечка воздуха","settings_seat_mode":"Режим пассажирского сиденья","settings_external_actions":"Внешние действия","settings_external_entities":"Сущности для управления","settings_external_entities_hint":"Множественный выбор из любых доменов. Иконка на изображении откроет поп-ап с этими действиями.","settings_external_entities_search_placeholder":"Поиск сущностей по имени или ID","settings_external_entities_available":"Доступные сущности","settings_external_entities_selected":"Выбранные сущности","external_actions_title":"Домашние действия","external_actions_subtitle":"Нажмите действие для запуска","external_actions_empty":"Сущности не выбраны","open_external_actions":"Открыть внешние действия","open_charging_cost":"Показать стоимость зарядки","charging_cost_title":"Стоимость зарядки","charging_cost_subtitle":"Расчет по энергии зарядки и стоимости за кВт⋅ч","charging_consumption_value":"Потребление","charging_period_value":"Период","charging_period_sensor":"Текущий","charging_duration_value":"Длительность зарядки","charging_rate_value":"Стоимость за кВт⋅ч","charging_total_cost":"Оценочная стоимость","charging_cost_unavailable":"Нет данных о потреблении","settings_external_icons":"Пользовательские иконки","settings_external_icons_hint":"Укажите иконку Material Design для каждой сущности, например: mdi:gate-open","settings_external_icon_placeholder":"mdi:script-text-outline","state_on":"Вкл","state_off":"Выкл","state_open":"Открыто","state_closed":"Закрыто","state_opening":"Открывается","state_closing":"Закрывается","state_running":"Выполняется","state_idle":"Готово","state_unavailable":"Недоступно","state_playing":"Воспроизведение","state_paused":"Пауза","state_locked":"Закрыто","state_unlocked":"Открыто","add_external_entity":"Добавить сущность","settings_external_name_placeholder":"Отображаемое имя сущности","settings_external_name_label":"Имя","settings_external_icon_label":"Иконка","settings_show_external_entities":"Включить внешние действия","settings_external_config_open":"Открыть настройки","settings_external_config_close":"Закрыть настройки","settings_external_customize_open":"Редактировать имена и иконки","settings_external_customize_close":"Скрыть редактирование имен и иконок","settings_external_selected_count":"Выбранные сущности","open_map":"Открыть карту","close":"Закрыть","map_dialog_title":"Местоположение автомобиля","map_unavailable":"Карта недоступна","open_in_external_map":"Открыть во внешней карте","settings_tire_pressure_unit":"Единица давления в шинах","tire_unit_psi":"PSI","tire_unit_kpa":"kPa","seat_climate":"Климат сидений","level_medium":"Средний","level_cool":"Холод","level_cooling":"Охлаждение","level_heat":"Тепло","level_heating":"Нагрев","level_ventilation":"Вентиляция","settings_refresh_interval":"Обновление статуса (сек)","settings_refresh_interval_hint":"Как часто обновлять статус с сервера (рекомендуется 20-30)","settings_category_order":"Порядок категорий","settings_category_order_hint":"Перетащите, чтобы изменить порядок кнопок категорий","settings_show_seat_cooling":"Показывать охлаждение сидений","settings_charging_cost_per_kwh_ac":"Стоимость AC за кВт⋅ч","settings_charging_cost_per_kwh_dc":"Стоимость DC за кВт⋅ч","settings_charging_type_default":"Тип зарядки по умолчанию","charging_type_default_ac":"AC (медленная)","charging_type_default_dc":"DC (быстрая)","charging_type_value":"Тип зарядки","settings_charging_type_infer_from_power":"Определять AC/DC по мощности зарядки","settings_charging_type_power_ac_min_w":"Нижний порог обычной зарядки (Вт)","settings_charging_type_power_ac_max_w":"Верхний порог обычной зарядки (Вт)"}};
const EXTRA_I18N = {
  "en": {
    "settings_title": "My BYD Card",
    "settings_hint": "Connect your own entities, then choose language and visible categories.",
    "settings_entities_title": "My entities",
    "settings_entities_hint": "Open a group and pick the entity for each item. Leave empty what your car does not have.",
    "settings_extra_entities": "Extra data (Vehicle tab)",
    "settings_extra_entities_hint": "Any other entity you want listed in the Vehicle tab.",
    "settings_prefix": "Entity prefix (optional)",
    "settings_prefix_help": "Only auto-fills entities named domain.prefix_suffix. Leave empty if you pick them below.",
    "settings_refresh_interval_hint": "0 = do not force updates (recommended: avoids extra cloud polling).",
    "settings_currency": "Currency",
    "invert": "Invert",
    "entity_placeholder": "domain.entity",
    "entity_placeholder_multi": "domain.one, domain.two",
    "entity_missing": "does not exist",
    "level_on": "On",
    "level_0": "Off",
    "read_lock_locked": "reads as locked",
    "read_lock_unlocked": "reads as unlocked",
    "read_lock_unavailable": "no data",
    "read_open_on": "reads as open",
    "read_open_off": "reads as closed",
    "read_open_unavailable": "no data",
    "read_online_on": "reads as online",
    "read_online_off": "reads as offline",
    "read_online_unavailable": "no data",
    "read_active_on": "reads as active",
    "read_active_off": "reads as off",
    "read_active_unavailable": "no data",
    "read_fault_on": "reads as FAULT",
    "read_fault_off": "reads as OK",
    "read_fault_unavailable": "no data",
    "seat_vent_title": "Seat ventilation",
    "seat_vent_short": "Ventilation",
    "trunk_label": "Trunk",
    "charge_remaining_label": "Remaining",
    "charge_end_label": "Ends",
    "charge_tomorrow": "tomorrow",
    "band_valle": "Off-peak",
    "band_llano": "Standard",
    "band_punta": "Peak",
    "band_rest": "Rest of the day",
    "band_weekdays": "Mon-Fri",
    "band_now": "Now",
    "band_with_vat": "Prices incl. VAT",
    "band_without_vat": "Prices excl. VAT",
    "band_needs_source": "To calculate by time band, map “Charged energy” or “Battery power” (with “Charging state”).",
    "band_loading": "Calculating from Home Assistant history…",
    "band_error": "Could not read Home Assistant history. Retrying in a minute.",
    "band_note": "Estimated from Home Assistant history; fixed and power charges not included.",
    "band_subtitle": "UTE Triple Horario tariff: energy charged by band",
    "settings_band_tariff": "Charging tariff",
    "settings_band_tariff_flat": "Flat price per kWh",
    "settings_band_tariff_ute": "UTE Triple Horario (Off-peak / Standard / Peak)",
    "settings_band_tariff_hint": "With this tariff the cost per kWh, AC/DC costs and the calculation mode below are ignored. It is calculated per month from Home Assistant history.",
    "settings_band_every_day": "every day",
    "settings_band_weekdays": "Mon-Fri, no holidays",
    "settings_band_from": "From (h)",
    "settings_band_to": "To (h)",
    "settings_band_llano_hint": "Standard is whatever is outside Off-peak and Peak. On weekends and holidays Peak is billed as Standard. Whole hours from 0 to 24; if “To” is lower than “From” it crosses midnight.",
    "settings_band_overlap": "Off-peak and Peak overlap: Off-peak wins in those hours.",
    "settings_band_per_kwh": "$/kWh",
    "settings_band_rates_hint": "Prices per kWh excluding VAT, as in the tariff schedule. UTE adjusts them every January.",
    "settings_band_vat": "VAT (%)",
    "settings_band_holidays": "Holidays",
    "settings_band_holidays_hint": "Comma separated: 25/12 (repeats every year) or 08/02/2027 (that day only). The list replaces the built-in one; add Carnival and Tourism week.",
    "settings_band_efficiency": "Charger efficiency (%)",
    "settings_band_efficiency_hint": "Optional, only when calculating from battery power: 90 adds charger losses (wall energy). Empty = no adjustment.",
    "range_month": "Current month",
    "range_custom": "Custom",
    "range_from": "From",
    "range_to": "To",
    "range_invalid": "The end date must be after the start date.",
    "range_too_long": "The maximum range is 100 days.",
    "range_until_now": "The end date is still in the future: counting up to now.",
    "range_old_note": "Home Assistant keeps history for only a few days (10 by default). If the start is older, the result may be incomplete.",
    "range_flat_note": "Calculated from Home Assistant history and the configured price per kWh."
  },
  "es": {
    "find_car": "Buscar auto",
    "flash_lights": "Ráfaga de luces",
    "windows": "Vidrios",
    "close_windows": "Cerrar vidrios",
    "open_trunk": "Abrir valija",
    "close_trunk": "Cerrar valija",
    "odometer": "Odómetro",
    "seat_passenger": "Acompañante",
    "confirm_unlock": "¿Seguro que querés desbloquear el auto?",
    "confirm_open_trunk": "¿Seguro que querés abrir la valija?",
    "confirm_close_trunk": "¿Seguro que querés cerrar la valija?",
    "confirm_shutdown_vehicle": "¿Seguro que querés apagar el vehículo?",
    "settings_show_trunk_button": "Mostrar botón de la valija",
    "settings_show_charging_cost": "Mostrar costo de carga",
    "open_charging_cost": "Ver costo de carga",
    "charging_cost_title": "Costo de carga",
    "charging_cost_subtitle": "Calculado con la energía cargada y el costo por kWh",
    "settings_charging_cost_per_kwh": "Costo por kWh",
    "settings_charging_cost_per_kwh_ac": "Costo AC por kWh",
    "settings_charging_cost_per_kwh_dc": "Costo DC por kWh",
    "settings_charging_cost_per_kwh_hint": "Se usa para calcular el costo a partir de la energía cargada",
    "charging_rate_value": "Costo por kWh",
    "charging_total_cost": "Costo estimado",
    "settings_title": "Mi BYD Card",
    "settings_hint": "Conectá tus entidades y elegí idioma y categorías visibles.",
    "settings_entities_title": "Mis entidades",
    "settings_entities_hint": "Abrí un grupo y elegí la entidad de cada cosa. Dejá vacío lo que tu auto no tenga.",
    "settings_extra_entities": "Datos extra (pestaña Vehículo)",
    "settings_extra_entities_hint": "Cualquier otra entidad que quieras ver listada en la pestaña Vehículo.",
    "settings_prefix": "Prefijo de entidades (opcional)",
    "settings_prefix_help": "Solo autocompleta entidades llamadas dominio.prefijo_nombre. Dejalo vacío si las elegís abajo.",
    "settings_refresh_interval_hint": "0 = no forzar actualizaciones (recomendado: evita consultas extra a la nube).",
    "settings_currency": "Moneda",
    "invert": "Invertir",
    "entity_placeholder": "dominio.entidad",
    "entity_placeholder_multi": "dominio.una, dominio.otra",
    "entity_missing": "no existe",
    "level_on": "Encendido",
    "level_0": "Apagado",
    "read_lock_locked": "se lee: bloqueado",
    "read_lock_unlocked": "se lee: desbloqueado",
    "read_lock_unavailable": "sin dato",
    "read_open_on": "se lee: abierto",
    "read_open_off": "se lee: cerrado",
    "read_open_unavailable": "sin dato",
    "read_online_on": "se lee: en línea",
    "read_online_off": "se lee: sin conexión",
    "read_online_unavailable": "sin dato",
    "read_active_on": "se lee: activo",
    "read_active_off": "se lee: apagado",
    "read_active_unavailable": "sin dato",
    "read_fault_on": "se lee: FALLA",
    "read_fault_off": "se lee: OK",
    "read_fault_unavailable": "sin dato",
    "seat_vent_title": "Ventilación de asientos",
    "seat_vent_short": "Ventilación",
    "trunk_label": "Valija",
    "external_actions_title": "Más acciones",
    "external_actions_subtitle": "Tocá una acción para ejecutarla",
    "open_external_actions": "Más acciones",
    "charge_remaining_label": "Restante",
    "charge_end_label": "Termina",
    "charge_tomorrow": "mañana",
    "band_valle": "Valle",
    "band_llano": "Llano",
    "band_punta": "Punta",
    "band_rest": "Resto del día",
    "band_weekdays": "lun a vie",
    "band_now": "Ahora",
    "band_with_vat": "Precios con IVA",
    "band_without_vat": "Precios sin IVA",
    "band_needs_source": "Para calcular por franja hace falta mapear “Energía cargada” o “Potencia de batería” (con “Estado de carga”).",
    "band_loading": "Calculando con el historial de Home Assistant…",
    "band_error": "No se pudo leer el historial de Home Assistant. Se reintenta en un minuto.",
    "band_note": "Estimado con el historial de Home Assistant; no incluye cargo fijo ni de potencia.",
    "band_subtitle": "Tarifa UTE Triple Horario: energía cargada por franja",
    "settings_band_tariff": "Tarifa de carga",
    "settings_band_tariff_flat": "Precio fijo por kWh",
    "settings_band_tariff_ute": "UTE Triple Horario (Valle / Llano / Punta)",
    "settings_band_tariff_hint": "Con esta tarifa se ignoran el costo por kWh, los costos AC/DC y el modo de cálculo de más abajo. Se calcula por mes con el historial de Home Assistant.",
    "settings_band_every_day": "todos los días",
    "settings_band_weekdays": "lunes a viernes, sin feriados",
    "settings_band_from": "Desde (h)",
    "settings_band_to": "Hasta (h)",
    "settings_band_llano_hint": "Llano es lo que queda fuera de Valle y Punta. Los sábados, domingos y feriados la Punta se cobra como Llano. Horas enteras de 0 a 24; si “Hasta” es menor que “Desde”, cruza la medianoche.",
    "settings_band_overlap": "Valle y Punta se superponen: en esas horas gana Valle.",
    "settings_band_per_kwh": "$/kWh",
    "settings_band_rates_hint": "Precios por kWh sin IVA, como figuran en el pliego tarifario. UTE los ajusta cada enero.",
    "settings_band_vat": "IVA (%)",
    "settings_band_holidays": "Feriados",
    "settings_band_holidays_hint": "Separados por coma: 25/12 (se repite cada año) o 08/02/2027 (solo ese día). La lista reemplaza a la de fábrica; sumá Carnaval y Turismo.",
    "settings_band_efficiency": "Eficiencia del cargador (%)",
    "settings_band_efficiency_hint": "Opcional, solo si calculás con la potencia de la batería: 90 suma las pérdidas del cargador (energía de pared). Vacío = sin ajuste.",
    "range_month": "Mes actual",
    "range_custom": "Personalizado",
    "range_from": "Desde",
    "range_to": "Hasta",
    "range_invalid": "La fecha final tiene que ser posterior a la inicial.",
    "range_too_long": "El rango máximo es de 100 días.",
    "range_until_now": "La fecha final todavía no llegó: se cuenta hasta este momento.",
    "range_old_note": "Home Assistant guarda el historial pocos días (por defecto 10). Si el inicio es más viejo, el resultado puede salir incompleto.",
    "range_flat_note": "Calculado con el historial de Home Assistant y el precio por kWh configurado."
  }
};

function buildTranslations(lang) {
  return {
    ...FALLBACK_I18N,
    ...EMBEDDED_I18N.en,
    ...EXTRA_I18N.en,
    ...(EMBEDDED_I18N[lang] || {}),
    ...(EXTRA_I18N[lang] || {}),
  };
}

const ALERT_I18N = {
  he: {
    alert_header: "התראת רכב",
    alert_header_single: "התראה ברכב",
    alert_tire_pressure_low: "לחץ אוויר נמוך",
    alert_tire_pressure_critical: "לחץ אוויר קריטי",
    alert_system_fault: "תקלה במערכת",
    front_left: "קדמי שמאל",
    front_right: "קדמי ימין",
    rear_left: "אחורי שמאל",
    rear_right: "אחורי ימין",
    rapid_tire_leak: "דליפת אוויר מהירה",
    alert_tpms: "TPMS",
    alert_abs: "ABS",
    alert_brake: "בלם",
    alert_steering: "הגה",
    alert_charging: "טעינה",
    alert_srs: "SRS",
    alert_svs: "SVS",
  },
  en: {
    alert_header: "Vehicle alert",
    alert_header_single: "Alert in vehicle",
    alert_tire_pressure_low: "Low tire pressure",
    alert_tire_pressure_critical: "Critical tire pressure",
    alert_system_fault: "System fault",
    front_left: "Front left",
    front_right: "Front right",
    rear_left: "Rear left",
    rear_right: "Rear right",
    rapid_tire_leak: "Rapid tire leak",
    alert_tpms: "TPMS",
    alert_abs: "ABS",
    alert_brake: "Brake",
    alert_steering: "Steering",
    alert_charging: "Charging",
    alert_srs: "SRS",
    alert_svs: "SVS",
  },
  it: {
    alert_header: "Avviso veicolo",
    alert_header_single: "Avviso nel veicolo",
    alert_tire_pressure_low: "Pressione pneumatici bassa",
    alert_tire_pressure_critical: "Pressione pneumatici critica",
    alert_system_fault: "Guasto di sistema",
    front_left: "Anteriore sinistro",
    front_right: "Anteriore destro",
    rear_left: "Posteriore sinistro",
    rear_right: "Posteriore destro",
    rapid_tire_leak: "Perdita rapida pressione pneumatico",
    alert_tpms: "TPMS",
    alert_abs: "ABS",
    alert_brake: "Freni",
    alert_steering: "Sterzo",
    alert_charging: "Ricarica",
    alert_srs: "SRS",
    alert_svs: "SVS",
  },
  es: {
    alert_header: "Aviso del vehículo",
    alert_header_single: "Aviso en el vehículo",
    alert_tire_pressure_low: "Presión de neumáticos baja",
    alert_tire_pressure_critical: "Presión de neumáticos crítica",
    alert_system_fault: "Fallo del sistema",
    front_left: "Delantero izquierdo",
    front_right: "Delantero derecho",
    rear_left: "Trasero izquierdo",
    rear_right: "Trasero derecho",
    rapid_tire_leak: "Pérdida rápida de presión",
    alert_tpms: "TPMS",
    alert_abs: "ABS",
    alert_brake: "Frenos",
    alert_steering: "Dirección",
    alert_charging: "Carga",
    alert_srs: "SRS",
    alert_svs: "SVS",
  },
  ru: {
    alert_header: "Предупреждение авто",
    alert_header_single: "Предупреждение в авто",
    alert_tire_pressure_low: "Низкое давление в шине",
    alert_tire_pressure_critical: "Критическое давление в шине",
    alert_system_fault: "Системная ошибка",
    front_left: "Передняя левая",
    front_right: "Передняя правая",
    rear_left: "Задняя левая",
    rear_right: "Задняя правая",
    rapid_tire_leak: "Быстрая утечка в шине",
    alert_tpms: "TPMS",
    alert_abs: "ABS",
    alert_brake: "Тормоза",
    alert_steering: "Рулевое",
    alert_charging: "Зарядка",
    alert_srs: "SRS",
    alert_svs: "SVS",
  },
  fr: {
    alert_header: "Alerte véhicule",
    alert_header_single: "Alerte dans le véhicule",
    alert_tire_pressure_low: "Pression pneu faible",
    alert_tire_pressure_critical: "Pression pneu critique",
    alert_system_fault: "Défaut système",
    front_left: "Avant gauche",
    front_right: "Avant droite",
    rear_left: "Arrière gauche",
    rear_right: "Arrière droite",
    rapid_tire_leak: "Fuite rapide du pneu",
    alert_tpms: "TPMS",
    alert_abs: "ABS",
    alert_brake: "Freinage",
    alert_steering: "Direction",
    alert_charging: "Charge",
    alert_srs: "SRS",
    alert_svs: "SVS",
  },
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function toNumber(value) {
  if (value === null || value === undefined || value === "unknown" || value === "unavailable") {
    return null;
  }
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function toFiniteNumberOrNull(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function normalizeSeatPassengerMode(value, fallbackShowCooling = false) {
  const raw = String(value || "").trim().toLowerCase();
  if (raw === "cool" || raw === "cooling") return "cool";
  if (raw === "heat" || raw === "heating") return "heat";
  if (raw === "both") return "both";
  return fallbackShowCooling ? "cool" : "heat";
}

function normalizeTirePressureUnit(value) {
  const raw = String(value || "").trim().toLowerCase();
  return raw === "kpa" ? "kpa" : "psi";
}

function normalizeExternalEntitiesEnabled(value) {
  return value !== false;
}

function normalizeUnlockPinEnabled(value) {
  return value === true;
}

function normalizeUnlockPinCode(value) {
  return String(value || "")
    .replace(/\D+/g, "")
    .slice(0, 8);
}

function normalizeChargingCostEnabled(value) {
  return value === true;
}

function normalizeTrunkButtonEnabled(value) {
  return value === true;
}

function normalizeShutdownButtonEnabled(value) {
  return value === true;
}

function normalizeChargingCostPerKwh(value) {
  if (value === null || value === undefined) return 0;
  const normalizedRaw = String(value).trim().replace(",", ".");
  const n = Number(normalizedRaw);
  if (!Number.isFinite(n)) return 0;
  return clamp(n, 0, 1000);
}

function normalizeChargingCostMode(value) {
  const raw = String(value || "").trim().toLowerCase();
  return raw === "sensor" ? "sensor" : "monthly";
}

function normalizeChargingTypeDefault(value) {
  const raw = String(value || "").trim().toLowerCase();
  return raw === "dc" ? "dc" : "ac";
}

function normalizeChargingTypeInferFromPower(value) {
  return value !== false;
}

function normalizeChargingTypePowerThreshold(value, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return clamp(Math.round(n), 0, 500000);
}

function normalizeImageBasePath(value) {
  const cleaned = String(value || "").trim().replace(/\/$/, "");
  if (!cleaned) return DEFAULT_IMAGE_BASE_PATH;
  if (LEGACY_IMAGE_BASE_PATHS.has(cleaned)) return DEFAULT_IMAGE_BASE_PATH;
  return cleaned;
}

function normalizeVehicleProfile(value) {
  const raw = String(value || "").trim();
  if (!raw) return "e2";
  if (VEHICLE_PROFILES[raw]) return raw;
  const canonical = raw.toLowerCase().replace(/^byd[\s_-]*/, "").replace(/[\s_-]+/g, "");
  for (const key of Object.keys(VEHICLE_PROFILES)) {
    const keyCanonical = key.toLowerCase().replace(/^byd[\s_-]*/, "").replace(/[\s_-]+/g, "");
    if (keyCanonical === canonical) {
      return key;
    }
  }
  return "e2";
}

function normalizeCustomEntities(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  const seen = new Set();
  for (const item of value) {
    const eid = String(item || "").trim();
    if (!eid || !eid.includes(".")) continue;
    if (seen.has(eid)) continue;
    seen.add(eid);
    out.push(eid);
  }
  return out;
}

function normalizeCustomEntityIcons(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out = {};
  for (const [entityId, iconRaw] of Object.entries(value)) {
    const eid = String(entityId || "").trim();
    const icon = String(iconRaw || "").trim();
    if (!eid || !eid.includes(".") || !icon) continue;
    out[eid] = icon;
  }
  return out;
}

function normalizeCustomEntityNames(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out = {};
  for (const [entityId, nameRaw] of Object.entries(value)) {
    const eid = String(entityId || "").trim();
    const name = String(nameRaw || "").trim();
    if (!eid || !eid.includes(".") || !name) continue;
    out[eid] = name;
  }
  return out;
}

function pruneCustomEntityIcons(iconMap, selectedEntities) {
  const normalizedMap = normalizeCustomEntityIcons(iconMap);
  const allowed = new Set(normalizeCustomEntities(selectedEntities));
  const out = {};
  for (const [entityId, icon] of Object.entries(normalizedMap)) {
    if (allowed.has(entityId)) out[entityId] = icon;
  }
  return out;
}

function pruneCustomEntityNames(nameMap, selectedEntities) {
  const normalizedMap = normalizeCustomEntityNames(nameMap);
  const allowed = new Set(normalizeCustomEntities(selectedEntities));
  const out = {};
  for (const [entityId, name] of Object.entries(normalizedMap)) {
    if (allowed.has(entityId)) out[entityId] = name;
  }
  return out;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fireConfigChanged(element, config) {
  const event = new Event("config-changed", { bubbles: true, composed: true });
  event.detail = { config };
  element.dispatchEvent(event);
}

class Byd3DCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("mi-byd-card-editor");
  }

  static getStubConfig() {
    return {
      vehicle_profile: "e2",
      title: "BYD e2",
      language: "es",
      entities: {},
    };
  }

  setConfig(config) {
    this._config = { ...DEFAULT_CONFIG, ...config, entities: { ...(config.entities || {}) } };
    this._config.vehicle_profile = normalizeVehicleProfile(this._config.vehicle_profile);
    this._config.seat_passenger_mode = normalizeSeatPassengerMode(
      config?.seat_passenger_mode,
      Boolean(config?.show_seat_cooling)
    );
    this._config.show_seat_cooling = this._config.seat_passenger_mode === "cool";
    this._config.show_external_entities = normalizeExternalEntitiesEnabled(this._config.show_external_entities);
    this._config.show_charging_cost = normalizeChargingCostEnabled(this._config.show_charging_cost);
    this._config.show_trunk_button = normalizeTrunkButtonEnabled(this._config.show_trunk_button);
    this._config.show_shutdown_button = normalizeShutdownButtonEnabled(this._config.show_shutdown_button);
    this._config.charging_cost_per_kwh = normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh);
    this._config.charging_cost_per_kwh_ac = normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh_ac);
    this._config.charging_cost_per_kwh_dc = normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh_dc);
    this._config.charging_type_default = normalizeChargingTypeDefault(this._config.charging_type_default);
    this._config.charging_type_infer_from_power = normalizeChargingTypeInferFromPower(
      this._config.charging_type_infer_from_power
    );
    this._config.charging_type_power_ac_min_w = normalizeChargingTypePowerThreshold(
      this._config.charging_type_power_ac_min_w,
      DEFAULT_CONFIG.charging_type_power_ac_min_w
    );
    this._config.charging_type_power_ac_max_w = normalizeChargingTypePowerThreshold(
      this._config.charging_type_power_ac_max_w,
      DEFAULT_CONFIG.charging_type_power_ac_max_w
    );
    this._config.charging_cost_mode = normalizeChargingCostMode(this._config.charging_cost_mode);
    this._config.require_unlock_pin = normalizeUnlockPinEnabled(this._config.require_unlock_pin);
    this._config.unlock_pin_code = normalizeUnlockPinCode(this._config.unlock_pin_code);
    this._config.category_order = this._normalizeCategoryOrder(this._config.category_order);
    this._config.tire_pressure_unit = normalizeTirePressureUnit(this._config.tire_pressure_unit);
    this._config.image_base_path = normalizeImageBasePath(this._config.image_base_path);
    this._config.custom_entities = normalizeCustomEntities(this._config.custom_entities);
    this._config.custom_entity_names = pruneCustomEntityNames(
      this._config.custom_entity_names,
      this._config.custom_entities
    );
    this._config.custom_entity_icons = pruneCustomEntityIcons(
      this._config.custom_entity_icons,
      this._config.custom_entities
    );
    this._config.refresh_interval_seconds = this._normalizeRefreshInterval(this._config.refresh_interval_seconds);
    this._config.title_font_size = this._normalizeTitleFontSize(this._config.title_font_size);
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
    }
    this._lastRenderSnapshot = "";
    this._restartAutoRefreshLoop();
    const storedCategory = this._loadStoredCategory();
    this._activeCategory = storedCategory || this._activeCategory || "summary";
    if (!this._seatUiOverrides) {
      this._seatUiOverrides = {};
    }
    this._confirmation = null;
    this._locationMapDialog = null;
    this._customEntitiesDialogOpen = false;
    this._chargingCostDialogOpen = false;
    this._buttonFeedbacks = new Map();
    if (!this._config.show_external_entities) {
      this._customEntitiesDialogOpen = false;
    }
    if (!this._config.show_charging_cost) {
      this._chargingCostDialogOpen = false;
      this._stopDialogsLiveLoop();
    }
    this._translations = FALLBACK_I18N;
    this._loadTranslations();
    this._render();
  }

  _normalizeCategoryOrder(order) {
    const base = CATEGORY_DEFS.map((c) => c.key);
    if (!Array.isArray(order) || order.length === 0) return [...base];
    const cleaned = order.filter((k) => base.includes(k));
    for (const k of base) {
      if (!cleaned.includes(k)) cleaned.push(k);
    }
    return cleaned;
  }

  _storageCategoryKey() {
    const prefix = this._config?.entity_prefix || "auto";
    const profile = this._config?.vehicle_profile || "default";
    const title = this._config?.title || "byd";
    const path = window?.location?.pathname || "";
    return `mibyd:last-category:${path}:${profile}:${prefix}:${title}`;
  }

  _loadStoredCategory() {
    try {
      const key = this._storageCategoryKey();
      const stored = window.localStorage.getItem(key);
      if (!stored) return null;
      const valid = CATEGORY_DEFS.some((cat) => cat.key === stored);
      return valid ? stored : null;
    } catch (_err) {
      return null;
    }
  }

  _persistActiveCategory(key) {
    try {
      if (!key) return;
      const valid = CATEGORY_DEFS.some((cat) => cat.key === key);
      if (!valid) return;
      window.localStorage.setItem(this._storageCategoryKey(), key);
    } catch (_err) {
      // no-op: storage might be blocked by browser policy
    }
  }

  _getRefreshEntityIds() {
    if (!this._config || !this._hass?.states) return [];
    const ids = new Set();
    for (const key of ALL_SLOT_KEYS) {
      const spec = SLOT_BY_KEY[key];
      if (spec.domains === ACTION_DOMAINS) continue;
      this._mapped(key).forEach((id) => ids.add(id));
    }
    normalizeExtraEntities(this._config.extra_entities).forEach((item) => ids.add(item.entity));
    this._customEntities().forEach((id) => ids.add(id));
    return [...ids].filter((id) => this._hass.states[id]);
  }

  _refreshStateEntities(force = false) {
    if (!this._hass || !this._config || !this._getAutoRefreshIntervalMs()) return;
    const now = Date.now();
    if (!force && this._lastRefreshRequestTs && now - this._lastRefreshRequestTs < 7000) {
      return;
    }
    const entityIds = this._getRefreshEntityIds();
    if (!entityIds.length) return;
    this._lastRefreshRequestTs = now;
    this._hass.callService("homeassistant", "update_entity", {
      entity_id: entityIds,
    });
  }

  _normalizeRefreshInterval(value) {
    const n = Number(value);
    if (!Number.isFinite(n) || n <= 0) return 0;
    return clamp(Math.round(n), 8, 3600);
  }

  _normalizeTitleFontSize(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return 46;
    return clamp(Math.round(n), 24, 72);
  }

  _getAutoRefreshIntervalMs() {
    const seconds = this._normalizeRefreshInterval(this._config?.refresh_interval_seconds);
    return seconds * 1000;
  }

  _schedulePostActionRefresh() {
    if (this._postActionTimers?.length) {
      this._postActionTimers.forEach((timer) => window.clearTimeout(timer));
    }
    if (!this._getAutoRefreshIntervalMs()) return;
    this._postActionTimers = [1200, 4200, 9000].map((delay) =>
      window.setTimeout(() => this._refreshStateEntities(true), delay)
    );
  }

  _startAutoRefreshLoop() {
    if (this._autoRefreshStarted || !this._getAutoRefreshIntervalMs()) return;
    this._autoRefreshStarted = true;
    this._onVisibilityRefresh = () => {
      if (document.visibilityState === "visible") this._refreshStateEntities(true);
    };
    document.addEventListener("visibilitychange", this._onVisibilityRefresh);
    this._autoRefreshTimer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        this._refreshStateEntities(false);
      }
    }, this._getAutoRefreshIntervalMs());
    this._refreshStateEntities(true);
  }

  _stopAutoRefreshLoop() {
    this._autoRefreshStarted = false;
    if (this._autoRefreshTimer) {
      window.clearInterval(this._autoRefreshTimer);
      this._autoRefreshTimer = null;
    }
    if (this._onVisibilityRefresh) {
      document.removeEventListener("visibilitychange", this._onVisibilityRefresh);
      this._onVisibilityRefresh = null;
    }
    if (this._postActionTimers?.length) {
      this._postActionTimers.forEach((timer) => window.clearTimeout(timer));
      this._postActionTimers = [];
    }
  }

  _restartAutoRefreshLoop() {
    this._stopAutoRefreshLoop();
    if (this.isConnected) this._startAutoRefreshLoop();
  }

  _isAnyDialogOpen() {
    return Boolean(this._confirmation || this._locationMapDialog || this._customEntitiesDialogOpen || this._chargingCostDialogOpen);
  }

  _refreshLocationMapDialogData() {
    if (!this._locationMapDialog) return false;
    const coords = this._getLocationCoordinates();
    if (!coords) {
      if (!this._locationMapDialog.hasCoordinates) return false;
      this._locationMapDialog = {
        hasCoordinates: false,
        embedUrl: "",
        externalUrl: "",
      };
      return true;
    }

    const nextDialog = {
      hasCoordinates: true,
      embedUrl: this._buildOsmEmbedUrl(coords.lat, coords.lon),
      externalUrl: this._buildExternalMapUrl(coords.lat, coords.lon),
      lat: coords.lat,
      lon: coords.lon,
    };
    const prev = this._locationMapDialog;
    const unchanged =
      prev?.hasCoordinates &&
      Math.abs((prev.lat ?? 0) - nextDialog.lat) < 0.000001 &&
      Math.abs((prev.lon ?? 0) - nextDialog.lon) < 0.000001;
    if (unchanged) return false;
    this._locationMapDialog = nextDialog;
    return true;
  }

  _startDialogsLiveLoop() {
    if (this._dialogsLiveTimer) return;
    this._dialogsLiveTimer = window.setInterval(() => {
      if (!this._isAnyDialogOpen()) {
        this._stopDialogsLiveLoop();
        return;
      }
      if (document.visibilityState !== "visible") return;
      this._refreshStateEntities(false);
      // Solo redibujar si hace falta: así el mapa no se recarga cada 5 segundos.
      const mapChanged = this._refreshLocationMapDialogData();
      if (mapChanged || this._chargingCostDialogOpen) this._render();
    }, 5000);
  }

  _stopDialogsLiveLoop() {
    if (!this._dialogsLiveTimer) return;
    window.clearInterval(this._dialogsLiveTimer);
    this._dialogsLiveTimer = null;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const nextSnapshot = this._buildRenderSnapshot();
    if (nextSnapshot === this._lastRenderSnapshot) return;
    this._lastRenderSnapshot = nextSnapshot;
    this._render();
  }

  connectedCallback() {
    this._startAutoRefreshLoop();
  }

  disconnectedCallback() {
    this._stopAutoRefreshLoop();
    this._stopDialogsLiveLoop();
  }

  getCardSize() {
    return 14;
  }

  getGridOptions() {
    return {
      rows: "auto",
      columns: 12,
      min_columns: 6,
    };
  }

  _snapshotStateValue(logicalKey) {
    const eid = this._resolveEntity(logicalKey);
    if (!eid || !this._hass?.states?.[eid]) return `${logicalKey}:na`;
    const state = this._hass.states[eid];
    const attrs = state.attributes || {};

    if (logicalKey === "climate") {
      return `${logicalKey}:${state.state}|${attrs.temperature ?? ""}|${attrs.min_temp ?? ""}|${attrs.max_temp ?? ""}|${attrs.preset_mode ?? ""}|${attrs.hvac_mode ?? ""}`;
    }
    if (logicalKey === "location") {
      return `${logicalKey}:${state.state}|${attrs.latitude ?? ""}|${attrs.longitude ?? ""}|${attrs.gps_speed ?? ""}`;
    }
    if (logicalKey === "battery_power") {
      return `${logicalKey}:${state.state}|${attrs.unit_of_measurement ?? ""}`;
    }
    if (logicalKey === "charging_energy") {
      return `${logicalKey}:${state.state}|${attrs.unit_of_measurement ?? ""}`;
    }
    return `${logicalKey}:${state.state}`;
  }

  _buildRenderSnapshot() {
    if (!this._hass || !this._config) return "no-data";
    const values = this._allConfiguredIds().map((id) => {
      const st = this._hass.states?.[id];
      if (!st) return `${id}:na`;
      const attrs = st.attributes || {};
      return `${id}:${st.state}|${SNAPSHOT_ATTRS.map((k) => JSON.stringify(attrs[k] ?? "")).join("|")}`;
    });
    if (this._isChargingStateActive(this._state("charging")?.state)) {
      values.push(`charging-elapsed-minute:${Math.floor(Date.now() / 60000)}`);
    }
    values.push(`bands:${this._bandVersion || 0}`);
    values.push(`lang:${this._language()}`);
    values.push(`cat:${this._activeCategory || "summary"}`);
    return values.join("||");
  }


  _seatPassengerMode() {
    return normalizeSeatPassengerMode(this._config?.seat_passenger_mode, Boolean(this._config?.show_seat_cooling));
  }

  _isSeatCoolingEnabled() {
    return this._seatPassengerMode() === "cool" || this._seatPassengerMode() === "both";
  }

  _isHybridProfile() {
    const profileKey = String(this._config?.vehicle_profile || "").trim().toLowerCase();
    return this._config?.hybrid === true || HYBRID_PROFILE_KEYS.has(profileKey);
  }

  _resolveEntity(logicalKey) {
    return this._mapped(logicalKey)[0] || null;
  }

  _preferredSuffixesForLogicalKey(logicalKey, suffixes) {
    const ordered = Array.isArray(suffixes) ? [...suffixes] : [];
    const coolingMap = {
      driver_seat_heat: [
        "driver_seat_ventilation",
        "ventilazione_sedile_conducente",
        "sitzbeluftung_fahrer",
        "sitzbelueftung_fahrer",
        "ventilacion_del_asiento_del_conductor",
        "ventilation_du_siege_conducteur",
      ],
      passenger_seat_heat: [
        "passenger_seat_ventilation",
        "ventilazione_sedile_passeggero",
        "sitzbeluftung_beifahrer",
        "sitzbelueftung_beifahrer",
        "ventilacion_del_asiento_del_pasajero",
        "ventilation_du_siege_passager",
      ],
    };
    const coolingSuffixes = coolingMap[logicalKey];
    if (!coolingSuffixes || !coolingSuffixes.some((s) => ordered.includes(s))) return ordered;
    const coolingList = coolingSuffixes.filter((s) => ordered.includes(s));
    const withoutCooling = ordered.filter((suffix) => !coolingSuffixes.includes(suffix));
    const mode = this._seatPassengerMode();
    if (mode === "both") {
      return ordered; // include both
    }
    if (mode === "cool") {
      return [...coolingList, ...withoutCooling];
    }
    return [...withoutCooling, ...coolingList];
  }

  _profileImage(profileKey) {
    const key = normalizeVehicleProfile(profileKey);
    const basePath = (this._config.image_base_path || DEFAULT_IMAGE_BASE_PATH).replace(/\/$/, "");
    const localMap = {
      atto3: `${basePath}/bydatoo3.png`,
      atto3Evo: `${basePath}/bydatto3evo.png`,
      seal: `${basePath}/seal.png`,
      dolphin: `${basePath}/byd_dolphin.png`,
      sealion7: `${basePath}/sealion.png`,
      atto2: `${basePath}/ATTO2.png`,
      seal5: `${basePath}/byd_seal.png`,
      dolphin_surf: `${basePath}/dolphin_surf.png`,
      tang: `${basePath}/TANG.png`,
    };
    return localMap[key] || null;
  }

  _language() {
    return this._config?.language || DEFAULT_CONFIG.language || "es";
  }

  _t(key) {
    return this._translations?.[key] || FALLBACK_I18N[key] || key;
  }

  _ta(key) {
    const lang = this._language();
    return ALERT_I18N[lang]?.[key] || this._translations?.[key] || FALLBACK_I18N[key] || key;
  }

  _boolLabel(state) {
    if (state === "on") return this._t("yes");
    if (state === "off") return this._t("no");
    if (state === "locked") return this._t("locked");
    if (state === "unlocked") return this._t("unlocked");
    return this._t("not_available");
  }

  _openClosedLabel(state, feminine = false) {
    if (state !== "on" && state !== "off") return this._t("not_available");
    // En español concuerda con "Puertas" (femenino) y "Vidrios" (masculino).
    if (this._language() === "es") return `${state === "on" ? "Abiert" : "Cerrad"}${feminine ? "as" : "os"}`;
    return this._t(state === "on" ? "state_open" : "state_closed");
  }

  _tirePressureUnit() {
    return normalizeTirePressureUnit(this._config?.tire_pressure_unit);
  }

  _tirePressureUnitLabel(unit) {
    if (unit === "kpa") return this._t("tire_unit_kpa");
    return this._t("tire_unit_psi");
  }

  _normalizePressureSensorUnit(rawUnit) {
    const unit = String(rawUnit || "").trim().toLowerCase().replace(/\s+/g, "");
    if (!unit) return null;
    if (unit === "kpa" || unit === "kilopascal" || unit === "kilopascals") return "kpa";
    if (unit === "psi") return "psi";
    if (unit === "bar") return "bar";
    return null;
  }

  _convertPressureUnit(value, fromUnit, toUnit) {
    if (!Number.isFinite(value)) return null;
    if (fromUnit === toUnit) return value;

    let kpa = value;
    if (fromUnit === "psi") kpa = value * 6.89476;
    if (fromUnit === "bar") kpa = value * 100;

    if (toUnit === "kpa") return kpa;
    if (toUnit === "psi") return kpa * 0.145038;
    if (toUnit === "bar") return kpa / 100;
    return value;
  }

  _tirePressureDisplayValue(logicalKey, unit) {
    const state = this._state(logicalKey);
    const value = toNumber(state?.state);
    if (value === null) return null;
    const sourceUnit = this._normalizePressureSensorUnit(state?.attributes?.unit_of_measurement) || "kpa";
    const converted = this._convertPressureUnit(value, sourceUnit, unit);
    return Number.isFinite(converted) ? converted : null;
  }

  _tirePressureThresholds(unit) {
    if (unit === "kpa") {
      return {
        critical: 28 * 6.89476,
        low: 30 * 6.89476,
      };
    }
    return { critical: 28, low: 30 };
  }

  _formatTirePressure(value, unit) {
    if (!Number.isFinite(value)) return "-";
    return unit === "kpa" ? value.toFixed(0) : value.toFixed(1);
  }

  _isTruthyState(raw) {
    const value = String(raw || "").trim().toLowerCase();
    if (!value) return false;
    const falseLike = new Set([
      "off",
      "false",
      "0",
      "none",
      "idle",
      "inactive",
      "unknown",
      "unavailable",
      "no_data",
      "none_selected",
      "none_selected_",
      "כבוי",
      "לא פעיל",
    ]);
    if (falseLike.has(value)) return false;
    return true;
  }

  _isClimateActive(raw) {
    const value = String(raw || "").trim().toLowerCase();
    if (!value) return false;
    const activeValues = new Set([
      "on",
      "auto",
      "cool",
      "heat",
      "heat_cool",
      "dry",
      "fan_only",
      "heating",
      "cooling",
      "preheating",
      "ventilation",
    ]);
    if (activeValues.has(value)) return true;
    return this._isTruthyState(value);
  }

  _isSeatHeatActive(raw) {
    const value = normText(raw);
    if (!value) return false;
    if (["off", "0", "none", "no_data", "unknown", "unavailable", "apagado", "apagada"].includes(value)) return false;
    return this._isTruthyState(raw);
  }

  _isChargingStateActive(raw) {
    const value = normText(raw);
    if (!value || value === "unknown" || value === "unavailable") return false;
    const custom = normalizeStringList(this._config?.charging_active_states).map(normText);
    if (custom.length) return custom.includes(value);
    if (/not[_ ]?charg|discharg|descarg|^no |complet|finish|finaliz|disconnect|desconect|wait|espera/.test(value)) return false;
    if (["on", "true", "1", "charging", "charge", "active", "in_progress", "in progress", "en carga"].includes(value)) return true;
    return value.includes("charging") || value.includes("cargando");
  }

  _seatControlOptions(seatState, entityId = "") {
    const attrs = seatState?.attributes || {};
    const domain = domainOf(entityId);
    if (domain === "number" || domain === "input_number") {
      const min = toNumber(attrs.min) ?? 0;
      const max = toNumber(attrs.max) ?? 3;
      const step = toNumber(attrs.step) || 1;
      const count = Math.floor((max - min) / step) + 1;
      if (count > 1 && count <= 8) return Array.from({ length: count }, (_, i) => String(Number((min + i * step).toFixed(3))));
      return [String(min), String(max)];
    }
    if (domain === "switch" || domain === "input_boolean") return ["off", "on"];
    const rawOptions = Array.isArray(attrs.options) ? attrs.options : [];
    const normalized = [];
    for (const option of rawOptions) {
      const value = String(option || "").trim();
      if (!value) continue;
      const lower = value.toLowerCase();
      if (normalized.some((entry) => entry.toLowerCase() === lower)) continue;
      normalized.push(value);
    }
    const isVentSlot =
      String(entityId).includes("ventila") ||
      ["driver_seat_ventilation", "passenger_seat_ventilation"].some((k) => this._resolveEntity(k) === entityId);
    const showSeatCooling = this._isSeatCoolingEnabled() || isVentSlot;
    const filtered = normalized.filter((option) => showSeatCooling || !this._isSeatCoolingOption(option));
    if (filtered.length) return filtered;
    if (normalized.length) return [];
    return ["off", "low", "high"];
  }

  _isSeatCoolingOption(option) {
    const normalized = String(option || "").trim().toLowerCase();
    if (!normalized) return false;
    return ["cool", "cooling", "max_cool", "cold", "vent", "ventilation", "fan", "קירור", "אוורור"].includes(normalized);
  }

  _seatOptionLabel(option) {
    const normalized = String(option || "").trim().toLowerCase();
    const translated = this._t(`level_${normalized}`);
    if (translated && translated !== `level_${normalized}`) return translated;
    return String(option || "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (match) => match.toUpperCase());
  }

  _seatOptionTone(option) {
    const normalized = normText(option);
    if (!normalized) return "";
    if (["off", "0", "none", "none_selected", "apagado", "apagada", "כבוי"].includes(normalized)) return "off";
    if (["low", "1", "bajo", "baja"].includes(normalized)) return "low";
    if (["medium", "mid", "middle", "2", "medio", "media"].includes(normalized)) return "medium";
    if (["high", "3", "on", "heat", "heating", "max_heat", "warm", "hot", "alto", "alta", "encendido"].includes(normalized)) return "high";
    if (["cool", "cooling", "max_cool", "cold", "vent", "ventilation", "fan", "ventilacion", "frio"].includes(normalized)) return "cool";
    return normalized.replace(/[^a-z0-9_-]/g, "-");
  }

  _loadTranslations() {
    this._translations = buildTranslations(this._language());
  }

  _state(logicalKey) {
    const ids = this._mapped(logicalKey);
    const states = this._hass?.states;
    if (!states) return null;
    const found = ids.filter((id) => states[id]);
    if (!found.length) return null;
    const first = states[found[0]];

    const kind = STATE_KINDS[logicalKey];
    if (kind) {
      const invert = this._isInverted(logicalKey);
      const values = found.map((id) => canonicalState(kind, id, states[id], invert));
      const complete = found.length === ids.length;
      let state = "unavailable";
      if (kind === "lock") {
        if (values.includes("unlocked")) state = "unlocked";
        else if (complete && values.every((v) => v === "locked")) state = "locked";
      } else if (values.includes("on")) {
        state = "on";
      } else if (complete && values.every((v) => v === "off")) {
        state = "off";
      }
      return { ...first, state };
    }

    if (SEAT_KEYS.has(logicalKey) && ["number", "input_number"].includes(domainOf(found[0])) && toNumber(first.state) !== null) {
      return { ...first, state: String(Number(first.state)) };
    }
    return first;
  }

  _isChargingCostVisible() {
    return normalizeChargingCostEnabled(this._config?.show_charging_cost);
  }

  _isTrunkButtonVisible() {
    return normalizeTrunkButtonEnabled(this._config?.show_trunk_button);
  }

  _isShutdownButtonVisible() {
    return normalizeShutdownButtonEnabled(this._config?.show_shutdown_button);
  }

  _chargingCostPerKwh() {
    return normalizeChargingCostPerKwh(this._config?.charging_cost_per_kwh);
  }

  _chargingCostMode() {
    return normalizeChargingCostMode(this._config?.charging_cost_mode);
  }

  _chargingTypeDefault() {
    return normalizeChargingTypeDefault(this._config?.charging_type_default);
  }

  _chargingCostPerKwhByType(type) {
    const generic = this._chargingCostPerKwh();
    const acRate = normalizeChargingCostPerKwh(this._config?.charging_cost_per_kwh_ac);
    const dcRate = normalizeChargingCostPerKwh(this._config?.charging_cost_per_kwh_dc);
    if (type === "ac" && acRate > 0) return acRate;
    if (type === "dc" && dcRate > 0) return dcRate;
    return generic;
  }

  _chargingTypeInferFromPowerEnabled() {
    return normalizeChargingTypeInferFromPower(this._config?.charging_type_infer_from_power);
  }

  _chargingTypePowerThresholds() {
    const minW = normalizeChargingTypePowerThreshold(
      this._config?.charging_type_power_ac_min_w,
      DEFAULT_CONFIG.charging_type_power_ac_min_w
    );
    const maxWRaw = normalizeChargingTypePowerThreshold(
      this._config?.charging_type_power_ac_max_w,
      DEFAULT_CONFIG.charging_type_power_ac_max_w
    );
    const maxW = Math.max(maxWRaw, minW);
    return { minW, maxW };
  }

  _chargingPowerWatts() {
    const batteryPowerState = this._state("battery_power");
    const value = toNumber(batteryPowerState?.state);
    if (value === null) return null;
    const unitRaw = String(batteryPowerState?.attributes?.unit_of_measurement || "w")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "");
    const absValue = Math.abs(value);
    if (["w", "watt", "watts"].includes(unitRaw)) return absValue;
    if (["kw", "kilowatt", "kilowatts"].includes(unitRaw)) return absValue * 1000;
    if (["mw", "megawatt", "megawatts"].includes(unitRaw)) return absValue * 1000000;
    return absValue;
  }

  _chargingCostStorageKey() {
    const prefix = this._config?.entity_prefix || "auto";
    const profile = this._config?.vehicle_profile || "default";
    const path = window?.location?.pathname || "";
    return `mibyd:charging-cost:${path}:${profile}:${prefix}`;
  }

  _chargingDurationStorageKey() {
    const prefix = this._config?.entity_prefix || "auto";
    const profile = this._config?.vehicle_profile || "default";
    const path = window?.location?.pathname || "";
    return `mibyd:charging-duration:${path}:${profile}:${prefix}`;
  }

  _currentMonthKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  }

  _loadChargingMonthlyTracker() {
    try {
      const raw = window.localStorage.getItem(this._chargingCostStorageKey());
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      return parsed;
    } catch (_err) {
      return null;
    }
  }

  _saveChargingMonthlyTracker(data) {
    try {
      window.localStorage.setItem(this._chargingCostStorageKey(), JSON.stringify(data));
    } catch (_err) {
      // no-op: storage might be blocked by browser policy
    }
  }

  _loadChargingDurationTracker() {
    try {
      const raw = window.localStorage.getItem(this._chargingDurationStorageKey());
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      return parsed;
    } catch (_err) {
      return null;
    }
  }

  _saveChargingDurationTracker(data) {
    try {
      window.localStorage.setItem(this._chargingDurationStorageKey(), JSON.stringify(data));
    } catch (_err) {
      // no-op: storage might be blocked by browser policy
    }
  }

  _stateTimestampMs(value) {
    if (!value) return null;
    const ts = Date.parse(String(value));
    if (!Number.isFinite(ts)) return null;
    return ts;
  }

  _normalizeChargingTypeValue(rawValue, entityId = "") {
    const raw = String(rawValue || "").trim().toLowerCase();
    if (!raw || raw === "unknown" || raw === "unavailable") return null;
    const directDc = [
      "dc",
      "direct_current",
      "directcurrent",
      "fast",
      "fast_charge",
      "fast_charging",
      "rapid",
      "super_fast",
      "ultra_fast",
    ];
    const directAc = [
      "ac",
      "alternating_current",
      "alternatingcurrent",
      "slow",
      "slow_charge",
      "slow_charging",
      "normal",
      "home",
      "level1",
      "level2",
      "level_1",
      "level_2",
    ];
    if (directDc.includes(raw)) return "dc";
    if (directAc.includes(raw)) return "ac";

    if (raw === "on" || raw === "off" || raw === "true" || raw === "false") {
      const id = String(entityId || "").toLowerCase();
      if (id.includes("dc")) return "dc";
      if (id.includes("ac")) return "ac";
      if (id.includes("fast")) return "dc";
      if (id.includes("rapid")) return "dc";
      if (id.includes("slow")) return "ac";
    }

    if (raw.includes("dc") || raw.includes("fast") || raw.includes("rapid")) return "dc";
    if (raw.includes("ac") || raw.includes("slow") || raw.includes("home")) return "ac";
    return null;
  }

  _monthlyChargingEnergyKwh(sensorEnergyKwh) {
    const monthKey = this._currentMonthKey();
    const stored = this._loadChargingMonthlyTracker();
    const tracker =
      stored && typeof stored === "object"
        ? {
            monthKey: String(stored.monthKey || ""),
            totalKwh: toFiniteNumberOrNull(stored.totalKwh) ?? 0,
            lastEnergyKwh: toFiniteNumberOrNull(stored.lastEnergyKwh),
          }
        : { monthKey, totalKwh: 0, lastEnergyKwh: null };

    let changed = false;
    if (tracker.monthKey !== monthKey) {
      tracker.monthKey = monthKey;
      tracker.totalKwh = 0;
      tracker.lastEnergyKwh = Number.isFinite(sensorEnergyKwh) ? sensorEnergyKwh : null;
      changed = true;
    } else if (Number.isFinite(sensorEnergyKwh)) {
      if (tracker.lastEnergyKwh === null) {
        tracker.lastEnergyKwh = sensorEnergyKwh;
        changed = true;
      } else {
        const delta = sensorEnergyKwh - tracker.lastEnergyKwh;
        if (delta > 0) {
          tracker.totalKwh += delta;
          changed = true;
        }
        if (Math.abs(sensorEnergyKwh - tracker.lastEnergyKwh) > 0.000001) {
          tracker.lastEnergyKwh = sensorEnergyKwh;
          changed = true;
        }
      }
    }

    tracker.totalKwh = Math.max(0, tracker.totalKwh);
    if (changed) this._saveChargingMonthlyTracker(tracker);
    return { monthKey: tracker.monthKey, totalKwh: tracker.totalKwh, lastEnergyKwh: tracker.lastEnergyKwh };
  }

  _formatChargingPeriodLabel(monthKey) {
    const raw = String(monthKey || "").trim();
    const match = raw.match(/^(\d{4})-(\d{2})$/);
    if (!match) return raw || "-";
    const [, year, month] = match;
    return `${month}/${year}`;
  }

  _normalizeEnergySensorUnit(rawUnit) {
    const unit = String(rawUnit || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "");
    if (!unit) return null;
    if (["kwh", "kw/h", "kilo watthour", "kilowatthour", "kilowatt-hour"].includes(unit)) return "kwh";
    if (["wh", "watthour", "watt-hour"].includes(unit)) return "wh";
    if (["mwh", "megawatthour", "megawatt-hour"].includes(unit)) return "mwh";
    return null;
  }

  _convertEnergyUnit(value, fromUnit, toUnit) {
    if (!Number.isFinite(value)) return null;
    if (fromUnit === toUnit) return value;

    let kwh = value;
    if (fromUnit === "wh") kwh = value / 1000;
    if (fromUnit === "mwh") kwh = value * 1000;

    if (toUnit === "kwh") return kwh;
    if (toUnit === "wh") return kwh * 1000;
    if (toUnit === "mwh") return kwh / 1000;
    return value;
  }

  _chargingEnergyKwh() {
    const chargingEnergyState = this._state("charging_energy");
    const value = toNumber(chargingEnergyState?.state);
    if (value === null) return null;
    const sourceUnit = this._normalizeEnergySensorUnit(chargingEnergyState?.attributes?.unit_of_measurement) || "kwh";
    const converted = this._convertEnergyUnit(value, sourceUnit, "kwh");
    if (!Number.isFinite(converted)) return null;
    return converted;
  }

  _chargingTypeData() {
    const typeState = this._state("charging_type");
    const entityId = this._resolveEntity("charging_type") || "";
    let detected =
      this._normalizeChargingTypeValue(typeState?.state, entityId) ||
      this._normalizeChargingTypeValue(typeState?.attributes?.charging_type, entityId) ||
      this._normalizeChargingTypeValue(typeState?.attributes?.charge_type, entityId) ||
      this._normalizeChargingTypeValue(typeState?.attributes?.charger_type, entityId) ||
      this._normalizeChargingTypeValue(typeState?.attributes?.charging_mode, entityId) ||
      this._normalizeChargingTypeValue(typeState?.attributes?.mode, entityId);
    let source = typeState && detected ? "sensor" : "";

    if (!detected && this._chargingTypeInferFromPowerEnabled() && this._isChargingStateActive(this._state("charging")?.state)) {
      const powerW = this._chargingPowerWatts();
      const { minW, maxW } = this._chargingTypePowerThresholds();
      if (Number.isFinite(powerW)) {
        if (powerW > maxW) {
          detected = "dc";
          source = "power";
        } else if (powerW >= minW && powerW <= maxW) {
          detected = "ac";
          source = "power";
        }
      }
    }

    if (!detected) detected = this._chargingTypeDefault();
    if (!source) source = "default";

    return {
      type: detected,
      label: detected === "dc" ? "DC" : "AC",
      source,
    };
  }

  _estimatedEnergyFromPowerKwh(durationData) {
    const isChargingNow = this._isChargingStateActive(this._state("charging")?.state);
    if (!isChargingNow) return null;
    if (!durationData?.isCharging) return null;
    const powerW = this._chargingPowerWatts();
    if (!Number.isFinite(powerW) || powerW <= 0) return null;
    const durationSeconds = toFiniteNumberOrNull(durationData?.durationSeconds);
    if (!Number.isFinite(durationSeconds) || durationSeconds < 0) return null;
    return (powerW / 1000) * (durationSeconds / 3600);
  }

  _chargingCostData(durationData = null) {
    if (this._bandTariffEnabled()) return this._chargingBandCostData();
    if (this._bandCustomActive()) return this._chargingRangeFlatData();
    const rawEnergyKwh = this._chargingEnergyKwh();
    const mode = this._chargingCostMode();
    const monthly = this._monthlyChargingEnergyKwh(rawEnergyKwh);
    const duration = durationData || this._chargingDurationData();
    const powerEstimatedKwh = this._estimatedEnergyFromPowerKwh(duration);
    const hasSensorEnergy = Number.isFinite(rawEnergyKwh);
    const monthlyEnergyKwh = Number.isFinite(monthly?.totalKwh) ? monthly.totalKwh : null;
    const hasMonthlyEnergy = Number.isFinite(monthlyEnergyKwh) && (hasSensorEnergy || monthlyEnergyKwh > 0);
    const cachedSensorEnergyKwh = Number.isFinite(monthly?.lastEnergyKwh) ? monthly.lastEnergyKwh : null;
    const hasCachedSensorEnergy =
      !hasSensorEnergy && !duration?.isCharging && Number.isFinite(cachedSensorEnergyKwh) && cachedSensorEnergyKwh > 0;
    let energyKwh = null;
    let energySource = "none";
    if (mode === "monthly" && hasMonthlyEnergy) {
      energyKwh = monthlyEnergyKwh;
      energySource = hasSensorEnergy ? "sensor_monthly" : "sensor_monthly_cached";
    } else if (mode !== "monthly" && hasSensorEnergy) {
      energyKwh = rawEnergyKwh;
      energySource = "sensor";
    } else if (mode !== "monthly" && hasCachedSensorEnergy) {
      energyKwh = cachedSensorEnergyKwh;
      energySource = "sensor_cached";
    } else if (Number.isFinite(powerEstimatedKwh)) {
      energyKwh = powerEstimatedKwh;
      energySource = "power_estimate";
    }
    const chargingType = this._chargingTypeData();
    const rate = this._chargingCostPerKwhByType(chargingType.type);
    const hasEnergy = Number.isFinite(energyKwh);
    return {
      energyKwh: hasEnergy ? energyKwh : null,
      ratePerKwh: rate,
      totalCost: hasEnergy ? energyKwh * rate : null,
      hasEnergy,
      chargingType: chargingType.type,
      chargingTypeLabel: chargingType.label,
      chargingTypeSource: chargingType.source,
      energySource,
      mode,
      monthKey: monthly.monthKey,
    };
  }

  _chargingDurationData() {
    const chargingState = this._state("charging");
    const isCharging = this._isChargingStateActive(chargingState?.state);
    const nowMs = Date.now();
    const lastChangedMs = this._stateTimestampMs(chargingState?.last_changed);
    const stored = this._loadChargingDurationTracker();
    const tracker =
      stored && typeof stored === "object"
        ? {
            activeStartMs: toFiniteNumberOrNull(stored.activeStartMs),
            lastDurationSec: toFiniteNumberOrNull(stored.lastDurationSec),
            lastKnownState: String(stored.lastKnownState || ""),
          }
        : { activeStartMs: null, lastDurationSec: null, lastKnownState: "" };

    let changed = false;
    if (tracker.activeStartMs !== null && tracker.activeStartMs < 946684800000) {
      tracker.activeStartMs = null;
      changed = true;
    }
    if (tracker.lastDurationSec !== null && tracker.lastDurationSec > 2678400) {
      tracker.lastDurationSec = null;
      changed = true;
    }

    if (isCharging) {
      if (tracker.activeStartMs === null) {
        tracker.activeStartMs = Number.isFinite(lastChangedMs) ? lastChangedMs : nowMs;
        changed = true;
      } else if (tracker.activeStartMs > nowMs) {
        tracker.activeStartMs = nowMs;
        changed = true;
      }
      if (tracker.lastKnownState !== "on") {
        tracker.lastKnownState = "on";
        changed = true;
      }
      if (changed) this._saveChargingDurationTracker(tracker);
      const durationSeconds = Math.max(0, Math.floor((nowMs - tracker.activeStartMs) / 1000));
      return { durationSeconds, hasDuration: true, isCharging: true };
    }

    if (tracker.activeStartMs !== null) {
      const endMs = Number.isFinite(lastChangedMs) ? Math.max(lastChangedMs, tracker.activeStartMs) : nowMs;
      tracker.lastDurationSec = Math.max(0, Math.floor((endMs - tracker.activeStartMs) / 1000));
      tracker.activeStartMs = null;
      changed = true;
    }
    if (tracker.lastKnownState !== "off") {
      tracker.lastKnownState = "off";
      changed = true;
    }
    if (changed) this._saveChargingDurationTracker(tracker);
    return {
      durationSeconds: Number.isFinite(tracker.lastDurationSec) ? tracker.lastDurationSec : null,
      hasDuration: Number.isFinite(tracker.lastDurationSec),
      isCharging: false,
    };
  }

  _formatDurationLabel(totalSeconds) {
    if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "-";
    const seconds = Math.floor(totalSeconds);
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;
    if (hours > 0) {
      return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
    }
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  _isUnlockPinRequired() {
    return normalizeUnlockPinEnabled(this._config?.require_unlock_pin);
  }

  _configuredUnlockPin() {
    return normalizeUnlockPinCode(this._config?.unlock_pin_code);
  }

  _validateUnlockPin(inputValue) {
    if (!this._isUnlockPinRequired()) return { ok: true, error: "" };
    const expectedPin = this._configuredUnlockPin();
    if (expectedPin.length < 4) return { ok: false, error: this._t("unlock_pin_not_configured") };
    const providedPin = normalizeUnlockPinCode(inputValue);
    if (!providedPin) return { ok: false, error: this._t("unlock_pin_required") };
    if (providedPin !== expectedPin) return { ok: false, error: this._t("unlock_pin_incorrect") };
    return { ok: true, error: "" };
  }

  _setConfirmationPinValue(value, error = "") {
    if (!this._confirmation) return;
    this._confirmation = {
      ...this._confirmation,
      pinValue: normalizeUnlockPinCode(value),
      pinError: error || "",
    };
    this._render();
  }

  _applyConfirmationPinKey(key) {
    if (!this._confirmation) return;
    const current = normalizeUnlockPinCode(this._confirmation.pinValue);
    if (key === "clear") {
      this._setConfirmationPinValue("", "");
      return;
    }
    if (key === "backspace") {
      this._setConfirmationPinValue(current.slice(0, -1), "");
      return;
    }
    if (!/^\d$/.test(String(key))) return;
    this._setConfirmationPinValue(`${current}${key}`, "");
  }

  _submitConfirmation() {
    if (!this._confirmation) return;
    const type = this._confirmation.type;
    const isUnlockType = type === "unlock" || type === "unlock_entity";
    if (isUnlockType) {
      const pinValue = this._confirmation.pinValue || "";
      const pinValidation = this._validateUnlockPin(pinValue);
      if (!pinValidation.ok) {
        this._setConfirmationPinValue(pinValue, pinValidation.error);
        return;
      }
    }
    if (type === "unlock") {
      this._callLock("lock", true);
    } else if (type === "unlock_entity" && this._confirmation.entityId) {
      this._run(this._confirmation.entityId, "unlock");
    } else if (type === "trunk_open") {
      this._run(this._trunkAction(false), "open");
    } else if (type === "trunk_close") {
      this._run(this._trunkAction(true), "close");
    } else if (type === "shutdown_vehicle") {
      this._callButton("shutdown_vehicle");
    } else {
      return;
    }
    this._hideConfirmation();
  }

  _callToggle(logicalKey) {
    if (logicalKey === "lock") {
      if (this._state("lock")?.state === "locked") this._showConfirmation("unlock", { key: "lock" });
      else this._callLock("lock", false);
      return;
    }
    const action = logicalKey === "battery_heat" ? this._resolveEntity("battery_heat_action") : null;
    this._run(action || this._resolveEntity(logicalKey), "toggle");
  }

  _callLock(_logicalKey, unlock) {
    const intent = unlock ? "unlock" : "lock";
    const action = this._resolveEntity(unlock ? "unlock_action" : "lock_action");
    if (action) {
      this._run(action, intent);
      return;
    }
    const eid = this._resolveEntity("lock");
    const domain = domainOf(eid);
    if (domain === "lock") this._run(eid, intent);
    else if (domain === "switch" || domain === "input_boolean") {
      const locked = !unlock;
      this._run(eid, (this._isInverted("lock") ? !locked : locked) ? "on" : "off");
    }
  }

  _showConfirmation(type, payload = {}) {
    this._confirmation = { type, pinValue: "", pinError: "", ...payload };
    this._startDialogsLiveLoop();
    this._render();
  }

  _hideConfirmation() {
    this._confirmation = null;
    if (!this._isAnyDialogOpen()) this._stopDialogsLiveLoop();
    this._render();
  }

  _callClimatePower(on) {
    const action = this._resolveEntity(on ? "climate_on" : "climate_off");
    if (action) {
      const shared = action === this._resolveEntity(on ? "climate_off" : "climate_on");
      this._run(action, shared && !on ? "off" : "on");
      return;
    }
    const eid = this._climateControlEntity();
    if (!eid || !this._hass) return;
    if (domainOf(eid) !== "climate") {
      this._run(eid, on ? "on" : "off");
      return;
    }
    const modes = this._hass.states?.[eid]?.attributes?.hvac_modes || [];
    const mode = on
      ? [this._config.climate_hvac_mode, "heat_cool", "auto", "cool", "heat"].find((m) => m && modes.includes(m))
      : "off";
    if (mode && (on || !modes.length || modes.includes("off"))) {
      this._hass.callService("climate", "set_hvac_mode", { entity_id: eid, hvac_mode: mode });
    } else {
      this._hass.callService("climate", on ? "turn_on" : "turn_off", { entity_id: eid });
    }
    this._schedulePostActionRefresh();
  }

  _callClimateSetTemp(temp) {
    const { entityId } = this._targetTemp();
    if (!entityId || !this._hass) return;
    const domain = domainOf(entityId);
    if (domain === "climate") {
      this._hass.callService("climate", "set_temperature", { entity_id: entityId, temperature: temp });
    } else {
      this._hass.callService(domain, "set_value", { entity_id: entityId, value: temp });
    }
    this._schedulePostActionRefresh();
  }

  _callClimatePreset(kind) {
    const action = this._resolveEntity(`max_${kind}`);
    if (action) {
      this._run(action, "on");
      return;
    }
    if (!this._canPreset(kind)) return;
    this._hass.callService("climate", "set_preset_mode", {
      entity_id: this._resolveEntity("climate"),
      preset_mode: this._presetName(kind),
    });
    this._schedulePostActionRefresh();
  }

  _callButton(logicalKey) {
    const intent = logicalKey === "close_windows" ? "close" : "on";
    this._run(this._resolveEntity(logicalKey), intent);
  }

  _customEntities() {
    if (!normalizeExternalEntitiesEnabled(this._config?.show_external_entities)) return [];
    return normalizeCustomEntities(this._config?.custom_entities);
  }

  _customEntityLabel(entityId) {
    const customName = String(this._config?.custom_entity_names?.[entityId] || "").trim();
    if (customName) return customName;
    const stateObj = this._hass?.states?.[entityId];
    const named = stateObj?.attributes?.friendly_name;
    if (named) return String(named);
    const objectId = entityId.includes(".") ? entityId.split(".")[1] : entityId;
    return String(objectId)
      .replace(/_/g, " ")
      .replace(/\b\w/g, (match) => match.toUpperCase());
  }

  _customEntityIcon(entityId) {
    const customIcon = String(this._config?.custom_entity_icons?.[entityId] || "").trim();
    if (customIcon) return customIcon;
    const stateObj = this._hass?.states?.[entityId];
    const icon = stateObj?.attributes?.icon;
    if (icon) return icon;
    const domain = String(entityId || "").split(".")[0] || "";
    const map = {
      script: "mdi:script-text-outline",
      scene: "mdi:palette-outline",
      light: "mdi:lightbulb",
      switch: "mdi:toggle-switch-outline",
      button: "mdi:gesture-tap-button",
      cover: "mdi:garage-variant",
      lock: "mdi:lock",
      fan: "mdi:fan",
      climate: "mdi:air-conditioner",
      media_player: "mdi:cast",
      input_boolean: "mdi:toggle-switch",
      automation: "mdi:robot",
    };
    return map[domain] || "mdi:flash";
  }

  _customEntityStateText(rawState) {
    const state = String(rawState || "").trim().toLowerCase();
    const known = {
      on: this._t("state_on"),
      off: this._t("state_off"),
      open: this._t("state_open"),
      closed: this._t("state_closed"),
      opening: this._t("state_opening"),
      closing: this._t("state_closing"),
      unavailable: this._t("state_unavailable"),
      unknown: this._t("state_unavailable"),
      playing: this._t("state_playing"),
      paused: this._t("state_paused"),
      locked: this._t("state_locked"),
      unlocked: this._t("state_unlocked"),
    };
    if (known[state]) return known[state];
    if (!state) return this._t("state_unavailable");
    return state
      .replace(/_/g, " ")
      .replace(/\b\w/g, (match) => match.toUpperCase());
  }

  _customEntityStatus(entityId) {
    const stateObj = this._hass?.states?.[entityId];
    if (!stateObj) {
      return { tone: "unavailable", label: this._t("state_unavailable"), active: false };
    }

    const [domain] = String(entityId || "").split(".");
    const state = String(stateObj.state || "").trim().toLowerCase();
    const unit = stateObj.attributes?.unit_of_measurement;

    const neverUsed = state === "unknown" && ["button", "input_button", "scene"].includes(domain);
    if (!state || (state === "unknown" && !neverUsed) || state === "unavailable") {
      return { tone: "unavailable", label: this._t("state_unavailable"), active: false };
    }

    if (domain === "lock") {
      if (state === "locked") return { tone: "active", label: this._t("state_locked"), active: true };
      if (state === "unlocked") return { tone: "warn", label: this._t("state_unlocked"), active: true };
      return { tone: "info", label: this._customEntityStateText(state), active: false };
    }

    if (domain === "cover") {
      if (state === "open") return { tone: "warn", label: this._t("state_open"), active: true };
      if (state === "closed") return { tone: "inactive", label: this._t("state_closed"), active: false };
      if (state === "opening") return { tone: "info", label: this._t("state_opening"), active: true };
      if (state === "closing") return { tone: "info", label: this._t("state_closing"), active: true };
      return { tone: "info", label: this._customEntityStateText(state), active: false };
    }

    if (domain === "media_player") {
      if (state === "playing") return { tone: "active", label: this._t("state_playing"), active: true };
      if (state === "paused") return { tone: "info", label: this._t("state_paused"), active: false };
      if (state === "off" || state === "idle") return { tone: "inactive", label: this._customEntityStateText(state), active: false };
      return { tone: "info", label: this._customEntityStateText(state), active: false };
    }

    if (domain === "climate") {
      if (state === "off") return { tone: "inactive", label: this._t("state_off"), active: false };
      return { tone: "active", label: this._customEntityStateText(state), active: true };
    }

    if (domain === "script" || domain === "automation") {
      if (state === "on") return { tone: "active", label: this._t("state_running"), active: true };
      if (state === "off") return { tone: "inactive", label: this._t("state_idle"), active: false };
      return { tone: "info", label: this._customEntityStateText(state), active: false };
    }

    if (domain === "scene" || domain === "button") {
      return { tone: "info", label: this._t("state_idle"), active: false };
    }

    if (state === "on") return { tone: "active", label: this._t("state_on"), active: true };
    if (state === "off") return { tone: "inactive", label: this._t("state_off"), active: false };
    if (state === "home") return { tone: "active", label: this._customEntityStateText(state), active: true };
    if (state === "not_home") return { tone: "inactive", label: this._customEntityStateText(state), active: false };

    const numeric = Number(stateObj.state);
    if (Number.isFinite(numeric)) {
      const formatted = unit ? `${numeric} ${unit}` : `${numeric}`;
      return { tone: "info", label: formatted, active: numeric > 0 };
    }

    return { tone: "info", label: this._customEntityStateText(stateObj.state), active: false };
  }

  _callCustomEntity(entityId) {
    if (!this._hass || !entityId) return;
    const domain = domainOf(entityId);
    if (domain === "lock") {
      if (this._hass.states?.[entityId]?.state === "locked") this._showConfirmation("unlock_entity", { entityId });
      else this._run(entityId, "lock");
      return;
    }
    if (ACTION_DOMAINS.includes(domain)) {
      this._run(entityId, ["button", "input_button", "script", "scene", "automation"].includes(domain) ? "on" : "toggle");
      return;
    }
    if (["climate", "media_player", "humidifier", "vacuum", "group"].includes(domain)) {
      this._hass.callService("homeassistant", "toggle", { entity_id: entityId });
      this._schedulePostActionRefresh();
      return;
    }
    // Sensores y similares: no se pueden "accionar", se muestra su detalle.
    this._showMoreInfo(entityId);
  }

  _showCustomEntitiesDialog() {
    if (!this._customEntities().length) return;
    this._customEntitiesDialogOpen = true;
    this._startDialogsLiveLoop();
    this._render();
  }

  _hideCustomEntitiesDialog() {
    if (!this._customEntitiesDialogOpen) return;
    this._customEntitiesDialogOpen = false;
    if (!this._isAnyDialogOpen()) this._stopDialogsLiveLoop();
    this._render();
  }

  _showChargingCostDialog() {
    if (!this._isChargingCostVisible()) return;
    this._bandRangeMode = "month";
    this._chargingCostDialogOpen = true;
    this._startDialogsLiveLoop();
    this._render();
  }

  _hideChargingCostDialog() {
    if (!this._chargingCostDialogOpen) return;
    this._bandRangeMode = "month";
    this._chargingCostDialogOpen = false;
    if (!this._isAnyDialogOpen()) this._stopDialogsLiveLoop();
    this._render();
  }

  _openMoreInfo(logicalKey) {
    const eid = this._resolveEntity(logicalKey);
    if (!eid) return;
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId: eid },
        bubbles: true,
        composed: true,
      })
    );
  }

  _parseCoordinateValue(value) {
    if (value === null || value === undefined) return null;
    if (typeof value === "number") return Number.isFinite(value) ? value : null;
    const raw = String(value).trim();
    if (!raw) return null;
    const normalized = raw.replace(",", ".");
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : null;
  }

  _getLocationCoordinates() {
    const locationState = this._state("location");
    const attrs = locationState?.attributes || {};
    let lat = this._parseCoordinateValue(attrs.latitude);
    let lon = this._parseCoordinateValue(attrs.longitude);

    if ((lat === null || lon === null) && locationState) {
      const raw = String(locationState.state || "").trim();
      const match = raw.match(/(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)/);
      if (match) {
        lat = this._parseCoordinateValue(match[1]);
        lon = this._parseCoordinateValue(match[2]);
      }
    }
    if (lat === null || lon === null) {
      lat = this._parseCoordinateValue(this._state("latitude")?.state);
      lon = this._parseCoordinateValue(this._state("longitude")?.state);
    }

    if (lat === null || lon === null) return null;
    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;
    return { lat, lon };
  }

  _buildOsmEmbedUrl(lat, lon) {
    const delta = 0.008;
    const minLat = Math.max(-90, lat - delta);
    const maxLat = Math.min(90, lat + delta);
    const minLon = Math.max(-180, lon - delta);
    const maxLon = Math.min(180, lon + delta);
    const bbox = encodeURIComponent(`${minLon},${minLat},${maxLon},${maxLat}`);
    const marker = encodeURIComponent(`${lat},${lon}`);
    return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${marker}`;
  }

  _buildExternalMapUrl(lat, lon) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lat},${lon}`)}`;
  }

  _showLocationMapDialog() {
    this._confirmation = null;
    if (!this._locationMapDialog) {
      this._locationMapDialog = {
        hasCoordinates: false,
        embedUrl: "",
        externalUrl: "",
      };
    }
    this._refreshLocationMapDialogData();
    this._startDialogsLiveLoop();
    this._render();
  }

  _hideLocationMapDialog() {
    if (!this._locationMapDialog) return;
    this._locationMapDialog = null;
    if (!this._isAnyDialogOpen()) this._stopDialogsLiveLoop();
    this._render();
  }

  _callSelectOption(logicalKey, option) {
    const eid = this._resolveEntity(logicalKey);
    if (!eid || !this._hass) return;
    const domain = domainOf(eid);
    if (domain === "number" || domain === "input_number") {
      this._hass.callService(domain, "set_value", { entity_id: eid, value: Number(option) });
    } else if (domain === "select" || domain === "input_select") {
      this._hass.callService(domain, "select_option", { entity_id: eid, option });
    } else {
      this._run(eid, option === "off" ? "off" : "on");
      return;
    }
    this._schedulePostActionRefresh();
  }

  _handleServiceIndicatorAction(indicatorId) {
    if (!indicatorId) return;
    if (indicatorId === "climate") {
      this._callClimatePower(false);
      return;
    }
    if (indicatorId === "battery_heat") {
      if (this._state("battery_heat")?.state === "on") this._callToggle("battery_heat");
      return;
    }
    if (indicatorId === "seat_heat") {
      for (const key of SEAT_KEYS) {
        const off = this._seatOffOption(key);
        if (off === null) continue;
        this._callSelectOption(key, off);
        this._seatUiOverrides[key] = { option: off, ts: Date.now() };
      }
      this._render();
      return;
    }
    if (indicatorId === "windows_open") {
      this._callButton("close_windows");
      return;
    }
    if (indicatorId === "lock_open") {
      if (this._state("lock")?.state === "unlocked") this._callLock("lock", false);
    }
  }

  _getButtonText(key, defaultText) {
    if (!this._buttonFeedbacks) return defaultText;
    const feedback = this._buttonFeedbacks.get(key);
    if (feedback && Date.now() < feedback.until) {
      return feedback.text;
    }
    return defaultText;
  }

  _metric(label, value) {
    return `<div class="metric"><label>${escapeHtml(label)}</label><strong>${escapeHtml(value)}</strong></div>`;
  }

  _category(title, content, options = {}) {
    if (!content || content.trim() === "") return "";
    const titleClass = options.titleClass || "";
    const safeTitle = escapeHtml(title);
    const icon = options.icon
      ? `<span class="category-title-row"><ha-icon class="category-title-icon" icon="${escapeHtml(options.icon)}"></ha-icon><span class="category-title-text">${safeTitle}</span><span class="category-title-spacer"></span></span>`
      : safeTitle;
    return `
      <section class="category">
        <h3 class="${titleClass}">${icon}</h3>
        ${content}
      </section>
    `;
  }

  _renderSeatHeatControl(logicalKey, label) {
    const seatState = this._state(logicalKey);
    if (!seatState) return "";
    const override = this._seatUiOverrides?.[logicalKey];
    const overrideIsFresh = override && Date.now() - override.ts < 12000;
    const current = String(
      (overrideIsFresh ? override.option : seatState.state) || "off"
    ).toLowerCase();
    const options = this._seatControlOptions(seatState, this._resolveEntity(logicalKey));
    if (!options.length) return "";
    const isCooling = logicalKey.endsWith("_ventilation") || this._resolveEntity(logicalKey)?.includes("ventilation");
    return `
      <div class="seat-control ${isCooling ? "seat-cooling" : ""}">
        <div class="seat-title">${escapeHtml(label)}</div>
        <div class="seat-levels" style="grid-template-columns: repeat(${options.length > 3 ? 4 : 3}, minmax(0, 1fr))">
          ${options
            .map((opt) => {
              const normalized = String(opt || "").trim().toLowerCase();
              const active = current === normalized ? "active" : "";
              const tone = this._seatOptionTone(opt);
              return `<button class="seat-level ${active} level-${tone}" data-seat="${logicalKey}" data-option="${escapeHtml(opt)}">${escapeHtml(this._seatOptionLabel(opt))}</button>`;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  _flashButtonFeedback(btn) {
    if (!btn) return;
    btn.classList.remove("btn-feedback");
    // Force restart animation when repeatedly clicking the same button.
    // eslint-disable-next-line no-unused-expressions
    btn.offsetWidth;
    btn.classList.add("btn-feedback");
    window.setTimeout(() => btn.classList.remove("btn-feedback"), 520);
  }

  _renderActionButton(key, title, icon, handler, active = false, extraClass = "") {
    let available;
    if (handler === "lock" || handler === "unlock") available = this._canLock(handler === "unlock");
    else if (handler === "climate_on" || handler === "climate_off") available = this._canClimate(handler === "climate_on");
    else if (handler === "toggle") available = this._isRunnable(this._resolveEntity("battery_heat_action") || this._resolveEntity(key));
    else available = this._isRunnable(this._resolveEntity(key));
    if (!available) return "";
    const feedbackClass = this._buttonFeedbacks?.has(key) ? "btn-feedback" : "";
    return `
      <button class="action-btn ${active ? "active" : ""} ${extraClass} ${feedbackClass}" data-action="${handler}" data-key="${key}">
        <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
        <span>${escapeHtml(title)}</span>
      </button>
    `;
  }

  _render() {
    if (!this.shadowRoot) return;
    if (!this._config) return;
    // Mientras se edita una fecha no se redibuja (se perderia lo escrito): queda pendiente hasta salir del campo.
    if (this._bandRangeEditing()) {
      this._bandRenderDeferred = true;
      return;
    }

    // Clean up expired button feedbacks
    if (this._buttonFeedbacks) {
      const now = Date.now();
      for (const [key, feedback] of this._buttonFeedbacks) {
        if (now >= feedback.until) {
          this._buttonFeedbacks.delete(key);
        }
      }
    }

    const profile = VEHICLE_PROFILES[this._config.vehicle_profile] || VEHICLE_PROFILES.atto3;
    const title = this._config.title || profile.label;
    const titleFontSize = this._normalizeTitleFontSize(this._config.title_font_size);
    const imageUrl = this._config.image_url || this._profileImage(this._config.vehicle_profile) || profile.image;

    const batteryState = this._state("battery");
    const fuelState = this._state("fuel");
    const rangeState = this._state("range");
    const chargingState = this._state("charging");
    const batteryPowerState = this._state("battery_power");
    const cabinTempState = this._state("cabin_temp");
    const exteriorTempState = this._state("exterior_temp");
    const speedState = this._state("speed");
    const odoState = this._state("odometer");
    const doorsState = this._state("doors");
    const windowsState = this._state("windows");
    const lockState = this._state("lock");
    const onlineState = this._state("online");
    const climateState = this._state("climate");
    const batteryHeatState = this._state("battery_heat");
    const locationState = this._state("location");
    const tirepressureSystemState = this._state("tirepressure_system");
    const rapidTireLeakState = this._state("rapid_tire_leak");
    const lfTireStatusState = this._state("left_front_tire_status");
    const rfTireStatusState = this._state("right_front_tire_status");
    const lrTireStatusState = this._state("left_rear_tire_status");
    const rrTireStatusState = this._state("right_rear_tire_status");
    const absWarningState = this._state("abs_warning");
    const brakingSystemState = this._state("braking_system");
    const steeringSystemState = this._state("steering_system");
    const chargingSystemState = this._state("charging_system");
    const srsState = this._state("srs");
    const svsState = this._state("svs");
    const seatHeatSection = [
      ["driver_seat_heat", "seat_driver"],
      ["passenger_seat_heat", "seat_passenger"],
      ["driver_seat_ventilation", "seat_driver"],
      ["passenger_seat_ventilation", "seat_passenger"],
      ["rear_left_seat_heat", "seat_rear_left"],
      ["rear_right_seat_heat", "seat_rear_right"],
    ]
      .map(([key, label]) => {
        if (!key.endsWith("_ventilation")) return this._renderSeatHeatControl(key, this._t(label));
        if (!this._showVentRow(key)) return "";
        // "(Ventilación)" solo hace falta si el mismo asiento tiene también calefacción.
        const alsoHeat = Boolean(this._state(key.replace("_ventilation", "_heat")));
        const suffix = alsoHeat ? ` (${this._t("seat_mode_cool")})` : "";
        return this._renderSeatHeatControl(key, this._t(label) + suffix);
      })
      .filter(Boolean)
      .join("");

    const acSwitchState = this._state("ac_switch");
    const climateKnown = [climateState, acSwitchState].some((s) => s && !["unknown", "unavailable"].includes(s.state));
    const climateIsOn = this._isClimateActive(climateState?.state) || this._isClimateActive(acSwitchState?.state);
    const climateIndicatorIsOn = climateIsOn;
    const target = this._targetTemp();
    const climateMin = target.min;
    const climateMax = target.max;
    const climateTemp = target.value ?? 21;
    const targetLabel = target.value === null ? "-" : `${Number(target.value.toFixed(1))}°C`;
    const presetMode = String(climateState?.attributes?.preset_mode || "").toLowerCase();
    const hvacAction = String(climateState?.attributes?.hvac_action || "").toLowerCase();
    const hvacMode = String(climateState?.attributes?.hvac_mode || climateState?.state || "").toLowerCase();
    const climateVisualMode = (() => {
      const coolHints = ["cool", "cooling", "max_cool"];
      const heatHints = ["heat", "heating", "max_heat"];
      if (coolHints.some((hint) => hvacAction.includes(hint))) return "cool";
      if (heatHints.some((hint) => hvacAction.includes(hint))) return "heat";
      if (coolHints.some((hint) => presetMode.includes(hint))) return "cool";
      if (heatHints.some((hint) => presetMode.includes(hint))) return "heat";
      if (coolHints.some((hint) => hvacMode.includes(hint))) return "cool";
      if (heatHints.some((hint) => hvacMode.includes(hint))) return "heat";
      return "cool";
    })();
    const seatKeys = [...SEAT_KEYS];
    const seatValue = (key) => {
      const override = this._seatUiOverrides?.[key];
      const overrideIsFresh = override && Date.now() - override.ts < 12000;
      return overrideIsFresh ? override.option : this._state(key)?.state;
    };
    const activeSeats = seatKeys.filter((key) => this._isSeatHeatActive(seatValue(key)));
    const seatHeatActive = activeSeats.length > 0;
    const seatOnlyVent = seatHeatActive && activeSeats.every((key) => key.endsWith("_ventilation"));
    const seatHasCooling = activeSeats.some(
      (key) => key.endsWith("_ventilation") || (this._isSeatCoolingEnabled() && this._isSeatCoolingOption(seatValue(key)))
    );

    const batteryRaw = toNumber(batteryState?.state);
    const battery = clamp(batteryRaw ?? 0, 0, 100);
    const fuel = toNumber(fuelState?.state);
    const fuelPercent = Number.isFinite(fuel) ? clamp(fuel, 0, 100) : null;
    const range = toNumber(rangeState?.state);
    const isCharging = this._isChargingStateActive(chargingState?.state);
    const lowBattery = batteryRaw !== null && battery < 20;
    const batteryLabel = batteryRaw === null ? "-" : `${battery.toFixed(0)}%`;
    const powerRaw = batteryPowerState?.state;
    const powerNumeric = toNumber(powerRaw);
    const powerUnit = batteryPowerState?.attributes?.unit_of_measurement || "W";
    let powerDisplay = "-";
    if (powerNumeric !== null) {
      powerDisplay = `${powerNumeric.toFixed(1)} ${powerUnit}`;
    } else if (
      powerRaw !== undefined &&
      powerRaw !== null &&
      powerRaw !== "unknown" &&
      powerRaw !== "unavailable"
    ) {
      powerDisplay = `${powerRaw} ${powerUnit}`;
    }
    const chargingHeadLabel = isCharging
      ? `<span class="charging-label"><span class="charging-icon">⚡</span><span class="charging-text">${this._t("charging_active")}</span></span>`
      : this._t("battery_status");
    const powerMarkup = `<span class="power-pair"><span class="power-value">${escapeHtml(powerDisplay)}</span></span>`;
    const idleInBarMarkup = "";

    const tireKeys = [
      ["tire_fl", this._t("front_left")],
      ["tire_fr", this._t("front_right")],
      ["tire_rl", this._t("rear_left")],
      ["tire_rr", this._t("rear_right")],
    ];
    const tirePressureUnit = this._tirePressureUnit();
    const tirePressureUnitLabel = this._tirePressureUnitLabel(tirePressureUnit);
    const tirePressureThresholds = this._tirePressureThresholds(tirePressureUnit);

    const tireCards = tireKeys
      .map(([key, label]) => {
        const pressure = this._tirePressureDisplayValue(key, tirePressureUnit);
        const color =
          pressure === null
            ? "#8aa0b5"
            : pressure < tirePressureThresholds.critical
              ? "#ff5a4d"
              : pressure < tirePressureThresholds.low
                ? "#ffb252"
                : "#7ce89e";
        return `
          <div class="tire-card ${pressure !== null && pressure < tirePressureThresholds.critical ? "warn" : ""}">
            <div class="tire-title">${escapeHtml(label)}</div>
            <div class="tire-value" style="color:${color}">${this._formatTirePressure(pressure, tirePressureUnit)} ${tirePressureUnitLabel}</div>
          </div>
        `;
      })
      .join("");

    const alerts = [];
    const addAlert = (message) => {
      if (message && !alerts.includes(message)) alerts.push(message);
    };
    const tireWarn = (label, pressure) => {
      if (pressure === null) return;
      if (pressure < tirePressureThresholds.critical) addAlert(`${this._ta("alert_tire_pressure_critical")} - ${label}`);
      else if (pressure < tirePressureThresholds.low) addAlert(`${this._ta("alert_tire_pressure_low")} - ${label}`);
    };

    const flPressure = this._tirePressureDisplayValue("tire_fl", tirePressureUnit);
    const frPressure = this._tirePressureDisplayValue("tire_fr", tirePressureUnit);
    const rlPressure = this._tirePressureDisplayValue("tire_rl", tirePressureUnit);
    const rrPressure = this._tirePressureDisplayValue("tire_rr", tirePressureUnit);

    tireWarn(this._ta("front_left"), flPressure);
    tireWarn(this._ta("front_right"), frPressure);
    tireWarn(this._ta("rear_left"), rlPressure);
    tireWarn(this._ta("rear_right"), rrPressure);

    const boolFaultState = (s) => s?.state === "on";
    if (boolFaultState(rapidTireLeakState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("rapid_tire_leak")}`);
    if (boolFaultState(tirepressureSystemState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("alert_tpms")}`);
    if (boolFaultState(lfTireStatusState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("front_left")}`);
    if (boolFaultState(rfTireStatusState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("front_right")}`);
    if (boolFaultState(lrTireStatusState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("rear_left")}`);
    if (boolFaultState(rrTireStatusState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("rear_right")}`);
    if (boolFaultState(absWarningState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("alert_abs")}`);
    if (boolFaultState(brakingSystemState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("alert_brake")}`);
    if (boolFaultState(steeringSystemState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("alert_steering")}`);
    if (boolFaultState(chargingSystemState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("alert_charging")}`);
    if (boolFaultState(srsState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("alert_srs")}`);
    if (boolFaultState(svsState)) addAlert(`${this._ta("alert_system_fault")} - ${this._ta("alert_svs")}`);

    const alertJoined = alerts.map((msg) => `⚠ ${msg}`).join("   •   ");
    const alertRibbon = alerts.length
      ? `
        <div class="alert-ribbon ${alerts.length > 1 ? "scrolling" : "single"}">
          <div class="alert-ribbon-inner">
            ${
              alerts.length > 1
                ? `
            <div class="alert-ribbon-head">
              <span class="alert-ribbon-sign">⚠</span>
              <span>${this._ta("alert_header")}</span>
            </div>
            <div class="alert-ribbon-body">
                <div class="alert-marquee">
                  <div class="alert-marquee-track">
                    <span class="alert-marquee-line">${alertJoined}</span>
                    <span class="alert-marquee-line" aria-hidden="true">${alertJoined}</span>
                  </div>
                </div>
              `
                : `
            <div class="alert-ribbon-body">
              <div class="alert-single">⚠ ${alerts[0]}</div>
            </div>
            <div class="alert-ribbon-head">
              <span>${this._ta("alert_header_single")}</span>
              <span class="alert-ribbon-sign">⚠</span>
            </div>
              `
            }
            </div>
          </div>
        </div>
      `
      : "";

    const serviceIndicators = [];
    const pushIndicator = (id, icon, label, tone = "info", actionable = false) => {
      if (serviceIndicators.some((i) => i.id === id)) return;
      serviceIndicators.push({ id, icon, label, tone, actionable });
    };
    const canControlClimate = this._canClimate(false);
    const canToggleBatteryHeat = this._isRunnable(this._resolveEntity("battery_heat_action") || this._resolveEntity("battery_heat"));
    const canControlSeatHeat = [...SEAT_KEYS].some((key) => this._seatOffOption(key) !== null);
    const canCloseWindows = this._isRunnable(this._resolveEntity("close_windows"));
    const canToggleLock = this._canLock(false);
    if (climateIndicatorIsOn) {
      const climateTone = climateVisualMode === "heat" ? "heat" : "cold";
      pushIndicator("climate", "mdi:air-conditioner", this._t("ac"), climateTone, canControlClimate);
    }
    if (batteryHeatState?.state === "on") {
      pushIndicator("battery_heat", "mdi:heat-wave", this._t("battery_heat"), "hot", canToggleBatteryHeat);
    }
    if (seatHeatActive) {
      const seatTone = seatHasCooling ? "cold" : "hot";
      const seatIcon = seatOnlyVent ? "mdi:car-seat-cooler" : seatHasCooling ? "mdi:snowflake" : "mdi:car-seat-heater";
      const seatLabel = seatOnlyVent ? this._t("seat_vent_short") : seatHasCooling ? this._t("seat_climate") : this._t("seat_heating");
      pushIndicator("seat_heat", seatIcon, seatLabel, seatTone, canControlSeatHeat);
    }
    if (doorsState?.state === "on") {
      pushIndicator("doors_open", "mdi:car-door", this._t("doors"), "warn");
    }
    if (windowsState?.state === "on") {
      pushIndicator("windows_open", "mdi:window-open", this._t("windows"), "warn", canCloseWindows);
    }
    if (lockState?.state === "unlocked") {
      pushIndicator("lock_open", "mdi:lock-open-variant-outline", this._t("lock"), "warn", canToggleLock);
    }
    if (this._isChargingStateActive(chargingState?.state)) {
      pushIndicator("charging", "mdi:ev-station", this._t("charging"), "cold");
    }
    const visibleServiceIndicators = serviceIndicators.slice(0, 3);
    const customEntities = this._customEntities();
    const chargingDurationData = this._chargingDurationData();
    const chargingCostData = this._chargingCostData(chargingDurationData);
    const money = this._moneyFormatter();
    const chargingCostRateLabel = money(chargingCostData.ratePerKwh);
    const chargingCostEnergyLabel = chargingCostData.hasEnergy ? `${chargingCostData.energyKwh.toFixed(2)} kWh` : "-";
    const chargingCostTotalLabel = chargingCostData.hasEnergy ? money(chargingCostData.totalCost) : "-";
    const chargingTypeLabel = chargingCostData.chargingTypeLabel || "-";
    const chargingDurationLabel = chargingDurationData.hasDuration
      ? this._formatDurationLabel(chargingDurationData.durationSeconds)
      : "-";
    const chargingCostPeriodLabel =
      chargingCostData.mode === "monthly"
        ? this._formatChargingPeriodLabel(chargingCostData.monthKey)
        : this._t("charging_period_sensor");
    const heroHybridOverlay = (() => {
      const batteryStripValue = batteryRaw === null ? "-" : `${battery.toFixed(0)}%`;
      const rangeStripValue = range === null ? "-" : `${range.toFixed(0)} ${this._t("range_km")}`;
      if (this._isHybridProfile() && fuelPercent !== null) {
        return `
        <div class="hero-hybrid-strip">
          <span class="hero-hybrid-value">${fuelPercent.toFixed(0)}%</span>
          <ha-icon icon="mdi:water-outline" title="${this._t("fuel")}"></ha-icon>
          <span class="hero-hybrid-value">${batteryStripValue}</span>
          <ha-icon icon="mdi:flash-outline" title="${this._t("battery")}"></ha-icon>
          <span class="hero-hybrid-range">${rangeStripValue}</span>
        </div>
      `;
      }
      return `
        <div class="hero-hybrid-strip">
          <span class="hero-hybrid-value">${batteryStripValue}</span>
          <ha-icon icon="mdi:flash-outline" title="${this._t("battery")}"></ha-icon>
          <span class="hero-hybrid-range">${rangeStripValue}</span>
        </div>
      `;
    })();
    const lockTone = lockState?.state === "unlocked" ? "unlocked" : lockState?.state === "locked" ? "locked" : "unknown";
    const lockIcons = { unlocked: "mdi:lock-open-variant-outline", locked: "mdi:lock", unknown: "mdi:lock-question" };
    const lockClickable = this._canLock(lockTone === "locked");
    const heroLockBadge = lockState
      ? `
        <div class="hero-lock-badge ${lockClickable ? "actionable" : ""} ${lockTone}" title="${this._boolLabel(lockState.state)}" data-key="lock">
          <ha-icon icon="${lockIcons[lockTone]}"></ha-icon>
        </div>
      `
      : "";
    const heroCustomBadge = customEntities.length
      ? `
        <div class="hero-custom-badge actionable" title="${this._t("open_external_actions")}" data-hero-custom-actions>
          <ha-icon icon="mdi:script-text-outline"></ha-icon>
        </div>
      `
      : "";
    const heroChargingCostBadge = this._isChargingCostVisible()
      ? `
        <div class="hero-cost-badge actionable" title="${this._t("open_charging_cost")}" data-hero-charging-cost>
          <ha-icon icon="mdi:cash-100"></ha-icon>
        </div>
      `
      : "";
    const trunkState = this._trunkState();
    const trunkIntent = this._trunkIntent();
    const trunkTone = trunkState === "on" ? "trunk-open" : trunkState === "off" ? "trunk-closed" : "trunk-unknown";
    const heroTrunkBadge =
      this._isTrunkButtonVisible() && (trunkIntent || trunkState)
        ? `
        <div class="hero-trunk-badge ${trunkIntent ? "actionable" : ""} ${trunkTone}" title="${!trunkIntent ? `${this._t("trunk_label")}: ${this._trunkLabel(trunkState)}` : trunkState === "on" ? this._t("close_trunk") : this._t("open_trunk")}" data-hero-trunk>
          <ha-icon icon="mdi:car-back"></ha-icon>
        </div>
      `
        : "";
    const isVehicleActive = climateIsOn || (toNumber(speedState?.state) ?? 0) > 0;
    const heroShutdownBadge =
      this._isShutdownButtonVisible() && this._isRunnable(this._resolveEntity("shutdown_vehicle"))
        ? `
        <div class="hero-shutdown-badge actionable ${isVehicleActive ? "vehicle-on" : "vehicle-off"}" title="${this._t("shutdown_vehicle")}" data-hero-shutdown>
          <ha-icon icon="mdi:power"></ha-icon>
        </div>
      `
        : "";
    const serviceOverlay = visibleServiceIndicators.length
      ? `
        <div class="hero-services-grid">
          ${visibleServiceIndicators
            .map(
              (item) => `
                <div
                  class="hero-service-item tone-${item.tone} ${item.actionable ? "actionable" : "readonly"}"
                  title="${escapeHtml(item.label)}"
                  data-indicator="${item.id}"
                >
                  <ha-icon icon="${escapeHtml(item.icon)}"></ha-icon>
                </div>
              `
            )
            .join("")}
        </div>
      `
      : "";

    const summaryMetrics = `
      <div class="metrics-grid">
        ${this._metric(this._t("interior_temp"), this._value("cabin_temp", "°C"))}
        ${this._metric(this._t("exterior_temp"), this._value("exterior_temp", "°C"))}
        ${this._metric(this._t("speed"), this._value("speed", this._t("speed_kmh")))}
        ${this._metric(this._t("odometer"), this._value("odometer", this._t("odometer_km")))}
      </div>
    `;
    const hybridSummaryMetrics =
      this._isHybridProfile() && fuelPercent !== null
        ? `
      <div class="fuel-summary-panel">
        <div class="fuel-summary-head">
          <span class="fuel-summary-title"><ha-icon icon="mdi:water-outline"></ha-icon><span>${this._t("fuel")}</span></span>
          <span class="fuel-summary-percent">${fuelPercent.toFixed(0)}%</span>
        </div>
        <div class="fuel-summary-row">
          <div class="fuel-shell">
            <div class="fuel-fill" style="width:${fuelPercent.toFixed(0)}%"></div>
            <div class="fuel-gloss"></div>
          </div>
          <div class="fuel-percent">${fuelPercent.toFixed(0)}%</div>
        </div>
      </div>
      `
        : "";

    const summaryCategory = this._category(
      this._t("category_summary"),
      `
      <div class="panel">
        <div class="battery-head">
          <span class="battery-head-power">${powerMarkup}</span>
          <span class="battery-head-range">${range === null ? "-" : range.toFixed(0)} ${this._t("range_km")}</span>
          <span class="battery-head-status">${chargingHeadLabel}</span>
        </div>
        <div class="battery-row">
          <div class="battery-shell ${isCharging ? "is-charging" : ""}">
            <div class="battery-fill ${isCharging ? "charging" : ""}" style="width:${battery}%"></div>
            <div class="battery-gloss"></div>
            ${idleInBarMarkup}
          </div>
          <div class="battery-percent">${batteryLabel}</div>
        </div>
        ${isCharging ? `<div class="battery-sub"><span class="charge-state">${this._t("charging")}</span></div>` : ""}
      </div>
      ${hybridSummaryMetrics}
      ${summaryMetrics}
      `,
      { titleClass: "category-title-main", icon: "mdi:car-electric" }
    );

    const climateCategory = this._config.show_climate
      ? this._category(
          this._t("category_climate"),
          `
            <div class="metrics-grid climate-metrics">
              ${this._metric(this._t("ac"), climateKnown ? this._t(climateIsOn ? "state_on" : "state_off") : this._t("not_available"))}
              ${this._metric(this._t("battery_heat"), ["on", "off"].includes(batteryHeatState?.state) ? this._t(`state_${batteryHeatState.state}`) : this._t("not_available"))}
              ${this._metric(this._t("interior_temp"), this._value("cabin_temp", "°C"))}
              ${this._metric(this._t("exterior_temp"), this._value("exterior_temp", "°C"))}
            </div>
            <div class="climate-controls">
              <div class="climate-row climate-row-3">
                <button class="climate-btn ${climateIsOn ? "on" : ""}" data-climate-action="power" ${this._canClimate(!climateIsOn) ? "" : "disabled"}>
                  ${climateIsOn ? this._t("turn_off") : this._t("turn_on")}
                </button>
                <button class="climate-btn" data-climate-action="temp_down" ${target.entityId ? "" : "disabled"}>-</button>
                <button class="climate-btn" data-climate-action="temp_up" ${target.entityId ? "" : "disabled"}>+</button>
              </div>
              <div class="climate-row climate-row-3">
                <button class="climate-btn ${presetMode === this._presetName("cool").toLowerCase() ? "active-cool" : ""}" data-climate-action="preset_cool" ${this._canPreset("cool") ? "" : "disabled"}>${this._t("max_cool")}</button>
                <button class="climate-btn ${presetMode === this._presetName("heat").toLowerCase() ? "active-heat" : ""}" data-climate-action="preset_heat" ${this._canPreset("heat") ? "" : "disabled"}>${this._t("max_heat")}</button>
                <button class="climate-btn" data-climate-action="comfort_21" ${target.entityId ? "" : "disabled"}>${this._t("comfort_21")}</button>
              </div>
              <div class="climate-row climate-row-2">
                <div class="target-box">
                  <span>${this._t("target_temp")}</span>
                  <strong>${targetLabel}</strong>
                </div>
                <button class="climate-btn climate-btn-temp" disabled>
                  ${targetLabel}
                </button>
              </div>
            </div>
            ${
              seatHeatSection
                ? `
            <div class="seat-wrap">
              <div class="seat-header"><ha-icon icon="${this._seatSectionKind() === "vent" ? "mdi:car-seat-cooler" : "mdi:car-seat-heater"}"></ha-icon><span>${this._seatSectionTitle()}</span></div>
              <div class="seat-grid">${seatHeatSection}</div>
            </div>
            `
                : ""
            }
          `
        , { icon: "mdi:air-conditioner" })
      : "";

    const vehicleCategory = this._config.show_vehicle
      ? this._category(
          this._t("category_vehicle"),
          `
              <div class="metrics-grid vehicle-metrics">
              ${this._metric(this._t("doors"), this._openClosedLabel(doorsState?.state, true))}
              ${this._metric(this._t("windows"), this._openClosedLabel(windowsState?.state))}
              ${this._mapped("trunk_lid").length ? this._metric(this._t("trunk_label"), this._trunkLabel(this._state("trunk_lid")?.state)) : ""}
              ${this._metric(this._t("lock"), this._boolLabel(lockState?.state))}
              ${this._metric(this._t("online"), this._boolLabel(onlineState?.state))}
              ${this._metric(this._t("speed"), this._value("speed", this._t("speed_kmh")))}
              ${this._metric(this._t("odometer"), this._value("odometer", this._t("odometer_km")))}
              ${this._extraMetricsMarkup()}
            </div>
          `
        , { icon: "mdi:car-info" })
      : "";

    const tiresCategory =
      this._config.show_tires && tireCards
        ? this._category(this._t("category_tires"), `<div class="tires">${tireCards}</div>`, { icon: "mdi:car-tire-alert" })
        : "";

    const lockActive = lockState?.state === "locked";
    const unlockActive = lockState?.state === "unlocked";
    const climateOnActive = climateIsOn;
    const climateOffActive = climateKnown && !climateIsOn;
    const climateModeClass = climateVisualMode === "heat" ? "climate-mode-heat" : "climate-mode-cool";
    const actionsCategory = this._config.show_actions
      ? this._category(
          this._t("category_actions"),
          `
            <div class="actions">
              ${this._renderActionButton("lock", this._getButtonText("lock", this._language() === "es" ? "Bloquear" : this._t("lock")), "mdi:lock", "lock", lockActive)}
              ${this._renderActionButton("lock", this._getButtonText("unlock", this._t("unlock")), "mdi:lock-open-variant-outline", "unlock", unlockActive)}
              ${this._renderActionButton("climate", this._getButtonText("climate_on", this._t("ac")), "mdi:air-conditioner", "climate_on", climateOnActive, `climate-on ${climateModeClass}`)}
              ${this._renderActionButton("climate", this._getButtonText("climate_off", this._t("turn_off")), "mdi:air-conditioner", "climate_off", climateOffActive, "climate-off")}
              ${this._renderActionButton("battery_heat", this._getButtonText("battery_heat", this._t("battery_heat")), "mdi:heat-wave", "toggle")}
              ${this._renderActionButton("flash_lights", this._getButtonText("flash_lights", this._t("flash_lights")), "mdi:car-light-high", "press")}
              ${this._renderActionButton("find_car", this._getButtonText("find_car", this._t("find_car")), "mdi:car-search", "press")}
              ${this._renderActionButton("close_windows", this._getButtonText("close_windows", this._t("close_windows")), "mdi:window-closed-variant", "press")}
            </div>
          `
        , { icon: "mdi:gesture-tap-button" })
      : "";

    const coords = this._getLocationCoordinates();
    const locationCategory =
      this._config.show_location && (locationState || coords)
        ? this._category(
            this._t("category_location"),
            `
              <div class="metrics-grid">
                ${this._metric(this._t("latitude"), coords?.lat ?? "-")}
                ${this._metric(this._t("longitude"), coords?.lon ?? "-")}
                ${this._metric(this._t("gps_speed"), this._state("gps_speed") ? this._value("gps_speed") : locationState?.attributes?.gps_speed ?? "-")}
                ${this._metric(this._t("online"), this._boolLabel(onlineState?.state))}
              </div>
              <div class="location-actions">
                <button class="action-btn location-map-btn" data-action="location_map" data-key="location">
                  <ha-icon icon="mdi:map-search"></ha-icon>
                  <span>${this._t("open_map")}</span>
                </button>
              </div>
            `
          , { icon: "mdi:map-marker-radius" })
        : "";

    const categoryTabsRaw = [
      { key: "summary", label: this._t("category_summary"), icon: "mdi:car-electric", content: summaryCategory, enabled: true },
      { key: "climate", label: this._t("category_climate"), icon: "mdi:air-conditioner", content: climateCategory, enabled: this._config.show_climate },
      { key: "vehicle", label: this._t("category_vehicle"), icon: "mdi:car-info", content: vehicleCategory, enabled: this._config.show_vehicle },
      { key: "tires", label: this._t("category_tires"), icon: "mdi:car-tire-alert", content: tiresCategory, enabled: this._config.show_tires },
      { key: "location", label: this._t("category_location"), icon: "mdi:map-marker-radius", content: locationCategory, enabled: this._config.show_location },
      { key: "actions", label: this._t("category_actions"), icon: "mdi:gesture-tap-button", content: actionsCategory, enabled: this._config.show_actions },
    ];
    const order = this._normalizeCategoryOrder(this._config.category_order);
    const categoryMap = new Map(categoryTabsRaw.map((t) => [t.key, t]));
    const categoryTabs = order.map((k) => categoryMap.get(k)).filter(Boolean);
    const visibleTabs = categoryTabs.filter((tab) => tab.enabled && tab.content);
    if (!visibleTabs.some((tab) => tab.key === this._activeCategory)) {
      this._activeCategory = visibleTabs[0]?.key || "summary";
    }
    const activeTab = visibleTabs.find((tab) => tab.key === this._activeCategory) || visibleTabs[0];
    this._persistActiveCategory(activeTab?.key);
    const activeContent = activeTab?.content || "";
    const pinRequired =
      (this._confirmation?.type === "unlock" || this._confirmation?.type === "unlock_entity") &&
      this._isUnlockPinRequired();
    const unlockPinRawValue = normalizeUnlockPinCode(this._confirmation?.pinValue || "");
    const unlockPinMaskedValue = escapeHtml(unlockPinRawValue.replace(/\d/g, "•"));
    const unlockPinError = this._confirmation?.pinError || "";
    const CONFIRMATION_COPY = {
      unlock: { title: "unlock", text: "confirm_unlock", confirm: "unlock" },
      unlock_entity: { title: "unlock", text: "confirm_unlock", confirm: "unlock" },
      trunk_open: { title: "open_trunk", text: "confirm_open_trunk", confirm: "open_trunk" },
      trunk_close: { title: "close_trunk", text: "confirm_close_trunk", confirm: "close_trunk" },
      shutdown_vehicle: { title: "shutdown_vehicle", text: "confirm_shutdown_vehicle", confirm: "shutdown_vehicle" },
    };
    const confirmationCopy = CONFIRMATION_COPY[this._confirmation?.type] || CONFIRMATION_COPY.unlock;
    const confirmationOverlay = this._confirmation
      ? `
        <div class="dialog-backdrop" data-dialog-backdrop>
          <div class="dialog-card">
            <div class="dialog-title">${this._t(confirmationCopy.title)}</div>
            <div class="dialog-text">${this._t(confirmationCopy.text)}</div>
            ${
              pinRequired
                ? `
              <div class="dialog-pin-wrap">
                <div class="dialog-pin-display ${unlockPinRawValue ? "has-value" : ""}">
                  ${unlockPinMaskedValue || this._t("unlock_pin_placeholder")}
                </div>
                <div class="dialog-pin-keypad">
                  <button class="dialog-pin-key" data-pin-key="1">1</button>
                  <button class="dialog-pin-key" data-pin-key="2">2</button>
                  <button class="dialog-pin-key" data-pin-key="3">3</button>
                  <button class="dialog-pin-key" data-pin-key="4">4</button>
                  <button class="dialog-pin-key" data-pin-key="5">5</button>
                  <button class="dialog-pin-key" data-pin-key="6">6</button>
                  <button class="dialog-pin-key" data-pin-key="7">7</button>
                  <button class="dialog-pin-key" data-pin-key="8">8</button>
                  <button class="dialog-pin-key" data-pin-key="9">9</button>
                  <button class="dialog-pin-key action" data-pin-key="clear">${this._t("unlock_pin_clear")}</button>
                  <button class="dialog-pin-key" data-pin-key="0">0</button>
                  <button class="dialog-pin-key action enter" data-pin-key="enter">${this._t("unlock_pin_enter")}</button>
                </div>
                <div class="dialog-pin-hint">${this._t("settings_unlock_pin_hint")}</div>
                ${unlockPinError ? `<div class="dialog-pin-error">${escapeHtml(unlockPinError)}</div>` : ""}
              </div>
            `
                : ""
            }
            <div class="dialog-actions">
              <button class="dialog-btn cancel" data-dialog-action="cancel">${this._t("no")}</button>
              <button class="dialog-btn confirm" data-dialog-action="confirm">${this._t(confirmationCopy.confirm)}</button>
            </div>
          </div>
        </div>
      `
      : "";
    const locationMapOverlay = this._locationMapDialog
      ? `
        <div class="dialog-backdrop map-dialog-backdrop" data-map-dialog-backdrop>
          <div class="map-dialog-card" role="dialog" aria-modal="true">
            <div class="map-dialog-header">
              <div class="map-dialog-title">${this._t("map_dialog_title")}</div>
              <button class="map-dialog-close-icon" data-map-dialog-action="close" aria-label="${this._t("close")}">
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </div>
            ${
              this._locationMapDialog.hasCoordinates
                ? `
              <iframe
                class="location-map-frame"
                src="${escapeHtml(this._locationMapDialog.embedUrl)}"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
              ></iframe>
            `
                : `<div class="map-dialog-empty">${this._t("map_unavailable")}</div>`
            }
            <div class="map-dialog-actions">
              ${
                this._locationMapDialog.externalUrl
                  ? `<a class="map-dialog-link" href="${escapeHtml(this._locationMapDialog.externalUrl)}" target="_blank" rel="noopener noreferrer">${this._t("open_in_external_map")}</a>`
                  : ""
              }
              <button class="dialog-btn cancel" data-map-dialog-action="close">${this._t("close")}</button>
            </div>
          </div>
        </div>
      `
      : "";
    const customEntitiesOverlay = this._customEntitiesDialogOpen
      ? `
        <div class="dialog-backdrop custom-actions-backdrop" data-custom-dialog-backdrop>
          <div class="custom-actions-dialog-card" role="dialog" aria-modal="true">
            <div class="custom-actions-dialog-header">
              <div class="custom-actions-dialog-title">${this._t("external_actions_title")}</div>
              <button class="custom-actions-close-icon" data-custom-dialog-action="close" aria-label="${this._t("close")}">
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </div>
            <div class="custom-actions-dialog-subtitle">${this._t("external_actions_subtitle")}</div>
            <div class="custom-actions-grid">
              ${
                customEntities.length
                  ? customEntities
                      .map((entityId) => {
                        const label = escapeHtml(this._customEntityLabel(entityId));
                        const icon = this._customEntityIcon(entityId);
                        const status = this._customEntityStatus(entityId);
                        const escapedEntityId = escapeHtml(entityId);
                        return `
                          <button class="custom-entity-btn tone-${status.tone} ${status.active ? "is-active" : ""}" data-custom-entity="${escapedEntityId}" title="${label}">
                            <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
                            <span class="custom-entity-name">${label}</span>
                            <span class="custom-entity-state">${escapeHtml(status.label)}</span>
                          </button>
                        `;
                      })
                      .join("")
                  : `<div class="custom-actions-empty">${this._t("external_actions_empty")}</div>`
              }
            </div>
          </div>
        </div>
      `
      : "";
    const chargingCostOverlay = this._chargingCostDialogOpen
      ? `
        <div class="dialog-backdrop charging-cost-backdrop" data-cost-dialog-backdrop>
          <div class="charging-cost-dialog-card" role="dialog" aria-modal="true">
            <div class="charging-cost-dialog-header">
              <div class="charging-cost-dialog-title">${this._t("charging_cost_title")}</div>
              <button class="charging-cost-close-icon" data-cost-dialog-action="close" aria-label="${this._t("close")}">
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </div>
            <div class="charging-cost-dialog-subtitle">${chargingCostData.tariff === "bands" ? this._t("band_subtitle") : this._t("charging_cost_subtitle")}</div>
            ${this._chargingRangeControls()}
            <div data-cost-results>${
              chargingCostData.tariff === "bands"
                ? this._chargingBandsMarkup(chargingCostData)
                : chargingCostData.tariff === "range"
                ? this._chargingRangeFlatMarkup(chargingCostData)
                : chargingCostData.hasEnergy
                ? `
              <div class="charging-cost-grid">
                <div class="charging-cost-item">
                  <span class="charging-cost-item-label">${this._t("charging_period_value")}</span>
                  <span class="charging-cost-item-value">${chargingCostPeriodLabel}</span>
                </div>
                <div class="charging-cost-item">
                  <span class="charging-cost-item-label">${this._t("charging_type_value")}</span>
                  <span class="charging-cost-item-value">${chargingTypeLabel}</span>
                </div>
                <div class="charging-cost-item">
                  <span class="charging-cost-item-label">${this._t("charging_consumption_value")}</span>
                  <span class="charging-cost-item-value">${chargingCostEnergyLabel}</span>
                </div>
                <div class="charging-cost-item">
                  <span class="charging-cost-item-label">${this._t("charging_duration_value")}</span>
                  <span class="charging-cost-item-value">${chargingDurationLabel}</span>
                </div>
                <div class="charging-cost-item">
                  <span class="charging-cost-item-label">${this._t("charging_rate_value")}</span>
                  <span class="charging-cost-item-value">${chargingCostRateLabel}</span>
                </div>
                <div class="charging-cost-item total">
                  <span class="charging-cost-item-label">${this._t("charging_total_cost")}</span>
                  <span class="charging-cost-item-value">${chargingCostTotalLabel}</span>
                </div>
              </div>
            `
                : `<div class="charging-cost-empty">${this._t("charging_cost_unavailable")}</div>`
            }</div>
            <div class="charging-cost-dialog-actions">
              <button class="dialog-btn cancel" data-cost-dialog-action="close">${this._t("close")}</button>
            </div>
          </div>
        </div>
      `
      : "";

    const activeProfileKey = normalizeVehicleProfile(this._config.vehicle_profile);
    const isAtto3Family = activeProfileKey === "atto3" || activeProfileKey === "atto3Evo";

    this.shadowRoot.innerHTML = `
      <ha-card>
        <div class="wrap ${lowBattery ? "low" : ""}" style="--byd-hero-title-size:${titleFontSize}px;">
          <div class="hero-title">${escapeHtml(title)}</div>
          ${this._chargeEtaMarkup()}
          <div class="hero">
            <img class="car-image ${isAtto3Family ? "car-image-atto3" : ""}" src="${escapeHtml(imageUrl)}" data-fallback="${escapeHtml(profile.image)}" alt="${escapeHtml(profile.label)}" />
            <div class="hero-overlay">
              ${heroHybridOverlay}
              ${serviceOverlay}
              <div class="hero-badge-row">
                ${heroCustomBadge}
                ${heroChargingCostBadge}
                ${heroTrunkBadge}
                ${heroShutdownBadge}
                ${heroLockBadge}
              </div>
            </div>
          </div>

          ${alertRibbon}
          ${confirmationOverlay}
          ${locationMapOverlay}
          ${customEntitiesOverlay}
          ${chargingCostOverlay}

          <div class="category-tabs" role="radiogroup" aria-label="${this._t("aria_vehicle_categories")}">
            ${visibleTabs
              .map((tab) => {
                const active = tab.key === this._activeCategory ? "active" : "";
                return `
                  <button class="cat-tab ${active}" data-category="${tab.key}" aria-checked="${tab.key === this._activeCategory ? "true" : "false"}" role="radio">
                    <ha-icon icon="${escapeHtml(tab.icon)}"></ha-icon>
                    <span>${escapeHtml(tab.label)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          <div class="active-category-content">
            ${activeContent}
          </div>
        </div>
      </ha-card>
      <style>
        :host { display: block; }
        ha-card {
          border-radius: 30px;
          overflow: hidden;
          border: 1px solid rgba(150, 178, 210, .34);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.24),
            0 0 0 1px rgba(120,170,220,.12),
            0 28px 70px rgba(0,0,0,.62);
          background: transparent;
        }
        .wrap {
          position: relative;
          background:
            radial-gradient(circle at 14% 4%, rgba(58,93,134,.7) 0%, rgba(26,38,55,.95) 44%, rgba(10,14,22,1) 100%);
          padding: 14px;
          color: #fff;
          font-family: "Segoe UI", "SF Pro Text", "Arial", sans-serif;
        }
        .wrap.low {
          background: radial-gradient(circle at 18% 8%, #5e2830 0%, #1a1218 58%, #0a080d 100%);
        }
        .hero-title {
          margin: 2px 4px 10px;
          font-size: var(--byd-hero-title-size, clamp(30px, 5.4vw, 60px));
          font-weight: 900;
          line-height: 1.08;
          letter-spacing: .2px;
          color: #f3f8ff;
          text-shadow: 0 8px 22px rgba(0,0,0,.34);
          text-align: center;
        }
        .hero {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          min-height: 195px;
          background: #0b1119;
          border: 1px solid rgba(255,255,255,.12);
        }
        .car-image {
          width: 100%;
          height: 220px;
          object-fit: cover;
          display: block;
          filter: saturate(1.08) contrast(1.03);
        }
        .car-image-atto3 {
          object-fit: contain;
          transform: scale(.9);
          transform-origin: center 62%;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          display: block;
          padding: 14px;
          background: linear-gradient(180deg, rgba(5,7,10,.12), rgba(5,7,10,.72));
        }
        .hero-services-grid {
          position: absolute;
          top: 12px;
          left: 12px;
          display: grid;
          grid-template-columns: repeat(3, 34px);
          gap: 7px;
          max-width: 130px;
        }
        .hero-service-item {
          width: 34px;
          height: 34px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(186, 219, 246, .26);
          background: linear-gradient(180deg, rgba(20,32,48,.76), rgba(12,18,26,.88));
          box-shadow: inset 0 1px 0 rgba(255,255,255,.12);
        }
        .hero-battery-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          min-width: 80px;
          max-width: 88px;
          padding: 5px 7px;
          border-radius: 10px;
          border: 1px solid rgba(126,198,241,.42);
          background: linear-gradient(180deg, rgba(13,24,36,.72), rgba(10,17,26,.86));
          box-shadow: 0 0 14px rgba(76,179,236,.16), inset 0 1px 0 rgba(255,255,255,.15);
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        .hero-battery-badge.low {
          border-color: rgba(255,126,126,.58);
          box-shadow: 0 0 12px rgba(255,95,95,.18), inset 0 1px 0 rgba(255,255,255,.15);
        }
        .hero-battery-label {
          display: block;
          font-size: 9px;
          font-weight: 800;
          color: rgba(222,241,255,.82);
          line-height: 1.1;
        }
        .hero-battery-value {
          display: block;
          margin-top: 1px;
          font-size: 18px;
          font-weight: 900;
          line-height: 1;
          color: #f4fbff;
          text-shadow: 0 0 8px rgba(121,219,255,.36);
        }
        .hero-hybrid-strip {
          position: absolute;
          top: 12px;
          left: 50%;
          transform: translateX(-50%);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 5px 9px;
          border-radius: 11px;
          border: 1px solid rgba(162, 196, 228, .34);
          background: linear-gradient(180deg, rgba(11,20,31,.7), rgba(10,17,26,.82));
          box-shadow: inset 0 1px 0 rgba(255,255,255,.1);
          direction: ltr;
          unicode-bidi: plaintext;
          max-width: calc(100% - 170px);
          white-space: nowrap;
        }
        .hero-hybrid-strip ha-icon {
          width: 16px;
          height: 16px;
          --mdc-icon-size: 16px;
          color: rgba(226,243,255,.88);
        }
        .hero-hybrid-label {
          font-size: 13px;
          font-weight: 800;
          color: rgba(224,242,255,.9);
          line-height: 1;
        }
        .hero-hybrid-value {
          font-size: 15px;
          font-weight: 900;
          color: #f3fbff;
          line-height: 1;
          font-variant-numeric: tabular-nums;
        }
        .hero-hybrid-range {
          font-size: 19px;
          font-weight: 900;
          color: #ffffff;
          letter-spacing: 0;
          margin-left: 2px;
          font-variant-numeric: tabular-nums;
        }
        .hero-badge-row {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 12px;
          display: flex;
          direction: ltr;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          padding: 0 12px;
        }
        .hero-lock-badge,
        .hero-custom-badge,
        .hero-cost-badge,
        .hero-trunk-badge,
        .hero-shutdown-badge {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(5,9,14,.88);
          box-shadow: 0 0 18px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.1);
        }
        .hero-lock-badge {
          border: 1px solid rgba(255,255,255,.14);
        }
        .hero-lock-badge.unlocked {
          border-color: rgba(107, 230, 156, .65);
        }
        .hero-lock-badge.unlocked ha-icon {
          color: #8ef0b5;
        }
        .hero-lock-badge.locked {
          border-color: rgba(255, 90, 90, .65);
        }
        .hero-lock-badge.locked ha-icon {
          color: #ff9b9b;
        }
        .hero-lock-badge.actionable {
          cursor: pointer;
        }
        .hero-lock-badge.actionable:active {
          transform: scale(.96);
        }
        .hero-lock-badge ha-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          --mdc-icon-size: 20px;
          line-height: 0;
          margin: 0;
          transform: none;
          color: #fff;
        }
        .hero-custom-badge {
          border: 1px solid rgba(126,198,241,.48);
        }
        .hero-custom-badge.actionable {
          cursor: pointer;
        }
        .hero-custom-badge.actionable:active {
          transform: scale(.96);
        }
        .hero-custom-badge ha-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          --mdc-icon-size: 20px;
          color: #d9ecff;
        }
        .hero-cost-badge {
          border: 1px solid rgba(126,198,241,.48);
        }
        .hero-cost-badge.actionable {
          cursor: pointer;
        }
        .hero-cost-badge.actionable:active {
          transform: scale(.96);
        }
        .hero-cost-badge ha-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          --mdc-icon-size: 20px;
          color: #d9ecff;
        }
        .hero-trunk-badge {
          border: 1px solid rgba(255,255,255,.14);
        }
        .hero-trunk-badge.trunk-open {
          border-color: rgba(107, 230, 156, .65);
        }
        .hero-trunk-badge.trunk-open ha-icon {
          color: #8ef0b5;
        }
        .hero-trunk-badge.trunk-closed {
          border-color: rgba(255, 90, 90, .65);
        }
        .hero-trunk-badge.trunk-closed ha-icon {
          color: #ff9b9b;
        }
        .hero-trunk-badge.actionable {
          cursor: pointer;
        }
        .hero-trunk-badge.actionable:active {
          transform: scale(.96);
        }
        .hero-trunk-badge ha-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          --mdc-icon-size: 20px;
          color: #fff;
        }
        .hero-shutdown-badge {
          border: 1px solid rgba(255,255,255,.14);
        }
        .hero-shutdown-badge.vehicle-on {
          border-color: rgba(107, 230, 156, .65);
        }
        .hero-shutdown-badge.vehicle-on ha-icon {
          color: #8ef0b5;
        }
        .hero-shutdown-badge.vehicle-off {
          border-color: rgba(255, 90, 90, .65);
        }
        .hero-shutdown-badge.vehicle-off ha-icon {
          color: #ff9b9b;
        }
        .hero-shutdown-badge.actionable {
          cursor: pointer;
        }
        .hero-shutdown-badge.actionable:active {
          transform: scale(.96);
        }
        .hero-shutdown-badge ha-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          --mdc-icon-size: 20px;
          color: #fff;
        }
        .hero-service-item ha-icon {
          width: 20px;
          height: 20px;
          color: #d8ecff;
        }
        .hero-service-item.actionable {
          cursor: pointer;
        }
        .hero-service-item.readonly {
          opacity: .74;
        }
        .hero-service-item.actionable:active {
          transform: scale(.96);
        }
        .dialog-backdrop {
          position: absolute;
          inset: 0;
          z-index: 20;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          background: rgba(2, 6, 16, .78);
          backdrop-filter: blur(8px);
        }
        .dialog-card {
          width: min(100%, 380px);
          border-radius: 24px;
          padding: 22px 20px;
          background: linear-gradient(180deg, rgba(8, 13, 22, .96), rgba(5, 9, 15, .98));
          border: 1px solid rgba(255,255,255,.12);
          box-shadow: 0 24px 80px rgba(0,0,0,.4);
        }
        .dialog-title {
          margin: 0 0 12px;
          font-size: 18px;
          line-height: 1.2;
          font-weight: 800;
          color: #f8fbff;
          text-align: center;
        }
        .dialog-text {
          margin: 0 0 18px;
          font-size: 14px;
          line-height: 1.6;
          color: rgba(235,245,255,.86);
          text-align: center;
        }
        .dialog-pin-wrap {
          display: grid;
          gap: 6px;
          margin: 0 0 14px;
        }
        .dialog-pin-display {
          border: 1px solid rgba(157,190,220,.3);
          background: linear-gradient(180deg, rgba(17,23,33,.86), rgba(13,18,27,.9));
          border-radius: 12px;
          min-height: 42px;
          padding: 8px 12px;
          color: #e8f2fb;
          font-size: 16px;
          letter-spacing: .2em;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .dialog-pin-display.has-value {
          color: #f2f9ff;
        }
        .dialog-pin-keypad {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
          margin-top: 4px;
        }
        .dialog-pin-key {
          appearance: none;
          border: 1px solid rgba(157,190,220,.24);
          background: linear-gradient(180deg, rgba(20,29,40,.9), rgba(12,18,28,.94));
          border-radius: 12px;
          min-height: 40px;
          color: #e8f2fb;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          transition: transform .14s ease, filter .14s ease, border-color .2s ease;
        }
        .dialog-pin-key:hover {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }
        .dialog-pin-key.action {
          font-size: 12px;
          font-weight: 700;
        }
        .dialog-pin-key.enter {
          border-color: rgba(76,160,255,.42);
          background: linear-gradient(180deg, #5cb0ff, #1e5fbf);
          color: #fff;
        }
        .dialog-pin-hint {
          font-size: 11px;
          color: rgba(207,225,242,.72);
          text-align: center;
        }
        .dialog-pin-error {
          font-size: 12px;
          color: #ff9f9f;
          text-align: center;
          font-weight: 700;
        }
        .dialog-actions {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        .dialog-btn {
          appearance: none;
          border: 0;
          border-radius: 14px;
          padding: 11px 14px;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          transition: transform .16s ease, filter .16s ease;
        }
        .dialog-btn:hover {
          transform: translateY(-1px);
          filter: brightness(1.05);
        }
        .dialog-btn.cancel {
          background: rgba(255,255,255,.08);
          color: #e8f1ff;
        }
        .dialog-btn.confirm {
          background: linear-gradient(180deg, #5cb0ff, #1e5fbf);
          color: #fff;
        }
        .map-dialog-backdrop {
          z-index: 30;
        }
        .map-dialog-card {
          width: min(100%, 760px);
          border-radius: 24px;
          padding: 14px;
          background: linear-gradient(180deg, rgba(8, 13, 22, .98), rgba(5, 9, 15, .99));
          border: 1px solid rgba(255,255,255,.14);
          box-shadow: 0 24px 80px rgba(0,0,0,.45);
          display: grid;
          gap: 10px;
        }
        .map-dialog-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .map-dialog-title {
          font-size: 18px;
          font-weight: 900;
          color: #f4faff;
        }
        .map-dialog-close-icon {
          appearance: none;
          border: 1px solid rgba(255,255,255,.2);
          background: rgba(255,255,255,.08);
          color: #f0f8ff;
          border-radius: 12px;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform .15s ease, filter .15s ease;
        }
        .map-dialog-close-icon:hover {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }
        .map-dialog-close-icon ha-icon {
          width: 20px;
          height: 20px;
        }
        .location-map-frame {
          width: 100%;
          height: min(58vh, 460px);
          border: 0;
          border-radius: 16px;
          background: #0d1723;
        }
        .map-dialog-empty {
          min-height: 190px;
          border-radius: 16px;
          border: 1px dashed rgba(255,255,255,.2);
          background: rgba(255,255,255,.03);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: rgba(230,242,255,.84);
          padding: 14px;
          font-size: 14px;
          font-weight: 600;
        }
        .map-dialog-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }
        .map-dialog-link {
          color: #92d9ff;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
        }
        .map-dialog-link:hover {
          text-decoration: underline;
        }
        .custom-actions-backdrop {
          z-index: 31;
        }
        .custom-actions-dialog-card {
          width: min(100%, 760px);
          border-radius: 24px;
          padding: 14px;
          background: linear-gradient(180deg, rgba(8, 13, 22, .98), rgba(5, 9, 15, .99));
          border: 1px solid rgba(255,255,255,.14);
          box-shadow: 0 24px 80px rgba(0,0,0,.45);
          display: grid;
          gap: 10px;
        }
        .custom-actions-dialog-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .custom-actions-dialog-title {
          font-size: 18px;
          font-weight: 900;
          color: #f4faff;
        }
        .custom-actions-dialog-subtitle {
          font-size: 13px;
          color: rgba(220,236,252,.86);
        }
        .custom-actions-close-icon {
          appearance: none;
          border: 1px solid rgba(255,255,255,.2);
          background: rgba(255,255,255,.08);
          color: #f0f8ff;
          border-radius: 12px;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform .15s ease, filter .15s ease;
        }
        .custom-actions-close-icon:hover {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }
        .custom-actions-close-icon ha-icon {
          width: 20px;
          height: 20px;
        }
        .custom-actions-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
        }
        .custom-entity-btn {
          appearance: none;
          border: 1px solid rgba(255,255,255,.12);
          background: linear-gradient(180deg, rgba(255,255,255,.09), rgba(255,255,255,.03));
          color: #fff;
          border-radius: 14px;
          font-size: 14px;
          font-weight: 800;
          min-height: 64px;
          padding: 10px 8px;
          display: grid;
          grid-template-columns: 20px minmax(0, 1fr);
          grid-template-rows: auto auto;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.16);
          text-align: left;
          transition: transform .15s ease, border-color .15s ease, background .15s ease, box-shadow .15s ease;
        }
        .custom-entity-btn:hover {
          border-color: rgba(126,198,241,.62);
          box-shadow: 0 0 14px rgba(76,179,236,.18), inset 0 1px 0 rgba(255,255,255,.14);
        }
        .custom-entity-btn:active {
          transform: translateY(1px);
        }
        .custom-entity-btn ha-icon {
          width: 18px;
          height: 18px;
          color: #c9e7ff;
          grid-row: 1 / span 2;
          transition: color .18s ease, filter .18s ease;
        }
        .custom-entity-btn.is-active ha-icon {
          color: #8ff0be;
          filter: drop-shadow(0 0 8px rgba(120, 236, 170, .42));
        }
        .custom-entity-btn.tone-warn.is-active ha-icon {
          color: #ffc48f;
          filter: drop-shadow(0 0 8px rgba(255, 174, 103, .38));
        }
        .custom-entity-btn.tone-unavailable ha-icon {
          color: #ffb4b4;
          filter: saturate(.8);
        }
        .custom-entity-name {
          min-width: 0;
          white-space: normal;
          word-break: break-word;
          overflow-wrap: anywhere;
          line-height: 1.22;
        }
        .custom-entity-state {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-size: 11px;
          font-weight: 700;
          color: rgba(206,226,245,.88);
        }
        .custom-entity-btn.tone-active {
          border-color: rgba(122, 232, 162, .62);
          box-shadow: 0 0 12px rgba(122,232,162,.2), inset 0 1px 0 rgba(255,255,255,.14);
        }
        .custom-entity-btn.tone-active .custom-entity-state {
          color: #93efbf;
        }
        .custom-entity-btn.tone-inactive .custom-entity-state {
          color: rgba(206,226,245,.75);
        }
        .custom-entity-btn.tone-warn {
          border-color: rgba(255, 170, 110, .62);
          box-shadow: 0 0 12px rgba(255,170,110,.2), inset 0 1px 0 rgba(255,255,255,.14);
        }
        .custom-entity-btn.tone-warn .custom-entity-state {
          color: #ffd2a8;
        }
        .custom-entity-btn.tone-unavailable {
          border-color: rgba(255, 109, 109, .46);
          filter: saturate(.84);
        }
        .custom-entity-btn.tone-unavailable .custom-entity-state {
          color: #ffb2b2;
        }
        .custom-entity-btn.tone-info .custom-entity-state {
          color: #9bd6ff;
        }
        .custom-actions-empty {
          grid-column: 1 / -1;
          border-radius: 12px;
          border: 1px dashed rgba(255,255,255,.22);
          background: rgba(255,255,255,.04);
          color: rgba(225,240,255,.88);
          padding: 14px;
          text-align: center;
          font-size: 14px;
          font-weight: 700;
        }
        .charging-cost-backdrop {
          z-index: 32;
        }
        .charging-cost-dialog-card {
          width: min(100%, 460px);
          border-radius: 24px;
          padding: 14px;
          background: linear-gradient(180deg, rgba(8, 13, 22, .98), rgba(5, 9, 15, .99));
          border: 1px solid rgba(255,255,255,.14);
          box-shadow: 0 24px 80px rgba(0,0,0,.45);
          display: grid;
          gap: 10px;
        }
        .charging-cost-dialog-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .charging-cost-dialog-title {
          font-size: 18px;
          font-weight: 900;
          color: #f4faff;
        }
        .charging-cost-dialog-subtitle {
          font-size: 13px;
          color: rgba(220,236,252,.86);
        }
        .charging-cost-close-icon {
          appearance: none;
          border: 1px solid rgba(255,255,255,.2);
          background: rgba(255,255,255,.08);
          color: #f0f8ff;
          border-radius: 12px;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform .15s ease, filter .15s ease;
        }
        .charging-cost-close-icon:hover {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }
        .charging-cost-close-icon ha-icon {
          width: 20px;
          height: 20px;
        }
        .charging-cost-grid {
          display: grid;
          gap: 8px;
        }
        .charging-cost-item {
          border: 1px solid rgba(255,255,255,.12);
          background: linear-gradient(180deg, rgba(255,255,255,.08), rgba(255,255,255,.03));
          border-radius: 12px;
          padding: 10px 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .charging-cost-item.total {
          border-color: rgba(123, 210, 148, .5);
          box-shadow: 0 0 12px rgba(123, 210, 148, .18);
        }
        .charging-cost-item-label {
          font-size: 13px;
          font-weight: 700;
          color: rgba(224,245,255,.88);
        }
        .charging-cost-item-value {
          font-size: 16px;
          font-weight: 900;
          color: #f3fbff;
          direction: ltr;
          unicode-bidi: plaintext;
          text-align: left;
          font-variant-numeric: tabular-nums;
        }
        .charging-cost-empty {
          border-radius: 12px;
          border: 1px dashed rgba(255,255,255,.22);
          background: rgba(255,255,255,.04);
          color: rgba(225,240,255,.88);
          padding: 14px;
          text-align: center;
          font-size: 14px;
          font-weight: 700;
        }
        .charging-cost-dialog-actions {
          display: flex;
          justify-content: flex-end;
        }
        .hero-service-item.tone-cold {
          border-color: rgba(93,201,255,.52);
          box-shadow: 0 0 12px rgba(93,201,255,.24), inset 0 1px 0 rgba(255,255,255,.14);
        }
        .hero-service-item.tone-heat {
          border-color: rgba(255,102,102,.78);
          box-shadow: 0 0 14px rgba(255,96,96,.34), inset 0 1px 0 rgba(255,255,255,.14);
          background: linear-gradient(180deg, rgba(64,24,24,.82), rgba(26,10,10,.88));
        }
        .hero-service-item.tone-heat ha-icon {
          color: #ffb8b8;
          filter: drop-shadow(0 0 6px rgba(255,92,92,.45));
        }
        .hero-service-item.tone-hot {
          border-color: rgba(255,149,114,.54);
          box-shadow: 0 0 12px rgba(255,149,114,.25), inset 0 1px 0 rgba(255,255,255,.14);
        }
        .hero-service-item.tone-warn {
          border-color: rgba(255,119,109,.6);
          box-shadow: 0 0 12px rgba(255,119,109,.24), inset 0 1px 0 rgba(255,255,255,.14);
        }
        .alert-ribbon {
          margin-top: 10px;
          border-radius: 14px;
          border: 1px solid rgba(255,128,116,.54);
          background: linear-gradient(180deg, rgba(124,25,25,.30), rgba(65,13,13,.38));
          box-shadow: 0 0 18px rgba(255,97,87,.20), inset 0 1px 0 rgba(255,255,255,.14);
          overflow: hidden;
        }
        .alert-ribbon-inner {
          padding: 6px 10px;
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-items: center;
          gap: 8px;
        }
        .alert-ribbon-head {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #ffe2de;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .5px;
          margin-bottom: 0;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .alert-ribbon-body {
          min-width: 0;
        }
        .alert-ribbon.single .alert-ribbon-inner {
          grid-template-columns: minmax(0, 1fr) auto;
        }
        .alert-ribbon.single .alert-ribbon-body {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        .alert-ribbon.single .alert-ribbon-head {
          justify-self: start;
        }
        .alert-ribbon-sign {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 16px;
          height: 16px;
          font-size: 13px;
          line-height: 1;
          color: #ffc1bb;
          transform: translateY(-0.5px);
        }
        .alert-single {
          color: #fff4f2;
          font-size: 13px;
          font-weight: 800;
          line-height: 1.2;
          display: block;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          text-align: center;
          width: 100%;
        }
        .alert-marquee {
          flex: 1;
          overflow: hidden;
          white-space: nowrap;
          border-radius: 8px;
          background: rgba(0,0,0,.16);
          border: 1px solid rgba(255,154,144,.24);
        }
        .alert-marquee-track {
          display: inline-flex;
          align-items: center;
          min-width: max-content;
          gap: 24px;
          padding: 4px 0;
          animation: alert-scroll 18s linear infinite;
          will-change: transform;
        }
        .alert-marquee-line {
          color: #fff4f2;
          font-size: 13px;
          font-weight: 800;
          padding-inline: 8px;
          line-height: 1.2;
        }
        .panel {
          border-radius: 20px;
          padding: 8px 10px 7px;
          background:
            radial-gradient(circle at 85% 20%, rgba(93, 210, 255, .18), transparent 36%),
            radial-gradient(circle at 16% 60%, rgba(53, 137, 255, .14), transparent 35%),
            linear-gradient(180deg, rgba(255,255,255,.09), rgba(255,255,255,.03));
          border: 1px solid rgba(160, 188, 214, .26);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.16),
            inset 0 -20px 28px rgba(0,0,0,.42);
        }
        .category {
          margin-top: 12px;
          border-radius: 18px;
          padding: 10px;
          border: 1px solid rgba(160, 188, 214, .22);
          background:
            radial-gradient(circle at 24% 10%, rgba(58,120,188,.2), transparent 33%),
            linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.02));
        }
        .category-tabs {
          margin-top: 12px;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
          box-sizing: border-box;
        }
        .cat-tab {
          appearance: none;
          border: 1px solid rgba(157,190,220,.20);
          background: linear-gradient(180deg, rgba(24,35,49,.86), rgba(15,22,31,.9));
          border-radius: 12px;
          min-height: 44px;
          padding: 6px 4px;
          box-sizing: border-box;
          color: rgba(228,240,252,.92);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-size: clamp(13px, 1.1vw, 16px);
          font-weight: 800;
          cursor: pointer;
          transition: transform .12s ease, border-color .2s ease, box-shadow .2s ease, background .2s ease;
          text-align: center;
        }
        .cat-tab:hover { transform: translateY(-1px); }
        .cat-tab ha-icon {
          width: 16px;
          height: 16px;
          color: rgba(173,221,255,.92);
        }
        .cat-tab span {
          text-align: center;
          display: inline-block;
          width: 100%;
        }
        .cat-tab.active {
          border-color: rgba(84,194,255,.75);
          background: linear-gradient(180deg, rgba(0,184,255,.20), rgba(0,184,255,.06));
          box-shadow: 0 0 0 1px rgba(84,194,255,.35) inset, 0 10px 24px rgba(20,130,210,.2);
          color: #f4fbff;
        }
        .btn-feedback {
          animation: btn-pulse .45s ease;
        }
        .action-btn.btn-feedback {
          border-color: rgba(255, 175, 43, .95);
          background: linear-gradient(180deg, rgba(255, 166, 0, .95), rgba(204, 96, 0, .92));
          box-shadow: 0 0 18px rgba(255, 166, 0, .35), inset 0 1px 0 rgba(255,255,255,.16);
          color: #fff;
        }
        .action-btn.btn-feedback ha-icon {
          color: #fff;
        }
        .active-category-content {
          margin-top: 2px;
        }
        .category h3 {
          margin: 2px 2px 10px;
          font-size: 22px;
          text-transform: none;
          letter-spacing: .4px;
          color: rgba(255,255,255,.8);
          text-align: center;
          font-weight: 900;
        }
        .category-title-row {
          display: grid;
          grid-template-columns: 36px 1fr 36px;
          align-items: start;
          width: 100%;
          gap: 8px;
        }
        .category-title-icon {
          width: 36px;
          height: 36px;
          color: rgba(180, 227, 255, .92);
          filter: drop-shadow(0 0 7px rgba(99, 199, 255, .35));
          justify-self: start;
          align-self: start;
          margin-top: -2px;
        }
        .category-title-text {
          justify-self: center;
          text-align: center;
          line-height: 1.12;
        }
        .category-title-spacer {
          width: 36px;
          height: 36px;
        }
        .category h3.category-title-main {
          text-transform: none;
          letter-spacing: .2px;
          font-size: 32px;
          font-weight: 900;
          color: #f2f8ff;
          text-shadow: 0 2px 12px rgba(0,0,0,.35);
          text-align: center;
        }
        .battery-head {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 8px;
          margin-bottom: 4px;
        }
        .battery-head-status {
          font-size: 17px;
          color: rgba(237,247,255,.97);
          font-weight: 900;
          letter-spacing: .2px;
          text-align: end;
          justify-self: end;
        }
        .battery-head-range {
          font-size: 15px;
          font-weight: 800;
          color: rgba(224,245,255,.94);
          text-align: center;
          justify-self: center;
          line-height: 1.05;
          white-space: nowrap;
        }
        .battery-head-power {
          font-size: 18px;
          color: rgba(216,244,255,.98);
          font-weight: 900;
          text-align: left;
          text-shadow: 0 0 16px rgba(104,216,255,.45);
          line-height: 1;
          justify-self: start;
        }
        .battery-head-power .power-pair {
          display: inline-flex;
          align-items: baseline;
          gap: 4px;
          direction: ltr;
        }
        .battery-head-power .power-value {
          font-size: 1em;
          font-weight: 900;
          color: inherit;
        }
        .charging-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #ecf9ff;
        }
        .charging-icon {
          font-size: 20px;
          line-height: 1;
          text-shadow: 0 0 14px rgba(108, 219, 255, .75);
        }
        .charging-text {
          font-size: 15px;
          font-weight: 900;
          letter-spacing: .3px;
        }
        .battery-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 0;
        }
        .battery-shell {
          position: relative;
          flex: 1;
          height: 28px;
          border-radius: 999px;
          overflow: hidden;
          background: linear-gradient(180deg, #0a0f17, #1a2430);
          border: 1px solid rgba(188,214,236,.24);
          box-shadow:
            inset 0 4px 8px rgba(255,255,255,.14),
            inset 0 -12px 16px rgba(0,0,0,.72),
            0 0 0 1px rgba(54,118,170,.18);
        }
        .battery-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #6dd9ff 0%, #63d7d3 48%, #78f3b8 100%);
          box-shadow:
            inset 0 2px 8px rgba(255,255,255,.46),
            0 0 24px rgba(121,239,193,.4),
            0 0 22px rgba(105,204,255,.35);
          transition: none;
          position: relative;
          overflow: hidden;
        }
        .battery-fill.charging {
          transition: width .45s ease;
        }
        .battery-fill.charging::before {
          content: "";
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(90deg, transparent 0px, transparent 12px, rgba(255,255,255,.35) 13px, rgba(255,255,255,.35) 20px, transparent 32px);
          animation: electric-current 0.7s linear infinite;
        }
        .battery-fill.charging::after {
          content: "";
          position: absolute;
          top: 0;
          left: -40%;
          width: 40%;
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.8), rgba(0,229,255,.9), transparent);
          filter: blur(1px);
          animation: charge-wave 1.2s ease-in-out infinite;
        }
        .battery-gloss {
          position: absolute;
          top: 3px;
          left: 4px;
          right: 4px;
          height: 45%;
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(255,255,255,.42), rgba(255,255,255,0));
        }
        .battery-inline-state {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          z-index: 6;
          font-size: 14px;
          font-weight: 900;
          color: rgba(241,249,255,.96);
          padding: 2px 10px;
          border-radius: 999px;
          background: rgba(8,14,20,.46);
          border: 1px solid rgba(176,212,238,.35);
          text-shadow: 0 1px 8px rgba(0,0,0,.65);
          pointer-events: none;
          white-space: nowrap;
        }
        .battery-shell.is-charging .battery-inline-state {
          display: none !important;
        }
        .battery-percent {
          min-width: 84px;
          text-align: right;
          font-size: 46px;
          font-weight: 900;
          line-height: 1;
          color: #f8feff;
          text-shadow:
            0 0 18px rgba(120,220,255,.75),
            0 0 34px rgba(81,187,255,.5);
          margin-top: 0;
        }
        .battery-sub {
          margin-top: 4px;
          color: rgba(226,239,252,.92);
          font-size: 14px;
          font-weight: 700;
          text-align: right;
        }
        .battery-sub .charge-state {
          font-size: 15px;
          font-weight: 900;
          color: #f2fbff;
        }
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
        }
        .fuel-summary-panel {
          margin-top: 8px;
          border-radius: 14px;
          padding: 8px 9px;
          border: 1px solid rgba(157,190,220,.24);
          background: linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.02));
          box-shadow: inset 0 1px 0 rgba(255,255,255,.1);
        }
        .fuel-summary-head {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
        }
        .fuel-summary-title {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 800;
          color: rgba(224,242,255,.9);
        }
        .fuel-summary-title ha-icon {
          width: 14px;
          height: 14px;
          --mdc-icon-size: 14px;
          color: rgba(205,232,255,.92);
        }
        .fuel-summary-percent {
          font-size: 17px;
          font-weight: 900;
          color: #f3fbff;
          direction: ltr;
          unicode-bidi: plaintext;
          font-variant-numeric: tabular-nums;
          text-shadow: 0 0 10px rgba(121,219,255,.22);
        }
        .fuel-summary-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .fuel-shell {
          position: relative;
          flex: 1;
          height: 22px;
          border-radius: 999px;
          overflow: hidden;
          background: linear-gradient(180deg, #0a0f17, #1a2430);
          border: 1px solid rgba(188,214,236,.24);
          box-shadow:
            inset 0 4px 8px rgba(255,255,255,.12),
            inset 0 -12px 16px rgba(0,0,0,.72),
            0 0 0 1px rgba(54,118,170,.16);
        }
        .fuel-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #ff9f4a 0%, #ffbe72 55%, #ffd7a3 100%);
          box-shadow:
            inset 0 2px 8px rgba(255,255,255,.36),
            0 0 18px rgba(255,148,84,.34);
          transition: width .35s ease;
        }
        .fuel-gloss {
          position: absolute;
          top: 3px;
          left: 4px;
          right: 4px;
          height: 45%;
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(255,255,255,.36), rgba(255,255,255,0));
        }
        .fuel-percent {
          min-width: 58px;
          text-align: right;
          font-size: 22px;
          font-weight: 900;
          line-height: 1;
          color: #f3fbff;
          text-shadow: 0 0 12px rgba(121,219,255,.24);
          direction: ltr;
          unicode-bidi: plaintext;
          font-variant-numeric: tabular-nums;
        }
        .vehicle-metrics {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
        .metric {
          border-radius: 14px;
          padding: 8px 9px;
          background: rgba(255,255,255,.06);
          border: 1px solid rgba(255,255,255,.10);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
        }
        .metric label {
          font-size: clamp(14px, 1.2vw, 18px);
          color: rgba(255,255,255,.70);
          display: block;
          width: 100%;
          text-align: center;
          font-weight: 700;
          line-height: 1.05;
        }
        .metric strong {
          font-size: clamp(19px, 1.7vw, 26px);
          margin-top: 3px;
          display: block;
          width: 100%;
          text-align: center;
          color: #fff;
          line-height: 1.02;
          font-weight: 900;
        }
        .climate-metrics {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 7px;
        }
        .climate-metrics .metric {
          padding: 7px 8px;
          min-height: 72px;
        }
        .climate-metrics .metric label {
          font-size: clamp(13px, 1.1vw, 17px);
        }
        .climate-metrics .metric strong {
          font-size: clamp(18px, 1.6vw, 24px);
          margin-top: 2px;
        }
        .actions {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        .action-btn {
          appearance: none;
          border: 1px solid rgba(255,255,255,.12);
          background: linear-gradient(180deg, rgba(255,255,255,.09), rgba(255,255,255,.03));
          color: #fff;
          border-radius: 14px;
          font-size: clamp(16px, 1.3vw, 19px);
          font-weight: 800;
          padding: 11px 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          cursor: pointer;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.16);
          text-align: center;
          transition: transform .15s ease, border-color .15s ease, background .15s ease, box-shadow .15s ease;
        }
        .action-btn.active {
          border-color: rgba(126,198,241,.92);
          background: linear-gradient(180deg, rgba(35,112,175,.96), rgba(18,61,99,.95));
          box-shadow: 0 0 18px rgba(76,179,236,.2), inset 0 1px 0 rgba(255,255,255,.12);
        }
        .action-btn.climate-on.active {
          border-color: rgba(126,198,241,.92);
          background: linear-gradient(180deg, rgba(35,112,175,.96), rgba(18,61,99,.95));
          box-shadow: 0 0 18px rgba(76,179,236,.2), inset 0 1px 0 rgba(255,255,255,.12);
        }
        .action-btn.climate-on.climate-mode-heat.active {
          border-color: rgba(255,126,126,.92);
          background: linear-gradient(180deg, rgba(255,95,95,.96), rgba(180,50,50,.95));
          box-shadow: 0 0 18px rgba(255,95,95,.2), inset 0 1px 0 rgba(255,255,255,.12);
        }
        .action-btn.climate-on.climate-mode-cool.active {
          border-color: rgba(126,198,241,.92);
          background: linear-gradient(180deg, rgba(35,112,175,.96), rgba(18,61,99,.95));
          box-shadow: 0 0 18px rgba(76,179,236,.2), inset 0 1px 0 rgba(255,255,255,.12);
        }
        .action-btn.climate-off.active {
          border-color: rgba(126,198,241,.92);
          background: linear-gradient(180deg, rgba(35,112,175,.96), rgba(18,61,99,.95));
          box-shadow: 0 0 18px rgba(76,179,236,.2), inset 0 1px 0 rgba(255,255,255,.12);
        }
        .action-btn:active { transform: translateY(1px); }
        .action-btn ha-icon { width: 19px; height: 19px; }
        .action-btn span {
          text-align: center;
          width: 100%;
          display: inline-block;
        }
        .location-actions {
          margin-top: 10px;
          display: grid;
          grid-template-columns: 1fr;
        }
        .location-map-btn {
          min-height: 44px;
          border-color: rgba(98, 192, 255, .44);
          background: linear-gradient(180deg, rgba(35,112,175,.28), rgba(18,61,99,.2));
          box-shadow: 0 0 14px rgba(76,179,236,.16), inset 0 1px 0 rgba(255,255,255,.12);
        }
        .seat-wrap {
          margin-top: 10px;
          border-radius: 14px;
          padding: 10px;
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.09);
        }
        .seat-header {
          font-size: 17px;
          color: rgba(244,251,255,.95);
          margin-bottom: 10px;
          letter-spacing: .4px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          text-align: center;
          font-weight: 900;
          text-shadow: 0 0 10px rgba(106,197,255,.3);
          min-height: 24px;
        }
        .seat-header span {
          direction: rtl;
          display: inline-block;
          width: 100%;
          text-align: center;
        }
        .seat-header ha-icon {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 20px;
          height: 20px;
          color: rgba(255, 169, 128, .95);
          filter: drop-shadow(0 0 7px rgba(255, 121, 88, .42));
        }
        .seat-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
        }
        .seat-control {
          border-radius: 12px;
          padding: 8px;
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.08);
        }
        .seat-title {
          font-size: clamp(15px, 1.25vw, 18px);
          color: rgba(255,255,255,.78);
          margin-bottom: 7px;
          text-align: center;
          font-weight: 800;
        }
        .seat-levels {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 6px;
        }
        .seat-level {
          appearance: none;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 9px;
          min-height: 30px;
          background: rgba(255,255,255,.03);
          color: rgba(255,255,255,.85);
          font-size: clamp(14px, 1.15vw, 16px);
          font-weight: 800;
          cursor: pointer;
          text-align: center;
        }
        .seat-level.active {
          border-color: rgba(156,197,230,.72);
          background: linear-gradient(180deg, rgba(133,161,191,.45), rgba(112,139,167,.36));
          color: #f2f8ff;
          box-shadow: 0 0 16px rgba(143,186,225,.26), inset 0 1px 0 rgba(255,255,255,.2);
        }
        .seat-level.active.level-off {
          border-color: rgba(156,197,230,.72);
          background: linear-gradient(180deg, rgba(133,161,191,.45), rgba(112,139,167,.36));
          color: #f2f8ff;
          box-shadow: 0 0 16px rgba(143,186,225,.26), inset 0 1px 0 rgba(255,255,255,.2);
        }
        .seat-level.active.level-low {
          border-color: rgba(255,179,71,.6);
          background: rgba(255,179,71,.26);
          color: #ffd18f;
          box-shadow: 0 0 14px rgba(255,179,71,.28);
        }
        .seat-level.active.level-high {
          border-color: rgba(255,96,88,.7);
          background: rgba(255,96,88,.28);
          color: #ffb2ad;
          box-shadow: 0 0 16px rgba(255,96,88,.32);
        }
        .seat-level.active.level-medium {
          border-color: rgba(255,160,104,.65);
          background: rgba(255,160,104,.24);
          color: #ffd8b5;
          box-shadow: 0 0 15px rgba(255,160,104,.3);
        }
        .seat-level.active.level-cool {
          border-color: rgba(115,186,255,.72);
          background: rgba(86,165,244,.24);
          color: #cae8ff;
          box-shadow: 0 0 16px rgba(86,165,244,.32);
        }
        .seat-control.seat-cooling .seat-level.active.level-high {
          border-color: rgba(115,186,255,.72);
          background: rgba(86,165,244,.24);
          color: #cae8ff;
          box-shadow: 0 0 16px rgba(86,165,244,.32);
        }
        .seat-control.seat-cooling .seat-level.active.level-medium {
          border-color: rgba(115,186,255,.65);
          background: rgba(86,165,244,.24);
          color: #ffd8b5;
          box-shadow: 0 0 15px rgba(115,186,255,.3);
        }
        .seat-control.seat-cooling .seat-level.active.level-low {
          border-color: rgba(115,186,255,.6);
          background: rgba(86,165,244,.2);
          color: #cae8ff;
          box-shadow: 0 0 14px rgba(86,165,244,.28);
        }
        .climate-controls {
          margin-top: 10px;
          border-radius: 14px;
          padding: 8px;
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.09);
        }
        .climate-row {
          display: grid;
          gap: 6px;
          margin-top: 6px;
        }
        .climate-row:first-child {
          margin-top: 0;
        }
        .climate-row-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .climate-row-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .climate-btn {
          appearance: none;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 9px;
          min-height: 30px;
          background: rgba(255,255,255,.04);
          color: rgba(255,255,255,.9);
          font-size: clamp(14px, 1.15vw, 16px);
          font-weight: 800;
          cursor: pointer;
          padding: 0 6px;
          text-align: center;
        }
        .climate-btn-temp {
          cursor: default;
          pointer-events: none;
          border-color: rgba(133,186,224,.28);
          background: linear-gradient(180deg, rgba(26,40,58,.55), rgba(17,27,39,.62));
          color: rgba(227,243,255,.95);
        }
        .climate-btn.on {
          background: rgba(0,217,255,.2);
          border-color: rgba(0,217,255,.55);
          box-shadow: 0 0 15px rgba(0,217,255,.3);
        }
        .climate-btn.active-cool {
          background: rgba(77,175,255,.24);
          border-color: rgba(77,175,255,.64);
          color: #b8e3ff;
        }
        .climate-btn.active-heat {
          background: rgba(255,129,77,.24);
          border-color: rgba(255,129,77,.64);
          color: #ffd0b8;
        }
        .target-box {
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 9px;
          min-height: 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 8px;
          background: rgba(255,255,255,.03);
        }
        .target-box span {
          font-size: clamp(13px, 1.1vw, 15px);
          color: rgba(255,255,255,.68);
          font-weight: 700;
        }
        .target-box strong {
          font-size: clamp(17px, 1.5vw, 21px);
          color: #fff;
          font-weight: 900;
        }
        .tires {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        .tire-card {
          border-radius: 14px;
          padding: 10px 11px;
          background: rgba(255,255,255,.06);
          border: 1px solid rgba(255,255,255,.10);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
        }
        .tire-card.warn { animation: blink 1s infinite; }
        .tire-title { font-size: clamp(15px, 1.25vw, 18px); color: rgba(255,255,255,.78); text-align: center; width: 100%; font-weight: 800; line-height: 1.06; }
        .tire-value { margin-top: 4px; font-size: clamp(20px, 1.8vw, 26px); font-weight: 900; text-align: center; width: 100%; line-height: 1.02; }
        @keyframes electric-current { 0% { transform: translateX(-36px); } 100% { transform: translateX(36px); } }
        @keyframes charge-wave { 0% { left: -40%; opacity: .2; } 35% { opacity: 1; } 100% { left: 100%; opacity: .3; } }
        @keyframes blink { 0%, 100% { filter: brightness(1); } 50% { filter: brightness(1.18); } }
        @keyframes alert-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes btn-pulse {
          0% { transform: scale(1); box-shadow: 0 0 0 rgba(116,217,255,0); }
          40% { transform: scale(1.03); box-shadow: 0 0 18px rgba(116,217,255,.34); }
          100% { transform: scale(1); box-shadow: 0 0 0 rgba(116,217,255,0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .alert-marquee-track { animation: none; }
          .btn-feedback { animation: none; }
        }
        @media (max-width: 540px) {
          .hero-title {
            margin: 0 2px 8px;
            font-size: calc(var(--byd-hero-title-size, 44px) * 0.82);
          }
          .car-image { height: 190px; }
          .hero { min-height: 165px; }
          .hero-services-grid {
            grid-template-columns: repeat(3, 30px);
            gap: 6px;
            max-width: 114px;
            top: 10px;
            left: 10px;
          }
          .hero-battery-badge {
            top: 10px;
            right: 10px;
            min-width: 74px;
            max-width: 80px;
            padding: 4px 6px;
            border-radius: 8px;
          }
          .hero-battery-label { font-size: 9px; }
          .hero-battery-value { font-size: 16px; margin-top: 1px; }
          .hero-service-item {
            width: 30px;
            height: 30px;
            border-radius: 9px;
          }
          .hero-service-item ha-icon {
            width: 17px;
            height: 17px;
          }
          .hero-custom-badge,
          .hero-lock-badge,
          .hero-cost-badge,
          .hero-trunk-badge,
          .hero-shutdown-badge {
            width: 36px;
            height: 36px;
          }
          .hero-custom-badge ha-icon,
          .hero-lock-badge ha-icon,
          .hero-cost-badge ha-icon,
          .hero-trunk-badge ha-icon,
          .hero-shutdown-badge ha-icon {
            --mdc-icon-size: 18px;
            width: 18px;
            height: 18px;
          }
          .hero-badge-row {
            gap: 7px;
          }
          .hero-hybrid-strip {
            top: 8px;
            left: 50%;
            transform: translateX(-50%);
            gap: 6px;
            padding: 4px 7px;
            border-radius: 9px;
            max-width: calc(100% - 150px);
          }
          .hero-hybrid-strip ha-icon {
            --mdc-icon-size: 14px;
            width: 14px;
            height: 14px;
          }
          .hero-hybrid-label { font-size: 12px; }
          .hero-hybrid-value {
            font-size: 13px;
          }
          .hero-hybrid-range {
            font-size: 16px;
          }
          .alert-ribbon-inner { padding: 5px 8px; gap: 6px; grid-template-columns: auto minmax(0, 1fr); }
          .alert-single { font-size: 12px; }
          .alert-marquee-line { font-size: 12px; }
          .category h3 { font-size: 19px; }
          .category h3.category-title-main { font-size: 26px; }
          .category-title-row { grid-template-columns: 30px 1fr 30px; }
          .category-title-icon { width: 30px; height: 30px; }
          .category-title-spacer { width: 30px; height: 30px; }
          .category-tabs { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .cat-tab { min-height: 40px; font-size: 13px; gap: 5px; }
          .cat-tab ha-icon { width: 14px; height: 14px; }
          .metric label { font-size: 13px; }
          .metric strong { font-size: 18px; }
          .fuel-summary-panel { padding: 7px 8px; }
          .fuel-summary-title { font-size: 12px; }
          .fuel-summary-title ha-icon { --mdc-icon-size: 12px; width: 12px; height: 12px; }
          .fuel-summary-percent { font-size: 15px; }
          .fuel-shell { height: 20px; }
          .fuel-percent { font-size: 19px; min-width: 50px; }
          .action-btn { font-size: 14px; }
          .action-btn ha-icon { width: 17px; height: 17px; }
          .custom-actions-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
          .custom-entity-btn { min-height: 50px; font-size: 13px; }
          .custom-actions-dialog-subtitle { font-size: 12px; }
          .seat-level { min-height: 30px; font-size: 13px; }
          .climate-btn[data-climate-action] {
            box-sizing: border-box;
            min-height: 44px;
            padding: 6px 8px;
            font-size: 14px;
          }
          .target-box { min-height: 30px; }
          .target-box span { font-size: 12px; }
          .target-box strong { font-size: 16px; }
          .tire-title { font-size: 13px; }
          .tire-value { font-size: 20px; }
          .battery-head-status { font-size: 14px; }
          .battery-head-power { font-size: 14px; }
          .battery-head-range { font-size: 13px; }
          .battery-percent { font-size: 34px; min-width: 64px; }
          .battery-sub { font-size: 13px; }
          .charging-text { font-size: 15px; }
          .battery-sub .charge-state { font-size: 14px; }
          .battery-inline-state { font-size: 12px; padding: 1px 8px; }
          .seat-grid { grid-template-columns: 1fr; }
          .vehicle-metrics { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .climate-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .climate-metrics .metric {
            min-height: 52px;
            padding: 5px 7px;
          }
          .climate-metrics .metric label { font-size: 12px; }
          .climate-metrics .metric strong { font-size: 17px; }
          .climate-row-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .climate-row-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .map-dialog-card {
            padding: 10px;
            border-radius: 18px;
          }
          .map-dialog-title {
            font-size: 16px;
          }
          .location-map-frame {
            height: min(52vh, 340px);
            border-radius: 12px;
          }
        }
        .climate-btn[disabled]:not(.climate-btn-temp) { opacity: .4; cursor: default; }
        .extra-metric { cursor: pointer; }
        /* La tarjeta puede ser angosta en una pantalla ancha: nada depende del ancho de pantalla
           y ningun texto se sale de su caja. */
        .metric, .metric label, .metric strong, .seat-control, .seat-title, .seat-level, .custom-entity-state { min-width: 0; max-width: 100%; box-sizing: border-box; overflow-wrap: anywhere; }
        .metric label, .climate-metrics .metric label { font-size: 13px; line-height: 1.15; }
        .metric strong, .climate-metrics .metric strong { font-size: 18px; line-height: 1.15; }
        .metric.extra-metric strong { font-size: 16px; }
        .climate-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .vehicle-metrics { grid-template-columns: repeat(auto-fit, minmax(min(100%, 8.5em), 1fr)); }
        .seat-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 16em), 1fr)); }
        .seat-title { font-size: 15px; }
        .band-row { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr); gap: 8px; align-items: center; border-left: 4px solid rgba(255,255,255,.25); }
        .band-row > span { min-width: 0; overflow-wrap: anywhere; }
        .band-name { display: grid; gap: 1px; font-size: 14px; color: #f3fbff; }
        .band-name small { font-size: 11px; font-weight: 600; color: rgba(214,232,250,.78); }
        .band-kwh, .band-cost { font-size: 14px; font-weight: 800; color: #f3fbff; text-align: right; font-variant-numeric: tabular-nums; }
        .band-valle { border-left-color: #4fc3f7; }
        .band-llano { border-left-color: #ffd166; }
        .band-punta { border-left-color: #ff6b6b; }
        .band-total { border-left-color: rgba(123, 210, 148, .8); }
        .band-row.now { box-shadow: 0 0 0 1px rgba(255,255,255,.4), 0 0 12px rgba(255,255,255,.12); }
        .band-note { color: rgba(214,232,250,.78); font-size: 11px; line-height: 1.35; grid-column: 1 / -1; }
        .charging-cost-dialog-card { max-height: 100%; overflow-y: auto; box-sizing: border-box; }
        .band-range { display: grid; gap: 8px; margin: 2px 0 10px; }
        .band-range-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 3px; border-radius: 12px; background: rgba(13,18,27,.55); border: 1px solid rgba(157,190,220,.18); }
        .band-range-tab { appearance: none; border: 0; border-radius: 9px; padding: 8px 6px; background: transparent; color: rgba(214,232,250,.85); font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; min-width: 0; overflow-wrap: anywhere; }
        .band-range-tab.active { background: rgba(120,190,255,.22); color: #fff; box-shadow: inset 0 0 0 1px rgba(160,210,255,.45); }
        .band-range-fields { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
        .band-range-fields label { display: grid; gap: 4px; min-width: 0; font-size: 11px; font-weight: 700; color: rgba(214,232,250,.78); }
        .band-range-fields input { width: 100%; min-width: 0; box-sizing: border-box; padding: 8px; border-radius: 10px; border: 1px solid rgba(157,190,220,.3); background: rgba(13,18,27,.65); color: #f3fbff; font: inherit; font-size: 13px; color-scheme: dark; }
        @media (min-width: 560px) { .band-range-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        .charging-cost-item.band-period-long { display: grid; grid-template-columns: minmax(0, 1fr); gap: 3px; justify-items: start; }
        .charging-cost-item.band-period-long .charging-cost-item-value { text-align: left; }
        .charging-cost-item-label, .charging-cost-item-value { min-width: 0; overflow-wrap: anywhere; }
        .charge-eta { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 14px; width: fit-content; max-width: 100%; box-sizing: border-box; margin: 0 auto 8px; padding: 7px 12px; border-radius: 12px; border: 1px solid rgba(110,231,160,.45); background: rgba(46,160,96,.18); color: #e6fff0; font-size: 14px; font-weight: 700; text-align: center; }
        .charge-eta ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; color: #7df0a8; }
        .charge-eta-item { min-width: 0; overflow-wrap: anywhere; }
        .charge-eta-item strong { font-size: 16px; font-weight: 900; color: #fff; white-space: nowrap; }
        .seat-level { padding: 3px 2px; font-size: 13px; line-height: 1.1; }
        .custom-actions-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 9.5em), 1fr)); }
        .hero-lock-badge.unknown, .hero-trunk-badge.trunk-unknown { opacity: .65; }
      </style>
    `;

    this.shadowRoot.querySelectorAll(".action-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        this._flashButtonFeedback(btn);
        const key = btn.getAttribute("data-key");
        const action = btn.getAttribute("data-action");
        if (!key || !action) return;
        if (action === "toggle") this._callToggle(key);
        if (action === "lock") this._callLock(key, false);
        if (action === "unlock") this._showConfirmation("unlock", { key });
        if (action === "climate_on") this._callClimatePower(true);
        if (action === "climate_off") this._callClimatePower(false);
        if (action === "location_map") this._showLocationMapDialog();
        if (action === "press") {
          this._callButton(key);
          if (this._buttonFeedbacks) {
            this._buttonFeedbacks.set(key, { text: this._t("executed"), until: Date.now() + 2000 });
          }
          this._render();
        }
      });
    });

    this.shadowRoot.querySelectorAll(".seat-level").forEach((btn) => {
      btn.addEventListener("click", () => {
        this._flashButtonFeedback(btn);
        const key = btn.getAttribute("data-seat");
        const option = btn.getAttribute("data-option");
        if (!key || !option) return;
        this._seatUiOverrides[key] = { option, ts: Date.now() };
        this._render();
        this._callSelectOption(key, option);
      });
    });

    this.shadowRoot.querySelectorAll(".climate-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        this._flashButtonFeedback(btn);
        const action = btn.getAttribute("data-climate-action");
        if (!action) return;
        if (action === "power") {
          this._callClimatePower(!climateIsOn);
          return;
        }
        if (action === "temp_down") {
          const next = clamp(climateTemp - 1, climateMin, climateMax);
          this._callClimateSetTemp(next);
          return;
        }
        if (action === "temp_up") {
          const next = clamp(climateTemp + 1, climateMin, climateMax);
          this._callClimateSetTemp(next);
          return;
        }
        if (action === "preset_cool") {
          this._callClimatePreset("cool");
          return;
        }
        if (action === "preset_heat") {
          this._callClimatePreset("heat");
          return;
        }
        if (action === "comfort_21") {
          const next = clamp(21, climateMin, climateMax);
          this._callClimateSetTemp(next);
        }
      });
    });

    this.shadowRoot.querySelectorAll(".cat-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        this._flashButtonFeedback(btn);
        const key = btn.getAttribute("data-category");
        if (!key || key === this._activeCategory) return;
        this._activeCategory = key;
        this._persistActiveCategory(key);
        this._render();
      });
    });

    this.shadowRoot.querySelectorAll(".hero-service-item.actionable").forEach((item) => {
      item.addEventListener("click", () => {
        this._flashButtonFeedback(item);
        const indicatorId = item.getAttribute("data-indicator");
        this._handleServiceIndicatorAction(indicatorId);
      });
    });

    this.shadowRoot.querySelectorAll(".hero-lock-badge.actionable").forEach((badge) => {
      badge.addEventListener("click", () => {
        this._flashButtonFeedback(badge);
        this._callToggle("lock");
      });
    });

    this.shadowRoot.querySelectorAll("[data-more-info]").forEach((item) => {
      item.addEventListener("click", () => this._showMoreInfo(item.getAttribute("data-more-info")));
    });

    this.shadowRoot.querySelectorAll("[data-hero-custom-actions]").forEach((badge) => {
      badge.addEventListener("click", () => {
        this._flashButtonFeedback(badge);
        this._showCustomEntitiesDialog();
      });
    });

    this.shadowRoot.querySelectorAll("[data-hero-charging-cost]").forEach((badge) => {
      badge.addEventListener("click", () => {
        this._flashButtonFeedback(badge);
        this._showChargingCostDialog();
      });
    });

    this.shadowRoot.querySelectorAll("[data-hero-trunk].actionable").forEach((badge) => {
      badge.addEventListener("click", () => {
        this._flashButtonFeedback(badge);
        const intent = this._trunkIntent();
        if (intent) this._showConfirmation(intent, {});
      });
    });

    this.shadowRoot.querySelectorAll("[data-hero-shutdown]").forEach((badge) => {
      badge.addEventListener("click", () => {
        this._flashButtonFeedback(badge);
        this._showConfirmation("shutdown_vehicle", {});
      });
    });

    this.shadowRoot.querySelectorAll("[data-dialog-backdrop]").forEach((backdrop) => {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) this._hideConfirmation();
      });
    });

    this.shadowRoot.querySelectorAll("[data-map-dialog-backdrop]").forEach((backdrop) => {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) this._hideLocationMapDialog();
      });
    });

    this.shadowRoot.querySelectorAll("[data-custom-dialog-backdrop]").forEach((backdrop) => {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) this._hideCustomEntitiesDialog();
      });
    });

    this.shadowRoot.querySelectorAll("[data-cost-dialog-backdrop]").forEach((backdrop) => {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) this._hideChargingCostDialog();
      });
    });

    this.shadowRoot.querySelectorAll(".dialog-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.getAttribute("data-dialog-action");
        if (action === "cancel") {
          this._hideConfirmation();
          return;
        }
        if (action === "confirm") {
          this._submitConfirmation();
        }
      });
    });

    this.shadowRoot.querySelectorAll("[data-pin-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-pin-key");
        if (!key) return;
        if (key === "enter") {
          this._submitConfirmation();
          return;
        }
        this._applyConfirmationPinKey(key);
      });
    });

    this.shadowRoot.querySelectorAll("[data-map-dialog-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.getAttribute("data-map-dialog-action");
        if (action === "close") {
          this._hideLocationMapDialog();
        }
      });
    });

    this.shadowRoot.querySelectorAll("[data-custom-dialog-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.getAttribute("data-custom-dialog-action");
        if (action === "close") {
          this._hideCustomEntitiesDialog();
        }
      });
    });

    this.shadowRoot.querySelectorAll("[data-cost-dialog-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.getAttribute("data-cost-dialog-action");
        if (action === "close") {
          this._hideChargingCostDialog();
        }
      });
    });
    this._bindBandRange();

    this.shadowRoot.querySelectorAll("[data-custom-entity]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this._flashButtonFeedback(btn);
        const entityId = btn.getAttribute("data-custom-entity");
        if (!entityId) return;
        this._callCustomEntity(entityId);
        if (this._buttonFeedbacks) {
          this._buttonFeedbacks.set(`custom:${entityId}`, { text: this._t("executed"), until: Date.now() + 1500 });
        }
      });
    });

    const heroImage = this.shadowRoot.querySelector(".car-image");
    if (heroImage) {
      heroImage.addEventListener("error", () => {
        const currentSrc = heroImage.getAttribute("src") || "";
        const fallback = heroImage.getAttribute("data-fallback");
        if (!currentSrc.includes("/pic/") && !currentSrc.startsWith("data:")) {
          const picSrc = currentSrc.replace(/\/([^/]+)$/, "/pic/$1");
          heroImage.setAttribute("src", picSrc);
          return;
        }
        if (fallback && heroImage.getAttribute("src") !== fallback) {
          heroImage.setAttribute("src", fallback);
        }
      });
    }
  }

  _mapped(logicalKey) {
    const entities = this._config?.entities || {};
    // Si el casillero figura en `entities` manda eso (vacío = desactivado).
    if (Object.prototype.hasOwnProperty.call(entities, logicalKey)) return toEntityList(entities[logicalKey]);
    const auto = this._autoEntity(logicalKey);
    return auto ? [auto] : [];
  }

  _autoEntity(logicalKey) {
    // Solo por prefijo exacto. Nunca se "adivina" entre las demás entidades de la casa.
    const prefix = String(this._config?.entity_prefix || "").trim();
    const hint = ENTITY_HINTS[logicalKey];
    const states = this._hass?.states;
    if (!prefix || !hint || !states) return null;
    const suffixes = this._preferredSuffixesForLogicalKey(logicalKey, hint.suffixes);
    for (const domain of hint.domains) {
      for (const suffix of suffixes) {
        const candidate = `${domain}.${prefix}_${suffix}`;
        if (states[candidate]) return candidate;
      }
    }
    return null;
  }

  _isInverted(logicalKey) {
    return normalizeStringList(this._config?.invert).includes(logicalKey);
  }

  _isRunnable(entityId) {
    return Boolean(entityId) && ACTION_DOMAINS.includes(domainOf(entityId));
  }

  /* Ejecuta cualquier tipo de entidad según lo que se quiera hacer. */
  _run(entityId, intent = "on") {
    if (!entityId || !this._hass) return false;
    const domain = domainOf(entityId);
    let service = null;
    if (domain === "button" || domain === "input_button") service = "press";
    else if (domain === "script" || domain === "scene") service = "turn_on";
    else if (domain === "automation") service = "trigger";
    else if (domain === "lock") service = intent === "unlock" || intent === "lock" ? intent : null;
    else if (domain === "cover") {
      service = intent === "close" || intent === "off" ? "close_cover" : intent === "toggle" ? "toggle" : "open_cover";
    } else if (ACTION_DOMAINS.includes(domain)) {
      service = intent === "off" ? "turn_off" : intent === "toggle" ? "toggle" : "turn_on";
    }
    if (!service) return false;
    this._hass.callService(domain, service, { entity_id: entityId });
    this._schedulePostActionRefresh();
    return true;
  }

  _canLock(unlock) {
    if (this._isRunnable(this._resolveEntity(unlock ? "unlock_action" : "lock_action"))) return true;
    return ["lock", "switch", "input_boolean"].includes(domainOf(this._resolveEntity("lock")));
  }

  _climateControlEntity() {
    return (
      [this._resolveEntity("climate"), this._resolveEntity("ac_switch")].find((id) =>
        ["climate", "switch", "input_boolean", "fan"].includes(domainOf(id))
      ) || null
    );
  }

  _canClimate(on) {
    return this._isRunnable(this._resolveEntity(on ? "climate_on" : "climate_off")) || Boolean(this._climateControlEntity());
  }

  _targetTemp() {
    const explicit = this._resolveEntity("target_temp");
    if (explicit) {
      const st = this._hass?.states?.[explicit];
      return {
        entityId: explicit,
        value: toNumber(st?.state),
        min: toNumber(st?.attributes?.min) ?? 15,
        max: toNumber(st?.attributes?.max) ?? 31,
      };
    }
    const climate = this._resolveEntity("climate");
    const attrs = domainOf(climate) === "climate" ? this._hass?.states?.[climate]?.attributes || {} : null;
    return {
      entityId: attrs ? climate : null,
      value: attrs ? toNumber(attrs.temperature) : null,
      min: toNumber(attrs?.min_temp) ?? 15,
      max: toNumber(attrs?.max_temp) ?? 31,
    };
  }

  _presetName(kind) {
    return String((kind === "cool" ? this._config.climate_preset_cool : this._config.climate_preset_heat) || `max_${kind}`);
  }

  _canPreset(kind) {
    if (this._isRunnable(this._resolveEntity(`max_${kind}`))) return true;
    const climate = this._resolveEntity("climate");
    if (domainOf(climate) !== "climate") return false;
    return (this._hass?.states?.[climate]?.attributes?.preset_modes || []).includes(this._presetName(kind));
  }

  _trunkAction(close) {
    const own = this._resolveEntity(close ? "close_trunk" : "open_trunk");
    if (this._isRunnable(own)) return own;
    // Una sola entidad "cover" sirve para abrir y cerrar.
    const other = this._resolveEntity(close ? "open_trunk" : "close_trunk");
    return domainOf(other) === "cover" ? other : null;
  }

  _trunkState() {
    const st = this._state("trunk_lid");
    if (st) return st.state;
    const id = this._resolveEntity("open_trunk");
    const obj = this._hass?.states?.[id];
    return domainOf(id) === "cover" && obj ? canonicalState("open", id, obj) : null;
  }

  /* null = no hay nada que ejecutar para el estado actual. */
  _trunkIntent() {
    const state = this._trunkState();
    const canOpen = Boolean(this._trunkAction(false));
    const canClose = Boolean(this._trunkAction(true));
    if (state === "on") return canClose ? "trunk_close" : null;
    if (state === "off") return canOpen ? "trunk_open" : null;
    if (canOpen && !canClose) return "trunk_open";
    if (canClose && !canOpen) return "trunk_close";
    return null;
  }

  _seatOffOption(logicalKey) {
    const st = this._state(logicalKey);
    if (!st) return null;
    const entityId = this._resolveEntity(logicalKey);
    const options = this._seatControlOptions(st, entityId);
    const off = options.find((o) => this._seatOptionTone(o) === "off");
    if (off !== undefined) return off;
    return ["number", "input_number"].includes(domainOf(entityId)) ? options[0] : null;
  }

  _showVentRow(logicalKey) {
    return this._seatPassengerMode() === "both" || Object.prototype.hasOwnProperty.call(this._config.entities || {}, logicalKey);
  }

  _value(logicalKey, fallbackUnit = "", decimals = 1) {
    return this._formatState(this._state(logicalKey), fallbackUnit, decimals);
  }

  _formatState(stateObj, fallbackUnit = "", decimals = 1) {
    const raw = stateObj?.state;
    if (raw === undefined || raw === null || raw === "" || raw === "unknown" || raw === "unavailable") return "-";
    const unit = stateObj.attributes?.unit_of_measurement || fallbackUnit;
    const n = Number(raw);
    const text = Number.isFinite(n) ? String(Number(n.toFixed(decimals))) : String(raw);
    return unit ? `${text} ${unit}` : text;
  }

  _extraValue(stateObj) {
    const raw = stateObj?.state;
    if (raw === undefined || raw === null || ["", "unknown", "unavailable"].includes(raw)) return "-";
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(raw)) {
      // Fecha corta (04/12 08:14) para que entre en la caja.
      const date = new Date(raw);
      if (!Number.isNaN(date.getTime())) {
        const year = date.getFullYear() === new Date().getFullYear() ? {} : { year: "2-digit" };
        const day = date.toLocaleDateString(this._language(), { day: "2-digit", month: "2-digit", ...year });
        const time = date.toLocaleTimeString(this._language(), { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
        return `${day} ${time}`;
      }
    }
    // Home Assistant ya formatea los sensores binarios en el idioma del usuario.
    if (typeof this._hass?.formatEntityState === "function") {
      const text = this._hass.formatEntityState(stateObj);
      if (text && text !== raw) return text;
    }
    if (raw === "on") return this._t("state_on");
    if (raw === "off") return this._t("state_off");
    return this._formatState(stateObj, "", 2);
  }

  /* "vent": solo ventilación; "mixed": calefacción y ventilación; "heat": el resto. */
  _seatSectionKind() {
    const shown = [...SEAT_KEYS].filter(
      (key) => this._state(key) && (!key.endsWith("_ventilation") || this._showVentRow(key))
    );
    const vent = shown.filter((key) => key.endsWith("_ventilation")).length;
    if (!vent) return "heat";
    return vent === shown.length ? "vent" : "mixed";
  }

  _seatSectionTitle() {
    const kind = this._seatSectionKind();
    if (kind === "vent") return this._t("seat_vent_title");
    if (kind === "mixed" || this._isSeatCoolingEnabled()) return this._t("seat_climate");
    return this._t("seat_heating");
  }

  _trunkLabel(state) {
    if (state !== "on" && state !== "off") return this._t("not_available");
    if (this._language() === "es") return state === "on" ? "Abierta" : "Cerrada";
    return this._t(state === "on" ? "state_open" : "state_closed");
  }

  _extraMetricsMarkup() {
    return normalizeExtraEntities(this._config.extra_entities)
      .map(({ entity, name }) => {
        const st = this._hass?.states?.[entity];
        const label = name || st?.attributes?.friendly_name || entity;
        const value = this._extraValue(st);
        return `<div class="metric extra-metric" data-more-info="${escapeHtml(entity)}"><label>${escapeHtml(label)}</label><strong>${escapeHtml(value)}</strong></div>`;
      })
      .join("");
  }

  _allConfiguredIds() {
    const ids = new Set();
    for (const key of ALL_SLOT_KEYS) this._mapped(key).forEach((id) => ids.add(id));
    normalizeExtraEntities(this._config.extra_entities).forEach((item) => ids.add(item.entity));
    this._customEntities().forEach((id) => ids.add(id));
    return [...ids];
  }


  _showMoreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }


  /* Tiempo que falta de carga. Acepta minutos (u horas/segundos según la unidad),
     "02:35", "2 h 35 min" o la fecha y hora de fin. */
  _chargeRemaining(stateObj) {
    const raw = String(stateObj?.state ?? "").trim();
    const value = raw.toLowerCase();
    if (!value || ["unknown", "unavailable", "none", "-", "--", "n/a"].includes(value)) return null;
    const updated = Date.parse(stateObj.last_updated || stateObj.last_changed || "");
    const base = Number.isNaN(updated) ? Date.now() : updated;
    const fromMinutes = (total) => {
      const minutes = Math.round(total);
      // 0, negativos o más de una semana son valores de "sin dato".
      return minutes > 0 && minutes <= 10080 ? { minutes, end: base + minutes * 60000 } : null;
    };

    if (/^\d{4}-\d{2}-\d{2}[t ]\d{2}:\d{2}/.test(value)) {
      const end = Date.parse(raw);
      if (Number.isNaN(end) || end <= Date.now()) return null;
      return { minutes: Math.ceil((end - Date.now()) / 60000), end };
    }

    const number = Number(value.replace(",", "."));
    if (Number.isFinite(number)) {
      const unit = String(stateObj.attributes?.unit_of_measurement || "").trim().toLowerCase();
      if (/^(s|sec|secs|seg|segundos|seconds)$/.test(unit)) return fromMinutes(number / 60);
      if (/^(h|hr|hrs|hora|horas|hour|hours)$/.test(unit)) return fromMinutes(number * 60);
      if (/^(d|día|días|dia|dias|day|days)$/.test(unit)) return fromMinutes(number * 1440);
      return fromMinutes(number);
    }

    const clock = value.match(/^(\d{1,3}):([0-5]\d)(?::[0-5]\d(?:\.\d+)?)?$/) || value.match(/^(\d{1,3})\s*h\s*([0-5]?\d)$/);
    if (clock) return fromMinutes(Number(clock[1]) * 60 + Number(clock[2]));

    const part = (units) => {
      const found = value.match(new RegExp(`(\\d+(?:[.,]\\d+)?)\\s*(?:${units})(?![a-zñ])`));
      return found ? Number(found[1].replace(",", ".")) : null;
    };
    const days = part("d|días?|dias?|days?");
    const hours = part("h|hrs?|horas?|hours?");
    const mins = part("m|mins?|minutos?|minutes?");
    if (days !== null || hours !== null || mins !== null) {
      return fromMinutes((days || 0) * 1440 + (hours || 0) * 60 + (mins || 0));
    }
    // Formato desconocido: se muestra tal cual, sin calcular la hora de fin.
    return { minutes: null, end: null, text: raw };
  }


  _chargeDurationText(minutes) {
    const days = Math.floor(minutes / 1440);
    const hours = Math.floor((minutes % 1440) / 60);
    const mins = minutes % 60;
    const parts = [];
    if (days) parts.push(`${days} d`);
    if (hours) parts.push(`${hours} h`);
    if (mins || !parts.length) parts.push(`${mins} min`);
    return parts.join(" ");
  }


  _chargeEndText(end) {
    const date = new Date(end);
    const time = date.toLocaleTimeString(this._language(), { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const today = new Date();
    if (date.toDateString() === today.toDateString()) return time;
    const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    if (date.toDateString() === tomorrow.toDateString()) return `${this._t("charge_tomorrow")} ${time}`;
    return `${date.toLocaleDateString(this._language(), { day: "2-digit", month: "2-digit" })} ${time}`;
  }


  /* Franja bajo el título: solo mientras carga. */
  _chargeEtaMarkup() {
    if (!this._isChargingStateActive(this._state("charging")?.state)) return "";
    const info = this._chargeRemaining(this._state("charge_remaining"));
    if (!info) return "";
    const duration = info.minutes === null ? info.text : this._chargeDurationText(info.minutes);
    // Si el dato quedó viejo y la hora ya pasó, no se muestra una hora de fin falsa.
    const end = info.end && info.end > Date.now() ? this._chargeEndText(info.end) : "";
    return `
      <div class="charge-eta" data-key="charge_remaining">
        <ha-icon icon="mdi:ev-station"></ha-icon>
        <span class="charge-eta-item">${this._t("charge_remaining_label")} <strong data-charge-remaining>${escapeHtml(duration)}</strong></span>
        ${end ? `<span class="charge-eta-item">${this._t("charge_end_label")} <strong data-charge-end>${escapeHtml(end)}</strong></span>` : ""}
      </div>
    `;
  }


  /* ------------------------------------------------------------------
     Costo por franja horaria: UTE, Tarifa Residencial Triple Horario.
     Valle 00-07 todos los dias. Punta: 4 horas a elegir entre 17 y 23, solo
     lunes a viernes que no sean feriado. Llano: el resto. Los fines de semana
     y feriados la "punta" se cobra a precio llano. Precios sin IVA ($/kWh,
     pliego 2026): punta 12,034 / llano 5,172 / valle 2,443.
     ------------------------------------------------------------------ */
  _bandTariffEnabled() {
    const raw = String(this._config?.charging_tariff || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
    return ["ute_triple", "ute_triple_horario", "triple_horario", "ute"].includes(raw);
  }

  _bandRates() {
    const positive = (value, fallback) => {
      const n = Number(String(value ?? "").replace(",", "."));
      return Number.isFinite(n) && n > 0 ? n : fallback;
    };
    const rawVat = this._config?.charging_vat_percent;
    const parsedVat = rawVat === undefined || rawVat === null || rawVat === "" ? NaN : Number(String(rawVat).replace(",", "."));
    const vat = Number.isFinite(parsedVat) ? Math.min(100, Math.max(0, parsedVat)) : BAND_DEFAULT_VAT;
    const factor = 1 + vat / 100;
    return {
      vat,
      punta: positive(this._config?.charging_rate_punta, BAND_DEFAULT_RATES.punta) * factor,
      llano: positive(this._config?.charging_rate_llano, BAND_DEFAULT_RATES.llano) * factor,
      valle: positive(this._config?.charging_rate_valle, BAND_DEFAULT_RATES.valle) * factor,
    };
  }

  _bandWindows() {
    return {
      valle: parseBandWindow(this._config?.charging_valle_hours, BAND_DEFAULT_VALLE),
      punta: parseBandWindow(this._config?.charging_punta_hours, BAND_DEFAULT_PUNTA),
    };
  }

  _bandContext() {
    // Por defecto, los feriados fijos de Uruguay. Carnaval y Turismo cambian cada
    // anio: se agregan con la fecha completa ("2027-02-08" o "08/02/2027").
    const holidays = new Set(bandHolidayList(this._config?.charging_holidays));
    return { holidays, ...this._bandWindows() };
  }

  _bandZoneParts(ms) {
    const zone = this._hass?.config?.time_zone || "";
    this._bandFormatters = this._bandFormatters || {};
    let format = this._bandFormatters[zone];
    if (!format) {
      const make = (timeZone) =>
        new Intl.DateTimeFormat("en-US", {
          ...(timeZone ? { timeZone } : {}),
          hourCycle: "h23",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          weekday: "short",
        });
      try {
        format = make(zone);
      } catch (_err) {
        format = make("");
      }
      this._bandFormatters[zone] = format;
    }
    const out = {};
    for (const part of format.formatToParts(new Date(ms))) out[part.type] = part.value;
    return {
      year: out.year,
      month: out.month,
      day: out.day,
      hour: Number(out.hour) % 24,
      minute: Number(out.minute),
      second: Number(out.second),
      weekday: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(out.weekday) + 1,
    };
  }

  _bandFromParts(parts, ctx) {
    if (bandWindowHas(ctx.valle, parts.hour)) return "valle";
    if (parts.weekday >= 1 && parts.weekday <= 5) {
      const holiday =
        ctx.holidays.has(`${parts.year}-${parts.month}-${parts.day}`) || ctx.holidays.has(`${parts.month}-${parts.day}`);
      if (!holiday && bandWindowHas(ctx.punta, parts.hour)) return "punta";
    }
    return "llano";
  }

  _bandAt(ms) {
    return this._bandFromParts(this._bandZoneParts(ms), this._bandContext());
  }

  /* Reparte un intervalo en milisegundos por franja (las franjas son horas enteras). */
  _bandSplit(startMs, endMs, ctx) {
    const out = { punta: 0, llano: 0, valle: 0 };
    let t = startMs;
    let guard = 0;
    while (t < endMs && guard++ < 24 * 400) {
      const parts = this._bandZoneParts(t);
      const toNextHour = 3600000 - ((parts.minute * 60 + parts.second) * 1000 + (((t % 1000) + 1000) % 1000));
      const next = Math.min(endMs, t + toNextHour);
      out[this._bandFromParts(parts, ctx)] += next - t;
      t = next;
    }
    return out;
  }

  _bandMonthKey(ms) {
    const parts = this._bandZoneParts(ms);
    return `${parts.year}-${parts.month}`;
  }

  _bandMonthStart(ms) {
    const p = this._bandZoneParts(ms);
    const sinceStart = (Number(p.day) - 1) * 86400000 + p.hour * 3600000 + p.minute * 60000 + p.second * 1000 + (((ms % 1000) + 1000) % 1000);
    return ms - sinceStart;
  }

  /* De donde sale la energia: un sensor de kWh o, si no hay, la potencia de la bateria. */
  _bandSource() {
    const states = this._hass?.states || {};
    const energyId = this._resolveEntity("charging_energy");
    if (energyId && states[energyId]) {
      const unit = this._normalizeEnergySensorUnit(states[energyId].attributes?.unit_of_measurement) || "kwh";
      return { kind: "energy", entityId: energyId, factor: this._convertEnergyUnit(1, unit, "kwh") };
    }
    const powerId = this._resolveEntity("battery_power");
    const chargingId = this._resolveEntity("charging");
    if (powerId && chargingId && states[powerId] && states[chargingId]) {
      const unit = String(states[powerId].attributes?.unit_of_measurement || "W").trim().toLowerCase();
      const factor = unit === "kw" ? 1000 : unit === "mw" ? 1000000 : 1;
      return { kind: "power", entityId: powerId, chargingId, factor };
    }
    return null;
  }

  _bandEfficiency() {
    const raw = Number(String(this._config?.charging_efficiency_percent ?? "").replace(",", "."));
    return Number.isFinite(raw) && raw >= 50 && raw <= 100 ? raw / 100 : 1;
  }

  _bandSignature(source) {
    const ctx = this._bandContext();
    return JSON.stringify([
      source.kind,
      source.entityId,
      ctx.valle.from,
      ctx.valle.to,
      ctx.punta.from,
      ctx.punta.to,
      [...ctx.holidays].sort(),
      source.kind === "power" ? this._bandEfficiency() : 1,
    ]);
  }

  _bandStorageKey(kind = "") {
    const prefix = this._config?.entity_prefix || "auto";
    const profile = this._config?.vehicle_profile || "default";
    const path = window?.location?.pathname || "";
    return `mibyd:charging-bands:${path}:${profile}:${prefix}${kind ? `:${kind}` : ""}`;
  }

  _loadBandTracker(kind = "") {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(this._bandStorageKey(kind)) || "null");
      if (!parsed || typeof parsed !== "object" || !parsed.kwh) return null;
      return parsed;
    } catch (_err) {
      return null;
    }
  }

  _saveBandTracker(tracker, kind = "") {
    try {
      window.localStorage.setItem(this._bandStorageKey(kind), JSON.stringify(tracker));
    } catch (_err) {
      // el navegador puede bloquear el almacenamiento: el calculo sigue en memoria
    }
  }

  _bandRows(rows, fromMs) {
    const out = [];
    (Array.isArray(rows) ? rows : []).forEach((row, index) => {
      if (!row || typeof row !== "object") return;
      const state = row.s ?? row.state;
      if (state === undefined || state === null) return;
      let t = null;
      for (const key of ["lu", "lc"]) {
        if (t === null && typeof row[key] === "number") t = row[key] > 1e12 ? row[key] : row[key] * 1000;
      }
      for (const key of ["last_updated", "last_changed"]) {
        if (t === null && row[key] !== undefined) {
          const parsed = typeof row[key] === "number" ? row[key] * 1000 : Date.parse(row[key]);
          if (Number.isFinite(parsed)) t = parsed;
        }
      }
      if (t === null && index === 0) t = fromMs;
      if (t === null) return;
      out.push({ t: Math.max(t, fromMs), s: String(state) });
    });
    return out.sort((a, b) => a.t - b.t);
  }

  _bandOnIntervals(rows, toMs) {
    const out = [];
    let open = null;
    for (const row of rows) {
      const on = this._isChargingStateActive(row.s);
      const t = Math.min(row.t, toMs);
      if (on && open === null) open = t;
      else if (!on && open !== null) {
        if (t > open) out.push([open, t]);
        open = null;
      }
    }
    if (open !== null && toMs > open) out.push([open, toMs]);
    return out;
  }

  /* Potencia (W) x tiempo, solo mientras el auto esta cargando. Cada lectura vale hasta la siguiente. */
  _bandPowerEnergy(rows, onIntervals, toMs, factor, ctx) {
    const total = { punta: 0, llano: 0, valle: 0 };
    rows.forEach((row, index) => {
      const watts = Math.abs(Number(row.s)) * factor;
      if (!Number.isFinite(watts) || watts <= 0 || row.s.trim() === "") return;
      const a = row.t;
      const b = index + 1 < rows.length ? rows[index + 1].t : toMs;
      for (const [from, to] of onIntervals) {
        const x = Math.max(a, from);
        const y = Math.min(b, to);
        if (y <= x) continue;
        const split = this._bandSplit(x, y, ctx);
        for (const key of Object.keys(total)) total[key] += (watts / 1000) * (split[key] / 3600000);
      }
    });
    return total;
  }

  /* Sensor de kWh de la carga: cada aumento se reparte por franja segun el tiempo en que ocurrio. */
  _bandEnergyDeltas(rows, factor, ctx) {
    const total = { punta: 0, llano: 0, valle: 0 };
    let prev = null;
    for (const row of rows) {
      const value = row.s.trim() === "" ? NaN : Number(row.s) * factor;
      if (!Number.isFinite(value)) continue;
      if (prev && row.t > prev.t) {
        // Si el valor baja, empezo otra carga y el sensor volvio a cero.
        const delta = value >= prev.value ? value - prev.value : value;
        if (delta > 0 && delta < 200) {
          const split = this._bandSplit(prev.t, row.t, ctx);
          const span = row.t - prev.t;
          for (const key of Object.keys(total)) total[key] += (delta * split[key]) / span;
        }
      }
      prev = { t: row.t, value };
    }
    return total;
  }

  _refreshBandEnergy(range = null) {
    if (this._bandBusy || typeof this._hass?.callWS !== "function") return;
    const now = Date.now();
    if (this._bandFailedAt && now - this._bandFailedAt < 60000) return;
    const lastKey = range ? "_bandLastRunCustom" : "_bandLastRun";
    if (now - (this[lastKey] || 0) < (this._chargingCostDialogOpen ? 20000 : 600000)) return;
    const source = this._bandSource();
    if (!source) return;
    this._bandBusy = true;
    this[lastKey] = now;
    this._runBandRefresh(source, now, range)
      .then(() => {
        this._bandFailedAt = 0;
        this._bandError = false;
      })
      .catch((err) => {
        this._bandFailedAt = Date.now();
        this._bandError = true;
        console.warn("Mi BYD Card: no se pudo leer el historial", err);
      })
      .finally(() => {
        this._bandBusy = false;
        this._bandVersion = (this._bandVersion || 0) + 1;
        if (!this.isConnected || !this._config) return;
        // Si se esta escribiendo una fecha, se actualizan solo los numeros para no cortar la edicion.
        if (this._bandRangeEditing()) this._bandPatchResults();
        else this._render();
      });
  }

  async _runBandRefresh(source, now, range = null) {
    const signature = this._bandSignature(source);
    const kind = range ? "custom" : "";
    const monthKey = this._bandMonthKey(now);
    const startMs = range ? range.startMs : this._bandMonthStart(now);
    const endMs = range ? Math.min(range.endMs, now) : now;
    let tracker = (range ? this._bandCustomCache : this._bandCache) || this._loadBandTracker(kind);
    const same =
      tracker &&
      tracker.signature === signature &&
      Number.isFinite(tracker.computedUntil) &&
      (range ? tracker.rangeKey === range.key : tracker.monthKey === monthKey);
    if (!same) {
      tracker = {
        ...(range ? { rangeKey: range.key } : { monthKey }),
        signature,
        computedUntil: startMs,
        kwh: { punta: 0, llano: 0, valle: 0 },
      };
    }
    const from = Math.max(tracker.computedUntil, startMs);
    if (endMs - from > 1000) {
      const entityIds = source.kind === "power" ? [source.chargingId, source.entityId] : [source.entityId];
      const result = await this._hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(from).toISOString(),
        end_time: new Date(endMs).toISOString(),
        entity_ids: entityIds,
        include_start_time_state: true,
        significant_changes_only: false,
        minimal_response: true,
        no_attributes: true,
      });
      const ctx = this._bandContext();
      const valueRows = this._bandRows(result?.[source.entityId], from);
      let added;
      if (source.kind === "power") {
        const on = this._bandOnIntervals(this._bandRows(result?.[source.chargingId], from), endMs);
        added = this._bandPowerEnergy(valueRows, on, endMs, source.factor, ctx);
        const efficiency = this._bandEfficiency();
        for (const key of Object.keys(added)) added[key] /= efficiency;
      } else {
        added = this._bandEnergyDeltas(valueRows, source.factor, ctx);
      }
      for (const key of Object.keys(added)) tracker.kwh[key] = (tracker.kwh[key] || 0) + added[key];
      tracker.computedUntil = endMs;
      this._saveBandTracker(tracker, kind);
    }
    if (range) this._bandCustomCache = tracker;
    else this._bandCache = tracker;
  }

  _chargingBandCostData() {
    const now = Date.now();
    const range = this._bandCustomActive() ? this._bandRangeState(now) : null;
    const rates = this._bandRates();
    const source = this._bandSource();
    const tracker = range ? this._bandCustomCache || this._loadBandTracker("custom") : this._bandCache || this._loadBandTracker();
    const matches = Boolean(
      source &&
        tracker &&
        tracker.signature === this._bandSignature(source) &&
        (range ? tracker.rangeKey === range.key : tracker.monthKey === this._bandMonthKey(now))
    );
    const valid = matches && !(range && range.problem);
    if (source && this._isChargingCostVisible() && !(range && range.problem)) {
      // Cambio de mes, de rango o de configuracion: se recalcula enseguida, sin esperar la pausa normal.
      if (!matches) this[range ? "_bandLastRunCustom" : "_bandLastRun"] = 0;
      this._refreshBandEnergy(range);
    }
    const nowBand = this._bandAt(now);
    const bands = ["valle", "llano", "punta"].map((key) => {
      const kwh = valid ? Math.max(0, Number(tracker.kwh[key]) || 0) : 0;
      return { key, kwh, rate: rates[key], cost: kwh * rates[key] };
    });
    return {
      tariff: "bands",
      hasEnergy: valid,
      noSource: !source,
      error: Boolean(this._bandError),
      bands,
      nowBand,
      vat: rates.vat,
      range,
      energyKwh: valid ? bands.reduce((sum, b) => sum + b.kwh, 0) : null,
      totalCost: valid ? bands.reduce((sum, b) => sum + b.cost, 0) : null,
      ratePerKwh: rates[nowBand],
      chargingType: "ac",
      chargingTypeLabel: "AC",
      chargingTypeSource: "default",
      energySource: source ? `history_${source.kind}` : "none",
      mode: range ? "range" : "monthly",
      monthKey: range ? "" : valid ? tracker.monthKey : this._bandMonthKey(now),
    };
  }

  _chargingBandsMarkup(data) {
    if (data.range?.problem) return `<div class="charging-cost-empty">${this._t(`range_${data.range.problem}`)}</div>`;
    if (data.noSource) return `<div class="charging-cost-empty">${this._t("band_needs_source")}</div>`;
    if (!data.hasEnergy) return `<div class="charging-cost-empty">${this._t(data.error ? "band_error" : "band_loading")}</div>`;
    const money = this._moneyFormatter();
    const pad = (n) => String(n).padStart(2, "0");
    const win = this._bandWindows();
    const hours = {
      valle: `${pad(win.valle.from)}–${pad(win.valle.to)} h`,
      llano: this._t("band_rest"),
      punta: `${pad(win.punta.from)}–${pad(win.punta.to)} h · ${this._t("band_weekdays")}`,
    };
    const vatNote = data.vat > 0 ? `${this._t("band_with_vat")} ${data.vat}%` : this._t("band_without_vat");
    const period = data.range ? escapeHtml(data.range.label) : this._formatChargingPeriodLabel(data.monthKey);
    const rows = data.bands
      .map(
        (band) => `
          <div class="charging-cost-item band-row band-${band.key} ${band.key === data.nowBand ? "now" : ""}" data-band="${band.key}">
            <span class="band-name"><strong>${this._t(`band_${band.key}`)}</strong><small>${hours[band.key]}</small></span>
            <span class="band-kwh">${band.kwh.toFixed(2)} kWh</span>
            <span class="band-cost">${money(band.cost)}</span>
          </div>`
      )
      .join("");
    return `
      <div class="charging-cost-grid">
        <div class="charging-cost-item ${data.range ? "band-period-long" : ""}" data-band-period>
          <span class="charging-cost-item-label">${this._t("charging_period_value")}</span>
          <span class="charging-cost-item-value">${period}</span>
        </div>
        <div class="charging-cost-item" data-band-now>
          <span class="charging-cost-item-label">${this._t("band_now")}: ${this._t(`band_${data.nowBand}`)}</span>
          <span class="charging-cost-item-value">${money(data.ratePerKwh)} /kWh</span>
        </div>
        ${rows}
        <div class="charging-cost-item total band-row band-total" data-band-total>
          <span class="band-name"><strong>${this._t("charging_total_cost")}</strong></span>
          <span class="band-kwh">${data.energyKwh.toFixed(2)} kWh</span>
          <span class="band-cost">${money(data.totalCost)}</span>
        </div>
        <small class="band-note">${vatNote}. ${this._t("band_note")}</small>
        ${this._bandRangeNote(data.range)}
      </div>
    `;
  }



  /* ------------------------------------------------------------------
     Rango de fechas del dialogo de costo: por defecto el mes en curso; en
     "Personalizado" se elige desde/hasta con dia, hora y minuto (hora de HA).
     ------------------------------------------------------------------ */
  _bandZonedToMs(year, month, day, hour, minute) {
    const wall = Date.UTC(year, month - 1, day, hour, minute, 0, 0);
    let guess = wall;
    for (let i = 0; i < 3; i++) {
      const p = this._bandZoneParts(guess);
      const shown = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), p.hour, p.minute, p.second, 0);
      const next = wall - (shown - guess);
      if (next === guess) break;
      guess = next;
    }
    return guess;
  }

  _bandInputToMs(value) {
    const m = String(value || "").match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    if (!m) return null;
    const ms = this._bandZonedToMs(Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4]), Number(m[5]));
    return Number.isFinite(ms) ? ms : null;
  }

  _bandMsToInput(ms) {
    const p = this._bandZoneParts(ms);
    const pad = (n) => String(n).padStart(2, "0");
    return `${p.year}-${p.month}-${p.day}T${pad(p.hour)}:${pad(p.minute)}`;
  }

  _bandRangeLabel(ms) {
    const p = this._bandZoneParts(ms);
    const pad = (n) => String(n).padStart(2, "0");
    return `${p.day}/${p.month}/${p.year} ${pad(p.hour)}:${pad(p.minute)}`;
  }

  _bandCustomRange() {
    if (!this._bandCustom) {
      let stored = null;
      try {
        stored = JSON.parse(window.localStorage.getItem(this._bandStorageKey("range")) || "null");
      } catch (_err) {
        stored = null;
      }
      const now = Date.now();
      if (stored && Number.isFinite(stored.startMs) && Number.isFinite(stored.endMs)) {
        this._bandCustom = { startMs: stored.startMs, endMs: stored.endMs };
      } else {
        this._bandCustom = { startMs: this._bandMonthStart(now), endMs: Math.floor(now / 60000) * 60000 };
      }
    }
    return this._bandCustom;
  }

  _saveBandCustomRange(range) {
    this._bandCustom = { startMs: range.startMs, endMs: range.endMs };
    try {
      window.localStorage.setItem(this._bandStorageKey("range"), JSON.stringify(this._bandCustom));
    } catch (_err) {
      // sin almacenamiento: el rango vale solo mientras la tarjeta este abierta
    }
  }

  _bandRangeAvailable() {
    return Boolean(this._config?.show_charging_cost && (this._bandTariffEnabled() || this._bandSource()));
  }

  _bandCustomActive() {
    return Boolean(this._chargingCostDialogOpen && this._bandRangeMode === "custom" && this._bandRangeAvailable());
  }

  _bandRangeState(now) {
    const { startMs, endMs } = this._bandCustomRange();
    let problem = "";
    if (!(endMs > startMs)) problem = "invalid";
    else if (endMs - startMs > 100 * 86400000) problem = "too_long";
    return {
      startMs,
      endMs,
      problem,
      key: `${startMs}-${endMs}`,
      untilNow: endMs > now,
      old: startMs < now - 10 * 86400000,
      label: `${this._bandRangeLabel(startMs)} – ${this._bandRangeLabel(endMs)}`,
    };
  }

  _bandRangeEditing() {
    const active = this.shadowRoot?.activeElement;
    return Boolean(active && active.matches && active.matches("[data-range-input]"));
  }

  _bandRangeNote(range) {
    if (!range) return "";
    const notes = [];
    if (range.untilNow) notes.push(this._t("range_until_now"));
    if (range.old) notes.push(this._t("range_old_note"));
    return notes.map((text) => `<small class="band-note">${text}</small>`).join("");
  }

  /* Actualiza solo los resultados, sin redibujar la tarjeta (asi no se pierde el campo que se esta editando). */
  _bandPatchResults() {
    const host = this.shadowRoot?.querySelector("[data-cost-results]");
    if (!host) return false;
    const data = this._chargingCostData();
    if (data.tariff === "bands") host.innerHTML = this._chargingBandsMarkup(data);
    else if (data.tariff === "range") host.innerHTML = this._chargingRangeFlatMarkup(data);
    else return false;
    return true;
  }

  _setBandRangeMode(mode) {
    this._bandRangeMode = mode === "custom" ? "custom" : "month";
    this._bandRenderDeferred = false;
    this._render();
  }

  _onBandRangeInput() {
    const root = this.shadowRoot;
    const current = this._bandCustomRange();
    const start = this._bandInputToMs(root.querySelector('[data-range-input="start"]')?.value);
    const end = this._bandInputToMs(root.querySelector('[data-range-input="end"]')?.value);
    this._saveBandCustomRange({ startMs: start ?? current.startMs, endMs: end ?? current.endMs });
    this._bandLastRunCustom = 0;
    this._bandFailedAt = 0;
    if (!this._bandPatchResults()) this._render();
  }

  _bindBandRange() {
    const root = this.shadowRoot;
    root.querySelectorAll("[data-range-mode]").forEach((btn) => {
      btn.addEventListener("click", () => this._setBandRangeMode(btn.getAttribute("data-range-mode")));
    });
    root.querySelectorAll("[data-range-input]").forEach((input) => {
      input.addEventListener("change", () => this._onBandRangeInput());
      input.addEventListener("blur", () => {
        window.setTimeout(() => {
          if (this._bandRenderDeferred && !this._bandRangeEditing()) {
            this._bandRenderDeferred = false;
            this._render();
          }
        }, 0);
      });
    });
  }

  _chargingRangeControls() {
    if (!this._bandRangeAvailable()) return "";
    const custom = this._bandCustomActive();
    const range = this._bandCustomRange();
    const tab = (mode, label) => {
      const active = (mode === "custom") === custom;
      return `<button type="button" class="band-range-tab ${active ? "active" : ""}" data-range-mode="${mode}" aria-pressed="${active}">${label}</button>`;
    };
    const fields = custom
      ? `<div class="band-range-fields">
          <label><span>${this._t("range_from")}</span><input type="datetime-local" step="60" data-range-input="start" value="${this._bandMsToInput(range.startMs)}" /></label>
          <label><span>${this._t("range_to")}</span><input type="datetime-local" step="60" data-range-input="end" value="${this._bandMsToInput(range.endMs)}" /></label>
        </div>`
      : "";
    return `
      <div class="band-range" data-range-controls>
        <div class="band-range-tabs">${tab("month", this._t("range_month"))}${tab("custom", this._t("range_custom"))}</div>
        ${fields}
      </div>`;
  }

  /* Con precio fijo por kWh, el rango personalizado usa el mismo historial y el precio configurado. */
  _chargingRangeFlatData() {
    const base = this._chargingBandCostData();
    const type = this._chargingTypeData();
    const rate = this._chargingCostPerKwhByType(type.type);
    const energyKwh = base.hasEnergy ? base.energyKwh : null;
    return {
      ...base,
      tariff: "range",
      ratePerKwh: rate,
      chargingType: type.type,
      chargingTypeLabel: type.label,
      chargingTypeSource: type.source,
      totalCost: energyKwh === null ? null : energyKwh * rate,
      mode: "range",
    };
  }

  _chargingRangeFlatMarkup(data) {
    if (data.range?.problem) return `<div class="charging-cost-empty">${this._t(`range_${data.range.problem}`)}</div>`;
    if (data.noSource) return `<div class="charging-cost-empty">${this._t("band_needs_source")}</div>`;
    if (!data.hasEnergy) return `<div class="charging-cost-empty">${this._t(data.error ? "band_error" : "band_loading")}</div>`;
    const money = this._moneyFormatter();
    return `
      <div class="charging-cost-grid">
        <div class="charging-cost-item ${data.range ? "band-period-long" : ""}" data-band-period>
          <span class="charging-cost-item-label">${this._t("charging_period_value")}</span>
          <span class="charging-cost-item-value">${escapeHtml(data.range.label)}</span>
        </div>
        <div class="charging-cost-item" data-range-energy>
          <span class="charging-cost-item-label">${this._t("charging_consumption_value")}</span>
          <span class="charging-cost-item-value">${data.energyKwh.toFixed(2)} kWh</span>
        </div>
        <div class="charging-cost-item" data-range-rate>
          <span class="charging-cost-item-label">${this._t("charging_rate_value")}</span>
          <span class="charging-cost-item-value">${money(data.ratePerKwh)} /kWh</span>
        </div>
        <div class="charging-cost-item total" data-range-total>
          <span class="charging-cost-item-label">${this._t("charging_total_cost")}</span>
          <span class="charging-cost-item-value">${money(data.totalCost)}</span>
        </div>
        <small class="band-note">${this._t("range_flat_note")}</small>
        ${this._bandRangeNote(data.range)}
      </div>
    `;
  }



  /* Formato de los importes del costo de carga. Sin moneda configurada se usa "$". */
  _moneyFormatter() {
    const symbol = String(this._config?.currency ?? "").trim() || "$";
    // Un simbolo solo ("$", "€") va pegado al numero; un codigo ("$U", "UYU") va con espacio.
    const glue = /[\p{L}\p{N}]/u.test(symbol) ? " " : "";
    const prefix = `${escapeHtml(symbol)}${glue}`;
    return (value) => `${prefix}${Number(value).toFixed(2)}`;
  }

}

class Byd3DCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...DEFAULT_CONFIG, ...config, entities: { ...(config.entities || {}) } };
    this._config.vehicle_profile = normalizeVehicleProfile(this._config.vehicle_profile);
    this._config.seat_passenger_mode = normalizeSeatPassengerMode(
      config?.seat_passenger_mode,
      Boolean(config?.show_seat_cooling)
    );
    this._config.show_seat_cooling = this._config.seat_passenger_mode === "cool";
    this._config.show_external_entities = normalizeExternalEntitiesEnabled(this._config.show_external_entities);
    this._config.show_charging_cost = normalizeChargingCostEnabled(this._config.show_charging_cost);
    this._config.show_trunk_button = normalizeTrunkButtonEnabled(this._config.show_trunk_button);
    this._config.show_shutdown_button = normalizeShutdownButtonEnabled(this._config.show_shutdown_button);
    this._config.charging_cost_per_kwh = normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh);
    this._config.charging_cost_per_kwh_ac = normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh_ac);
    this._config.charging_cost_per_kwh_dc = normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh_dc);
    this._config.charging_type_default = normalizeChargingTypeDefault(this._config.charging_type_default);
    this._config.charging_type_infer_from_power = normalizeChargingTypeInferFromPower(
      this._config.charging_type_infer_from_power
    );
    this._config.charging_type_power_ac_min_w = normalizeChargingTypePowerThreshold(
      this._config.charging_type_power_ac_min_w,
      DEFAULT_CONFIG.charging_type_power_ac_min_w
    );
    this._config.charging_type_power_ac_max_w = normalizeChargingTypePowerThreshold(
      this._config.charging_type_power_ac_max_w,
      DEFAULT_CONFIG.charging_type_power_ac_max_w
    );
    this._config.charging_cost_mode = normalizeChargingCostMode(this._config.charging_cost_mode);
    this._config.require_unlock_pin = normalizeUnlockPinEnabled(this._config.require_unlock_pin);
    this._config.unlock_pin_code = normalizeUnlockPinCode(this._config.unlock_pin_code);
    this._config.category_order = this._normalizeCategoryOrder(this._config.category_order);
    this._config.tire_pressure_unit = normalizeTirePressureUnit(this._config.tire_pressure_unit);
    this._config.image_base_path = normalizeImageBasePath(this._config.image_base_path);
    this._config.custom_entities = normalizeCustomEntities(this._config.custom_entities);
    this._config.custom_entity_names = pruneCustomEntityNames(
      this._config.custom_entity_names,
      this._config.custom_entities
    );
    this._config.custom_entity_icons = pruneCustomEntityIcons(
      this._config.custom_entity_icons,
      this._config.custom_entities
    );
    this._config.refresh_interval_seconds = this._normalizeRefreshInterval(this._config.refresh_interval_seconds);
    this._config.title_font_size = this._normalizeTitleFontSize(this._config.title_font_size);
    this._loadTranslations();
    this._render();
  }

  set hass(hass) {
    const hadHass = Boolean(this._hass);
    this._hass = hass;
    this._ensureMdiIconCatalogLoaded();
    this.shadowRoot?.querySelectorAll("ha-selector").forEach((picker) => {
      picker.hass = hass;
    });
    if (this.isConnected) {
      this._populatePrefixCandidates();
      if (!hadHass) this._render();
    }
  }

  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._render();
    this._populatePrefixCandidates();
    this._ensureMdiIconCatalogLoaded();
    if (!customElements.get("ha-selector")) {
      ensureHaPickers().then((ready) => {
        if (ready) this._render();
      });
    }
  }

  _language() {
    return this._config?.language || DEFAULT_CONFIG.language || "es";
  }

  _loadTranslations() {}

  _t(key) {
    return buildTranslations(this._language())[key] || key;
  }

  _normalizeCategoryOrder(order) {
    const base = CATEGORY_DEFS.map((c) => c.key);
    if (!Array.isArray(order) || order.length === 0) return [...base];
    const cleaned = order.filter((k) => base.includes(k));
    for (const key of base) {
      if (!cleaned.includes(key)) cleaned.push(key);
    }
    return cleaned;
  }

  _normalizeRefreshInterval(value) {
    const n = Number(value);
    if (!Number.isFinite(n) || n <= 0) return 0;
    return clamp(Math.round(n), 8, 3600);
  }

  _normalizeTitleFontSize(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return 46;
    return clamp(Math.round(n), 24, 72);
  }

  _categoryLabel(key) {
    const def = CATEGORY_DEFS.find((item) => item.key === key);
    if (!def) return key;
    return this._t(def.labelKey);
  }

  _renderCategoryOrderOptions() {
    const order = this._normalizeCategoryOrder(this._config.category_order);
    return order
      .map((key) => {
        const def = CATEGORY_DEFS.find((item) => item.key === key);
        if (!def) return "";
        return `
          <div class="category-order-item" draggable="true" data-key="${key}">
            <div class="category-order-main">
              <ha-icon icon="${escapeHtml(def.icon)}"></ha-icon>
              <span>${this._categoryLabel(key)}</span>
            </div>
            <ha-icon class="drag-handle" icon="mdi:drag"></ha-icon>
          </div>
        `;
      })
      .join("");
  }

  _bindCategoryOrderDnD() {
    if (!this.shadowRoot) return;
    const items = [...this.shadowRoot.querySelectorAll(".category-order-item")];
    if (!items.length) return;

    let draggingKey = "";

    const clearDragStates = () => {
      items.forEach((item) => item.classList.remove("drag-over", "dragging"));
    };

    items.forEach((item) => {
      item.addEventListener("dragstart", (event) => {
        const key = item.getAttribute("data-key");
        if (!key) return;
        draggingKey = key;
        item.classList.add("dragging");
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData("text/plain", key);
        }
      });

      item.addEventListener("dragend", () => {
        draggingKey = "";
        clearDragStates();
      });

      item.addEventListener("dragover", (event) => {
        event.preventDefault();
        const targetKey = item.getAttribute("data-key");
        if (!targetKey || !draggingKey || targetKey === draggingKey) return;
        item.classList.add("drag-over");
        if (event.dataTransfer) {
          event.dataTransfer.dropEffect = "move";
        }
      });

      item.addEventListener("dragleave", () => {
        item.classList.remove("drag-over");
      });

      item.addEventListener("drop", (event) => {
        event.preventDefault();
        const targetKey = item.getAttribute("data-key");
        const sourceKey = draggingKey || event.dataTransfer?.getData("text/plain");
        if (!sourceKey || !targetKey || sourceKey === targetKey) {
          clearDragStates();
          return;
        }

        const nextOrder = this._normalizeCategoryOrder(this._config.category_order);
        const sourceIndex = nextOrder.indexOf(sourceKey);
        const targetIndex = nextOrder.indexOf(targetKey);
        if (sourceIndex < 0 || targetIndex < 0) {
          clearDragStates();
          return;
        }

        const targetRect = item.getBoundingClientRect();
        const beforeTarget = event.clientY < targetRect.top + targetRect.height / 2;

        nextOrder.splice(sourceIndex, 1);
        let insertAt = nextOrder.indexOf(targetKey);
        if (!beforeTarget) insertAt += 1;
        nextOrder.splice(insertAt, 0, sourceKey);

        clearDragStates();
        this._emitChange({ category_order: nextOrder });
        this._render();
      });
    });
  }

  _renderProfileOptions() {
    const activeKey = normalizeVehicleProfile(this._config.vehicle_profile);
    return Object.entries(VEHICLE_PROFILES)
      .map(([key, profile]) => {
        const active = activeKey === key ? "active" : "";
        const basePath = (this._config.image_base_path || DEFAULT_IMAGE_BASE_PATH).replace(/\/$/, "");
        const localImages = {
          atto3: `${basePath}/bydatoo3.png`,
          atto3Evo: `${basePath}/bydatto3evo.png`,
          seal: `${basePath}/seal.png`,
          dolphin: `${basePath}/byd_dolphin.png`,
          sealion7: `${basePath}/sealion.png`,
          atto2: `${basePath}/ATTO2.png`,
          seal5: `${basePath}/byd_seal.png`,
          dolphin_surf: `${basePath}/dolphin_surf.png`,
          tang: `${basePath}/TANG.png`,
        };
        const localImage = localImages[key] || profile.image;
        return `
          <button class="profile ${active}" data-profile="${key}" title="${profile.label}">
            <img src="${escapeHtml(localImage)}" data-fallback="${escapeHtml(profile.image)}" alt="${profile.label}" />
            <span>${profile.label}</span>
          </button>
        `;
      })
      .join("");
  }

  _renderLanguageOptions() {
    const langs = [
      { key: "he", label: "עברית", flag: "🇮🇱" },
      { key: "en", label: "English", flag: "🇺🇸" },
      { key: "ru", label: "Русский", flag: "🇷🇺" },
      { key: "fr", label: "Français", flag: "🇫🇷" },
      { key: "ca", label: "Català", flag: "🇦🇩" },
      { key: "it", label: "Italiano", flag: "🇮🇹" },
      { key: "es", label: "Español", flag: "🇪🇸" },
    ];
    return langs
      .map((lang) => {
        const active = this._config.language === lang.key ? "active" : "";
        return `
          <button class="lang-btn ${active}" data-lang="${lang.key}" title="${lang.label}">
            <span class="flag">${lang.flag}</span>
            <span class="lang-label">${lang.label}</span>
          </button>
        `;
      })
      .join("");
  }

  _renderSeatModeOptions() {
    const mode = normalizeSeatPassengerMode(this._config?.seat_passenger_mode, Boolean(this._config?.show_seat_cooling));
    const options = [
      { key: "heat", icon: "mdi:car-seat-heater", label: this._t("seat_mode_heat") },
      { key: "cool", icon: "mdi:snowflake", label: this._t("seat_mode_cool") },
      { key: "both", icon: "mdi:car-seat", label: this._t("seat_mode_both") },
    ];
    return options
      .map((opt) => {
        const active = mode === opt.key ? "active" : "";
        return `
          <button class="seat-mode-btn ${active}" data-seat-mode="${opt.key}" title="${opt.label}">
            <ha-icon icon="${escapeHtml(opt.icon)}"></ha-icon>
            <span>${opt.label}</span>
          </button>
        `;
      })
      .join("");
  }

  _allEntityIds() {
    if (!this._hass?.states) return [];
    return Object.keys(this._hass.states).sort((a, b) => {
      const aName = this._hass.states[a]?.attributes?.friendly_name || a;
      const bName = this._hass.states[b]?.attributes?.friendly_name || b;
      return String(aName).localeCompare(String(bName));
    });
  }

  _renderExternalEntitiesOptions() {
    const selected = new Set(normalizeCustomEntities(this._config?.custom_entities));
    return this._allEntityIds()
      .map((entityId) => {
        const st = this._hass.states[entityId];
        const name = st?.attributes?.friendly_name || entityId;
        const selectedAttr = selected.has(entityId) ? "selected" : "";
        return `<option value="${escapeHtml(entityId)}" ${selectedAttr}>${escapeHtml(name)} (${escapeHtml(entityId)})</option>`;
      })
      .join("");
  }

  _selectedExternalEntitiesFromEditor() {
    return normalizeCustomEntities(this._config?.custom_entities);
  }

  _customEntityIconsFromEditor() {
    const selected = new Set(this._selectedCustomEntities());
    const inputs = [...(this.shadowRoot?.querySelectorAll("[data-custom-icon-input]") || [])];
    if (!inputs.length) {
      return pruneCustomEntityIcons(this._config?.custom_entity_icons, this._config?.custom_entities);
    }
    const out = {};
    inputs.forEach((input) => {
      const entityId = String(input.getAttribute("data-custom-icon-input") || "").trim();
      if (!entityId || !selected.has(entityId)) return;
      const icon = this._normalizeIconInputValue(input.value);
      if (!icon) return;
      out[entityId] = icon;
    });
    return out;
  }

  _customEntityNamesFromEditor() {
    const selected = new Set(this._selectedCustomEntities());
    const inputs = [...(this.shadowRoot?.querySelectorAll("[data-custom-name-input]") || [])];
    if (!inputs.length) {
      return pruneCustomEntityNames(this._config?.custom_entity_names, this._config?.custom_entities);
    }
    const out = {};
    inputs.forEach((input) => {
      const entityId = String(input.getAttribute("data-custom-name-input") || "").trim();
      if (!entityId || !selected.has(entityId)) return;
      const name = String(input.value || "").trim();
      if (!name) return;
      out[entityId] = name;
    });
    return out;
  }

  _normalizeIconInputValue(value) {
    const raw = String(value || "").trim();
    if (!raw) return "";
    if (raw.startsWith("mdi:")) return raw;
    if (raw.startsWith("mdi-")) return `mdi:${raw.slice(4)}`;
    return `mdi:${raw}`;
  }

  async _ensureMdiIconCatalogLoaded() {
    if (Array.isArray(Byd3DCardEditor._mdiCatalog) && Byd3DCardEditor._mdiCatalog.length) {
      return Byd3DCardEditor._mdiCatalog;
    }
    if (Byd3DCardEditor._mdiCatalogPromise) {
      return Byd3DCardEditor._mdiCatalogPromise;
    }

    Byd3DCardEditor._mdiCatalogPromise = (async () => {
      for (const url of MDI_ICON_META_URLS) {
        try {
          const response = await fetch(url, { cache: "force-cache" });
          if (!response.ok) continue;
          const payload = await response.json();
          if (!Array.isArray(payload)) continue;
          const icons = payload
            .map((item) => String(item?.name || "").trim())
            .filter(Boolean)
            .map((name) => `mdi:${name}`);
          if (!icons.length) continue;
          Byd3DCardEditor._mdiCatalog = icons;
          return icons;
        } catch (_err) {
          continue;
        }
      }
      Byd3DCardEditor._mdiCatalog = [];
      return [];
    })();

    const icons = await Byd3DCardEditor._mdiCatalogPromise;
    Byd3DCardEditor._mdiCatalogPromise = null;
    if (icons.length && this.isConnected) this._render();
    return icons;
  }

  _iconSuggestionValues() {
    const dynamic = this._allEntityIds()
      .map((entityId) => String(this._hass?.states?.[entityId]?.attributes?.icon || "").trim())
      .filter((icon) => icon.startsWith("mdi:"));
    const custom = Object.values(normalizeCustomEntityIcons(this._config?.custom_entity_icons));
    const fullCatalog = Array.isArray(Byd3DCardEditor._mdiCatalog) ? Byd3DCardEditor._mdiCatalog : [];
    return [...new Set([...fullCatalog, ...MDI_ICON_SUGGESTIONS, ...dynamic, ...custom])];
  }

  _renderIconSuggestions() {
    return this._iconSuggestionValues().map((icon) => `<option value="${escapeHtml(icon)}"></option>`).join("");
  }

  _renderIconDropdownOptions(entityId, query) {
    const term = String(query || "")
      .trim()
      .toLowerCase()
      .replace(/^mdi:/, "")
      .replace(/^mdi-/, "");
    const options = this._iconSuggestionValues()
      .filter((icon) => {
        const lower = icon.toLowerCase();
        const bare = lower.replace(/^mdi:/, "");
        return !term || bare.startsWith(term) || lower.includes(term) || bare.includes(term);
      })
      .slice(0, 140);
    if (!options.length) {
      return `<div class="icon-dropdown-empty">${this._t("external_actions_empty")}</div>`;
    }
    return options
      .map(
        (icon) => `
          <button
            type="button"
            class="icon-dropdown-option"
            data-icon-select="${escapeHtml(entityId)}"
            data-icon-value="${escapeHtml(icon)}"
          >
            <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
            <span>${escapeHtml(icon)}</span>
          </button>
        `
      )
      .join("");
  }

  _selectedCustomEntities() {
    return normalizeCustomEntities(this._config?.custom_entities);
  }

  _editorEntityIcon(entityId) {
    const customIcon = String(this._config?.custom_entity_icons?.[entityId] || "").trim();
    if (customIcon) return this._normalizeIconInputValue(customIcon);
    const stateObj = this._hass?.states?.[entityId];
    const icon = String(stateObj?.attributes?.icon || "").trim();
    if (icon) return icon;
    const domain = String(entityId || "").split(".")[0] || "";
    const map = {
      script: "mdi:script-text-outline",
      scene: "mdi:palette-outline",
      light: "mdi:lightbulb",
      switch: "mdi:toggle-switch-outline",
      button: "mdi:gesture-tap-button",
      cover: "mdi:garage-variant",
      lock: "mdi:lock",
      fan: "mdi:fan",
      climate: "mdi:air-conditioner",
      media_player: "mdi:cast",
      input_boolean: "mdi:toggle-switch",
      automation: "mdi:robot",
    };
    return map[domain] || "mdi:flash";
  }

  _renderExternalEntitiesSearchResults() {
    const selected = new Set(this._selectedCustomEntities());
    const search = String(this._customEntitiesSearch || "").trim().toLowerCase();

    const results = this._allEntityIds().filter((entityId) => {
      if (selected.has(entityId)) return false;
      const name = String(this._hass?.states?.[entityId]?.attributes?.friendly_name || entityId);
      return (
        !search ||
        name.toLowerCase().includes(search) ||
        entityId.toLowerCase().includes(search)
      );
    });

    if (!results.length) {
      return `<li class="entity-empty">${this._t("external_actions_empty")}</li>`;
    }

    return results.slice(0, 40).map((entityId) => {
      const st = this._hass?.states?.[entityId];
      const name = st?.attributes?.friendly_name || entityId;
      const icon = this._editorEntityIcon(entityId);
      return `
        <li class="entity-item compact" data-entity-id="${escapeHtml(entityId)}">
          <div class="entity-left">
            <ha-icon class="entity-item-icon" icon="${escapeHtml(icon)}"></ha-icon>
            <div class="entity-details">
              <span class="entity-name">${escapeHtml(name)}</span>
              <span class="entity-id">${escapeHtml(entityId)}</span>
            </div>
          </div>
          <button type="button" class="entity-add-btn compact" data-add-custom-entity="${escapeHtml(entityId)}">+</button>
        </li>
      `;
    }).join("");
  }

  _renderExternalEntitiesSelected() {
    const selected = this._selectedCustomEntities();
    if (!selected.length) {
      return `<li class="entity-empty">${this._t("external_actions_empty")}</li>`;
    }

    return selected.map((entityId) => {
      const st = this._hass?.states?.[entityId];
      const name = st?.attributes?.friendly_name || entityId;
      const customName = String(this._config?.custom_entity_names?.[entityId] || "").trim();
      const icon = this._editorEntityIcon(entityId);
      const label = customName || name;
      return `
        <li class="entity-item selected compact" data-selected-entity="${escapeHtml(entityId)}">
          <div class="entity-left">
            <ha-icon class="entity-item-icon" icon="${escapeHtml(icon)}"></ha-icon>
            <div class="entity-details">
              <span class="entity-name">${escapeHtml(label)}</span>
              <span class="entity-id">${escapeHtml(entityId)}</span>
            </div>
          </div>
          <button type="button" class="entity-remove-btn compact" data-remove-custom-entity="${escapeHtml(entityId)}">&times;</button>
        </li>
      `;
    }).join("");
  }

  _setCustomEntities(entities) {
    this._config.custom_entities = normalizeCustomEntities(entities);
    this._config.custom_entity_names = pruneCustomEntityNames(
      this._config.custom_entity_names,
      this._config.custom_entities
    );
    this._config.custom_entity_icons = pruneCustomEntityIcons(
      this._config.custom_entity_icons,
      this._config.custom_entities
    );
    this._emitChange({
      custom_entities: this._config.custom_entities,
      custom_entity_names: this._config.custom_entity_names,
      custom_entity_icons: this._config.custom_entity_icons,
    });
  }

  _addCustomEntity(entityId) {
    const entities = this._selectedCustomEntities();
    if (!entityId || entities.includes(entityId)) return;
    entities.push(entityId);
    this._setCustomEntities(entities);
    this._render();
  }

  _removeCustomEntity(entityId) {
    const entities = this._selectedCustomEntities().filter((id) => id !== entityId);
    this._setCustomEntities(entities);
    this._render();
  }

  _refreshExternalEntitiesResultsInPlace() {
    if (!this.shadowRoot) return;
    const list = this.shadowRoot.querySelector(".entity-results");
    if (!list) return;
    const prevScroll = list.scrollTop;
    list.innerHTML = this._renderExternalEntitiesSearchResults();
    list.scrollTop = prevScroll;
    this.shadowRoot.querySelectorAll("[data-add-custom-entity]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const entityId = btn.getAttribute("data-add-custom-entity");
        if (!entityId) return;
        this._addCustomEntity(entityId);
      });
    });
  }

  _setCustomEntityIcon(entityId, iconValue) {
    const entity = String(entityId || "").trim();
    if (!entity) return;
    const current = normalizeCustomEntityIcons(this._config.custom_entity_icons);
    const icon = this._normalizeIconInputValue(iconValue);
    if (icon) current[entity] = icon;
    else delete current[entity];
    const next = pruneCustomEntityIcons(current, this._config.custom_entities);
    this._config.custom_entity_icons = next;
    this._emitChange({ custom_entity_icons: next });
  }

  _setCustomEntityName(entityId, nameValue) {
    const entity = String(entityId || "").trim();
    if (!entity) return;
    const current = normalizeCustomEntityNames(this._config.custom_entity_names);
    const name = String(nameValue || "").trim();
    if (name) current[entity] = name;
    else delete current[entity];
    const next = pruneCustomEntityNames(current, this._config.custom_entities);
    this._config.custom_entity_names = next;
    this._emitChange({ custom_entity_names: next });
  }

  _renderExternalEntityIconRows() {
    const selected = this._selectedCustomEntities();
    if (!selected.length) return "";
    return selected
      .map((entityId) => {
        const stateObj = this._hass?.states?.[entityId];
        const defaultLabel = stateObj?.attributes?.friendly_name || entityId;
        const customName = String(this._config?.custom_entity_names?.[entityId] || "").trim();
        const customIcon = String(this._config?.custom_entity_icons?.[entityId] || "").trim();
        const previewIcon = this._normalizeIconInputValue(customIcon) || this._editorEntityIcon(entityId);
        return `
          <div class="entity-icon-row">
            <span class="entity-icon-label">${escapeHtml(defaultLabel)}</span>
            <div class="entity-icon-inputs compact">
              <input
                type="text"
                class="entity-name-input-compact"
                data-custom-name-input="${escapeHtml(entityId)}"
                value="${escapeHtml(customName)}"
                placeholder="${this._t("settings_external_name_placeholder")}"
              />
              <div class="entity-icon-edit-row">
                <ha-icon icon="${escapeHtml(previewIcon)}" data-custom-icon-preview="${escapeHtml(entityId)}"></ha-icon>
                <div class="icon-combobox" data-icon-combobox="${escapeHtml(entityId)}">
                  <div class="icon-combobox-input">
                    <input
                      type="text"
                      data-custom-icon-input="${escapeHtml(entityId)}"
                      value="${escapeHtml(customIcon)}"
                      placeholder="${this._t("settings_external_icon_placeholder")}"
                      autocomplete="off"
                    />
                    <button type="button" class="icon-dropdown-toggle" data-icon-dropdown-toggle="${escapeHtml(entityId)}">
                      <ha-icon icon="mdi:chevron-down"></ha-icon>
                    </button>
                  </div>
                  <div class="icon-dropdown" data-icon-dropdown="${escapeHtml(entityId)}">
                    ${this._renderIconDropdownOptions(entityId, customIcon)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  _emitChange(partial) {
    this._config = { ...this._config, ...partial };
    this._config.show_charging_cost = normalizeChargingCostEnabled(this._config.show_charging_cost);
    this._config.show_trunk_button = normalizeTrunkButtonEnabled(this._config.show_trunk_button);
    this._config.show_shutdown_button = normalizeShutdownButtonEnabled(this._config.show_shutdown_button);
    this._config.charging_cost_per_kwh = normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh);
    this._config.charging_cost_per_kwh_ac = normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh_ac);
    this._config.charging_cost_per_kwh_dc = normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh_dc);
    this._config.charging_type_default = normalizeChargingTypeDefault(this._config.charging_type_default);
    this._config.charging_type_infer_from_power = normalizeChargingTypeInferFromPower(
      this._config.charging_type_infer_from_power
    );
    this._config.charging_type_power_ac_min_w = normalizeChargingTypePowerThreshold(
      this._config.charging_type_power_ac_min_w,
      DEFAULT_CONFIG.charging_type_power_ac_min_w
    );
    this._config.charging_type_power_ac_max_w = normalizeChargingTypePowerThreshold(
      this._config.charging_type_power_ac_max_w,
      DEFAULT_CONFIG.charging_type_power_ac_max_w
    );
    this._config.charging_cost_mode = normalizeChargingCostMode(this._config.charging_cost_mode);
    this._config.custom_entities = normalizeCustomEntities(this._config.custom_entities);
    this._config.custom_entity_names = pruneCustomEntityNames(
      this._config.custom_entity_names,
      this._config.custom_entities
    );
    this._config.custom_entity_icons = pruneCustomEntityIcons(
      this._config.custom_entity_icons,
      this._config.custom_entities
    );
    fireConfigChanged(this, this._config);
  }

  _populatePrefixCandidates() {
    if (!this._hass || !this.shadowRoot) return;
    if (!this._hass.states || typeof this._hass.states !== "object") return;
    const list = this.shadowRoot.getElementById("prefix_suggestions");
    if (!list) return;
    const prefixes = new Set();
    const batteryPattern = /^sensor\.([a-z0-9_]+)_(battery_level|elec_percent|livello_batteria|ladezustand|nivel_de_bateria|niveau_de_batterie)$/i;
    for (const eid of Object.keys(this._hass.states)) {
      const match = eid.match(batteryPattern);
      if (match) prefixes.add(match[1]);
    }
    list.innerHTML = "";
    [...prefixes].sort().forEach((prefix) => {
      const option = document.createElement("option");
      option.value = prefix;
      list.appendChild(option);
    });
  }

  _render() {
    if (!this.shadowRoot) return;
    if (!this._config) {
      this._config = { ...DEFAULT_CONFIG, entities: {} };
    }
    if (typeof this._externalSectionExpanded !== "boolean") this._externalSectionExpanded = false;
    const externalEnabled = normalizeExternalEntitiesEnabled(this._config.show_external_entities);
    this._openGroups = this._openGroups || new Set();
    const selectedExternalCount = this._selectedCustomEntities().length;

    this.shadowRoot.innerHTML = `
      <div class="editor-shell">
        <div class="editor-glow"></div>
        <div class="editor">
          <div class="head">
            <h3>${this._t("settings_title")}</h3>
            <p>${this._t("settings_hint")}</p>
          </div>

          <section class="group">
            <div class="group-title">${this._t("settings_vehicle_profile")}</div>
            <div class="profiles">${this._renderProfileOptions()}</div>
          </section>

          <section class="group">
            <div class="field">
              <label>${this._t("settings_card_title")}</label>
              <input id="title" type="text" value="${escapeHtml(this._config.title || "")}" placeholder="BYD e2" />
            </div>
            <div class="field">
              <label>${this._t("settings_title_font_size")}</label>
              <input
                id="title_font_size"
                type="number"
                min="24"
                max="72"
                step="1"
                value="${this._normalizeTitleFontSize(this._config.title_font_size)}"
              />
              <small>${this._t("settings_title_font_size_hint")}</small>
            </div>
            <div class="field">
              <label>${this._t("settings_prefix")}</label>
              <input id="prefix" type="text" list="prefix_suggestions" value="${escapeHtml(this._config.entity_prefix || "")}" placeholder="" />
              <datalist id="prefix_suggestions"></datalist>
              <small>${this._t("settings_prefix_help")}</small>
            </div>
          </section>

          ${this._renderEntitiesSection()}

          <section class="group">
            <div class="group-title">${this._t("settings_language")}</div>
            <div class="lang-grid">${this._renderLanguageOptions()}</div>
          </section>

          <section class="group">
            <div class="field">
              <label>${this._t("settings_image_url")}</label>
              <input id="image_url" type="text" value="${escapeHtml(this._config.image_url || "")}" placeholder="/local/mi-auto.png" />
            </div>
            <div class="field">
              <label>${this._t("settings_image_base_path")}</label>
              <input id="image_base_path" type="text" value="${escapeHtml(this._config.image_base_path || "")}" placeholder="${escapeHtml(DEFAULT_IMAGE_BASE_PATH)}" />
            </div>
            <div class="field">
              <label>${this._t("settings_refresh_interval")}</label>
              <input
                id="refresh_interval_seconds"
                type="number"
                min="0"
                max="3600"
                step="1"
                value="${this._normalizeRefreshInterval(this._config.refresh_interval_seconds)}"
              />
              <small>${this._t("settings_refresh_interval_hint")}</small>
            </div>
            <div class="field">
              <label>${this._t("settings_tire_pressure_unit")}</label>
              <select id="tire_pressure_unit">
                <option value="psi" ${normalizeTirePressureUnit(this._config.tire_pressure_unit) === "psi" ? "selected" : ""}>${this._t("tire_unit_psi")}</option>
                <option value="kpa" ${normalizeTirePressureUnit(this._config.tire_pressure_unit) === "kpa" ? "selected" : ""}>${this._t("tire_unit_kpa")}</option>
              </select>
            </div>
          </section>

          <section class="group">
            <div class="group-title">${this._t("settings_external_actions")}</div>
            <div class="external-top-row">
              <label class="toggle-chip compact"><input id="show_external_entities" type="checkbox" ${externalEnabled ? "checked" : ""}/> <span>${this._t("settings_show_external_entities")}</span></label>
              <details id="external_config_details" class="external-config-details" ${this._externalSectionExpanded ? "open" : ""}>
                <summary class="external-collapse-btn" data-external-summary>
                  <span data-external-toggle-label>${this._externalSectionExpanded ? this._t("settings_external_config_close") : this._t("settings_external_config_open")}</span>
                </summary>
              </details>
            </div>
            <div class="external-summary">${this._t("settings_external_selected_count")}: ${selectedExternalCount}</div>
            ${
              this._externalSectionExpanded
                ? `
              <div class="field">
                <label>${this._t("settings_external_entities")}</label>
                ${
                  externalEnabled
                    ? ""
                    : `<small>${this._t("settings_show_external_entities")} (${this._t("state_off")})</small>`
                }
                <input
                  id="custom_entities_search"
                  type="search"
                  value="${escapeHtml(this._customEntitiesSearch || "")}" 
                  placeholder="${this._t("settings_external_entities_search_placeholder")}" 
                />
                <small>${this._t("settings_external_entities_hint")}</small>
                <div class="external-entities-body compact">
                  <div class="external-entities-pane">
                    <div class="external-entities-pane-title">${this._t("settings_external_entities_available")}</div>
                    <ul class="entity-results">
                      ${this._renderExternalEntitiesSearchResults()}
                    </ul>
                  </div>
                  <div class="external-entities-pane">
                    <div class="external-entities-pane-title">${this._t("settings_external_entities_selected")}</div>
                    <ul class="entity-selected">
                      ${this._renderExternalEntitiesSelected()}
                    </ul>
                  </div>
                </div>
                <div class="entity-icons-config compact">
                  <div class="entity-icons-title">${this._t("settings_external_icons")}</div>
                  <small>${this._t("settings_external_icons_hint")}</small>
                  <div class="entity-icons-grid">
                    ${this._renderExternalEntityIconRows()}
                  </div>
                </div>
              </div>
            `
                : ""
            }
          </section>

          <section class="group">
            <div class="group-title">${this._t("settings_categories")}</div>
            <div class="toggles">
              <label class="toggle-chip"><input id="show_climate" type="checkbox" ${this._config.show_climate ? "checked" : ""}/> <span>${this._t("settings_show_climate")}</span></label>
              <div class="seat-mode-picker">
                <div class="seat-mode-label">${this._t("settings_seat_mode")}</div>
                <div class="seat-mode-grid">${this._renderSeatModeOptions()}</div>
              </div>
              <label class="toggle-chip"><input id="show_vehicle" type="checkbox" ${this._config.show_vehicle ? "checked" : ""}/> <span>${this._t("settings_show_vehicle")}</span></label>
              <label class="toggle-chip"><input id="show_tires" type="checkbox" ${this._config.show_tires ? "checked" : ""}/> <span>${this._t("settings_show_tires")}</span></label>
              <label class="toggle-chip"><input id="show_actions" type="checkbox" ${this._config.show_actions ? "checked" : ""}/> <span>${this._t("settings_show_actions")}</span></label>
              <label class="toggle-chip"><input id="show_location" type="checkbox" ${this._config.show_location ? "checked" : ""}/> <span>${this._t("settings_show_location")}</span></label>
              <label class="toggle-chip"><input id="show_charging_cost" type="checkbox" ${normalizeChargingCostEnabled(this._config.show_charging_cost) ? "checked" : ""}/> <span>${this._t("settings_show_charging_cost")}</span></label>
              <label class="toggle-chip"><input id="show_trunk_button" type="checkbox" ${normalizeTrunkButtonEnabled(this._config.show_trunk_button) ? "checked" : ""}/> <span>${this._t("settings_show_trunk_button")}</span></label>
              <label class="toggle-chip"><input id="show_shutdown_button" type="checkbox" ${normalizeShutdownButtonEnabled(this._config.show_shutdown_button) ? "checked" : ""}/> <span>${this._t("settings_show_shutdown_button")}</span></label>
              <div class="field">
                <label>${this._t("settings_currency")}</label>
                <input id="currency" type="text" value="${escapeHtml(this._config.currency || "")}" placeholder="$" />
              </div>
              ${this._renderBandSettings()}
              <div class="field">
                <label>${this._t("settings_charging_cost_per_kwh")}</label>
                <input
                  id="charging_cost_per_kwh"
                  type="number"
                  min="0"
                  max="1000"
                  step="0.01"
                  value="${normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh)}"
                />
                <small>${this._t("settings_charging_cost_per_kwh_hint")}</small>
              </div>
              <div class="field">
                <label>${this._t("settings_charging_cost_per_kwh_ac")}</label>
                <input
                  id="charging_cost_per_kwh_ac"
                  type="number"
                  min="0"
                  max="1000"
                  step="0.01"
                  value="${normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh_ac)}"
                />
              </div>
              <div class="field">
                <label>${this._t("settings_charging_cost_per_kwh_dc")}</label>
                <input
                  id="charging_cost_per_kwh_dc"
                  type="number"
                  min="0"
                  max="1000"
                  step="0.01"
                  value="${normalizeChargingCostPerKwh(this._config.charging_cost_per_kwh_dc)}"
                />
              </div>
              <div class="field">
                <label>${this._t("settings_charging_type_default")}</label>
                <select id="charging_type_default">
                  <option value="ac" ${normalizeChargingTypeDefault(this._config.charging_type_default) === "ac" ? "selected" : ""}>${this._t("charging_type_default_ac")}</option>
                  <option value="dc" ${normalizeChargingTypeDefault(this._config.charging_type_default) === "dc" ? "selected" : ""}>${this._t("charging_type_default_dc")}</option>
                </select>
              </div>
              <label class="toggle-chip"><input id="charging_type_infer_from_power" type="checkbox" ${normalizeChargingTypeInferFromPower(this._config.charging_type_infer_from_power) ? "checked" : ""}/> <span>${this._t("settings_charging_type_infer_from_power")}</span></label>
              <div class="field">
                <label>${this._t("settings_charging_type_power_ac_min_w")}</label>
                <input
                  id="charging_type_power_ac_min_w"
                  type="number"
                  min="0"
                  max="500000"
                  step="100"
                  value="${normalizeChargingTypePowerThreshold(this._config.charging_type_power_ac_min_w, DEFAULT_CONFIG.charging_type_power_ac_min_w)}"
                />
              </div>
              <div class="field">
                <label>${this._t("settings_charging_type_power_ac_max_w")}</label>
                <input
                  id="charging_type_power_ac_max_w"
                  type="number"
                  min="0"
                  max="500000"
                  step="100"
                  value="${normalizeChargingTypePowerThreshold(this._config.charging_type_power_ac_max_w, DEFAULT_CONFIG.charging_type_power_ac_max_w)}"
                />
              </div>
              <div class="field">
                <label>${this._t("settings_charging_cost_mode")}</label>
                <select id="charging_cost_mode">
                  <option value="monthly" ${normalizeChargingCostMode(this._config.charging_cost_mode) === "monthly" ? "selected" : ""}>${this._t("charging_cost_mode_monthly")}</option>
                  <option value="sensor" ${normalizeChargingCostMode(this._config.charging_cost_mode) === "sensor" ? "selected" : ""}>${this._t("charging_cost_mode_sensor")}</option>
                </select>
              </div>
              <label class="toggle-chip"><input id="require_unlock_pin" type="checkbox" ${normalizeUnlockPinEnabled(this._config.require_unlock_pin) ? "checked" : ""}/> <span>${this._t("settings_require_unlock_pin")}</span></label>
              <div class="field">
                <label>${this._t("settings_unlock_pin_code")}</label>
                <input
                  id="unlock_pin_code"
                  type="password"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  maxlength="8"
                  value="${escapeHtml(normalizeUnlockPinCode(this._config.unlock_pin_code))}"
                  placeholder="1234"
                />
                <small>${this._t("settings_unlock_pin_hint")}</small>
              </div>
            </div>
          </section>

          <section class="group">
            <div class="group-title">${this._t("settings_category_order")}</div>
            <div class="order-hint">${this._t("settings_category_order_hint")}</div>
            <div class="category-order-list">
              ${this._renderCategoryOrderOptions()}
            </div>
          </section>
        </div>
      </div>
      <style>
        .editor-shell {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid rgba(130, 163, 196, .22);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.16), 0 16px 46px rgba(0,0,0,.35);
          background: radial-gradient(circle at 20% 0%, rgba(65,97,130,.35), rgba(13,18,25,.92) 62%, rgba(8,12,18,.96));
        }
        .editor-glow {
          position: absolute;
          inset: -20% -10% auto auto;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(0,188,255,.17), transparent 68%);
          pointer-events: none;
        }
        .editor {
          position: relative;
          z-index: 1;
          font-family: "Segoe UI", "Arial", sans-serif;
          display: grid;
          gap: 12px;
          padding: 14px;
          color: #eaf2fa;
        }
        .head {
          border-radius: 16px;
          padding: 12px 13px;
          background: linear-gradient(180deg, rgba(255,255,255,.10), rgba(255,255,255,.03));
          border: 1px solid rgba(255,255,255,.11);
        }
        h3 {
          margin: 0;
          font-size: 19px;
          font-weight: 800;
          letter-spacing: .2px;
        }
        p {
          margin: 6px 0 0;
          color: rgba(231,241,250,.73);
          font-size: 13px;
        }
        .group {
          border-radius: 16px;
          padding: 12px;
          background: linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.02));
          border: 1px solid rgba(255,255,255,.11);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.1);
          display: grid;
          gap: 10px;
        }
        .group-title {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: rgba(207,225,242,.74);
          font-weight: 800;
        }
        .field {
          display: grid;
          gap: 7px;
        }
        label {
          font-size: 13px;
          font-weight: 700;
          color: #f4f8fc;
        }
        input[type="text"],
        input[type="number"],
        input[type="search"],
        select {
          border: 1px solid rgba(157,190,220,.18);
          background: linear-gradient(180deg, rgba(17,23,33,.72), rgba(13,18,27,.82));
          border-radius: 14px;
          min-height: 46px;
          padding: 0 14px;
          color: #e8f2fb;
          font-size: 16px;
          transition: border-color .2s ease, box-shadow .2s ease, transform .1s ease;
        }
        input[type="text"]:focus,
        input[type="number"]:focus,
        input[type="search"]:focus,
        select:focus {
          outline: none;
          border-color: rgba(0,184,255,.75);
          box-shadow: 0 0 0 2px rgba(0,184,255,.22), 0 10px 24px rgba(0,184,255,.12);
        }
        .external-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }
        .external-summary {
          font-size: 12px;
          color: rgba(207,225,242,.8);
          font-weight: 700;
        }
        .external-config-details {
          margin: 0;
        }
        .external-config-details summary {
          list-style: none;
        }
        .external-config-details summary::-webkit-details-marker {
          display: none;
        }
        .external-collapse-btn {
          border: 1px solid rgba(120, 196, 255, .35);
          background: linear-gradient(180deg, rgba(0,184,255,.2), rgba(0,184,255,.07));
          color: #dff2ff;
          border-radius: 11px;
          padding: 8px 10px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          user-select: none;
          display: inline-flex;
          align-items: center;
          transition: transform .15s ease, filter .15s ease, box-shadow .2s ease;
        }
        .external-collapse-btn:hover {
          transform: translateY(-1px);
          filter: brightness(1.05);
          box-shadow: 0 8px 16px rgba(0, 184, 255, .18);
        }
        .toggle-chip.compact {
          padding: 8px 10px;
          min-height: 38px;
        }
        .toggle-chip.compact span {
          font-size: 12px;
        }
        .external-entities-body {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 10px;
        }
        .external-entities-body.compact {
          gap: 8px;
        }
        .external-entities-pane {
          display: grid;
          gap: 8px;
          min-height: 100px;
        }
        .external-entities-pane-title {
          font-size: 12px;
          font-weight: 700;
          color: rgba(207,225,242,.8);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .entity-results,
        .entity-selected {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 8px;
          max-height: 210px;
          overflow: auto;
        }
        .entity-item {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 10px;
          align-items: center;
          padding: 10px 12px;
          border-radius: 12px;
          border: 1px solid rgba(157,190,220,.18);
          background: linear-gradient(180deg, rgba(20,29,40,.86), rgba(15,21,30,.9));
        }
        .entity-item.compact {
          padding: 8px 9px;
          gap: 8px;
        }
        .entity-item.selected {
          border-color: rgba(139,226,121,.35);
        }
        .entity-left {
          display: grid;
          grid-template-columns: 20px minmax(0, 1fr);
          gap: 8px;
          align-items: start;
          min-width: 0;
        }
        .entity-item-icon {
          width: 18px;
          height: 18px;
          --mdc-icon-size: 18px;
          color: #bde2ff;
          margin-top: 1px;
        }
        .entity-details {
          display: grid;
          gap: 3px;
          min-width: 0;
        }
        .entity-name {
          font-size: 12px;
          font-weight: 700;
          color: #f3fbff;
          line-height: 1.2;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .entity-id {
          font-size: 11px;
          color: rgba(207,225,242,.68);
          word-break: break-all;
          line-height: 1.15;
        }
        .entity-add-btn,
        .entity-remove-btn {
          min-width: 80px;
          border: none;
          border-radius: 10px;
          background: rgba(0,184,255,.16);
          color: #d7f1ff;
          padding: 8px 10px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
          transition: transform .15s ease, box-shadow .2s ease, background .2s ease;
        }
        .entity-add-btn.compact,
        .entity-remove-btn.compact {
          min-width: 30px;
          width: 30px;
          height: 30px;
          padding: 0;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 17px;
          line-height: 1;
        }
        .entity-remove-btn {
          background: rgba(255,90,90,.18);
        }
        .entity-add-btn:hover,
        .entity-remove-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 3px 12px rgba(0,0,0,.2);
        }
        .entity-empty {
          padding: 12px 14px;
          border-radius: 12px;
          background: rgba(255,255,255,.04);
          color: rgba(225,240,255,.82);
          font-size: 13px;
          text-align: center;
        }
        .entity-icons-config {
          margin-top: 10px;
          display: grid;
          gap: 8px;
        }
        .entity-icons-config.compact {
          margin-top: 6px;
          gap: 6px;
        }
        .entity-icons-title {
          font-size: 12px;
          font-weight: 700;
          color: rgba(207,225,242,.8);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .entity-icons-grid {
          display: grid;
          gap: 6px;
        }
        .entity-icon-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 340px);
          gap: 7px;
          align-items: center;
          padding: 7px 9px;
          border-radius: 10px;
          border: 1px solid rgba(157,190,220,.18);
          background: linear-gradient(180deg, rgba(20,29,40,.86), rgba(15,21,30,.9));
        }
        .entity-icon-label {
          font-size: 13px;
          font-weight: 700;
          color: #f3fbff;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .entity-icon-inputs {
          display: grid;
          gap: 5px;
        }
        .entity-icon-inputs.compact {
          grid-template-columns: minmax(0, 1fr);
          align-items: center;
        }
        .entity-name-input-compact,
        .icon-combobox-input input[type="text"] {
          min-height: 34px;
          font-size: 12px;
          padding: 0 9px;
        }
        .entity-inline-label {
          font-size: 11px;
          font-weight: 700;
          color: rgba(207,225,242,.8);
          margin: 0;
        }
        .entity-icon-edit-row {
          display: grid;
          grid-template-columns: 24px minmax(0, 1fr);
          align-items: center;
          gap: 6px;
        }
        .entity-icon-edit-row ha-icon {
          width: 18px;
          height: 18px;
          --mdc-icon-size: 18px;
          color: #bde2ff;
          justify-self: center;
        }
        .icon-combobox {
          position: relative;
        }
        .icon-combobox-input {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 30px;
          gap: 6px;
          align-items: center;
        }
        .icon-dropdown-toggle {
          width: 30px;
          height: 30px;
          border: 1px solid rgba(157,190,220,.22);
          border-radius: 8px;
          background: linear-gradient(180deg, rgba(20,29,40,.9), rgba(12,18,28,.94));
          color: #cbe6ff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
        }
        .icon-dropdown-toggle ha-icon {
          --mdc-icon-size: 16px;
        }
        .icon-dropdown {
          position: absolute;
          top: calc(100% + 5px);
          left: 0;
          right: 0;
          z-index: 6;
          display: none;
          gap: 4px;
          max-height: 170px;
          overflow: auto;
          padding: 6px;
          border-radius: 10px;
          border: 1px solid rgba(157,190,220,.24);
          background: linear-gradient(180deg, rgba(13,19,30,.98), rgba(10,15,24,.98));
          box-shadow: 0 14px 26px rgba(0,0,0,.42);
        }
        .icon-combobox.open .icon-dropdown {
          display: grid;
        }
        .icon-dropdown-option {
          border: 1px solid rgba(157,190,220,.18);
          border-radius: 8px;
          background: rgba(255,255,255,.03);
          color: #e8f2fb;
          min-height: 30px;
          padding: 4px 7px;
          display: grid;
          grid-template-columns: 16px minmax(0, 1fr);
          gap: 7px;
          align-items: center;
          text-align: left;
          cursor: pointer;
        }
        .icon-dropdown-option ha-icon {
          --mdc-icon-size: 16px;
          color: #bde2ff;
        }
        .icon-dropdown-option span {
          font-size: 12px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .icon-dropdown-empty {
          font-size: 12px;
          color: rgba(207,225,242,.8);
          text-align: center;
          padding: 8px 6px;
        }
        small {
          color: rgba(207,225,242,.7);
          font-size: 11px;
        }
        .profiles {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 9px;
        }
        .profile {
          border: 1px solid rgba(157,190,220,.18);
          background: linear-gradient(180deg, rgba(20,29,40,.86), rgba(15,21,30,.9));
          border-radius: 14px;
          padding: 0;
          overflow: hidden;
          cursor: pointer;
          text-align: left;
          color: #eff7ff;
          transition: transform .15s ease, border-color .2s ease, box-shadow .2s ease;
        }
        .profile:hover { transform: translateY(-1px); }
        .profile img {
          width: 100%;
          height: 98px;
          object-fit: cover;
          display: block;
          opacity: .95;
        }
        .profile span {
          display: block;
          padding: 8px 10px;
          font-size: 12px;
          font-weight: 700;
        }
        .profile.active {
          border-color: #23bcff;
          box-shadow: 0 0 0 1px rgba(35,188,255,.65) inset, 0 12px 26px rgba(35,188,255,.16);
        }
        .lang-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
        }
        .lang-btn {
          border: 1px solid rgba(157,190,220,.18);
          background: linear-gradient(180deg, rgba(20,29,40,.86), rgba(15,21,30,.9));
          border-radius: 14px;
          min-height: 46px;
          color: #e8f3fc;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 12px;
          cursor: pointer;
          transition: transform .15s ease, border-color .2s ease, box-shadow .2s ease;
        }
        .lang-btn:hover { transform: translateY(-1px); }
        .lang-btn .flag {
          font-size: 19px;
          line-height: 1;
        }
        .lang-btn .lang-label {
          font-size: 13px;
          font-weight: 700;
        }
        .lang-btn.active {
          border-color: #23bcff;
          box-shadow: 0 0 0 1px rgba(35,188,255,.65) inset, 0 12px 24px rgba(35,188,255,.14);
          background: linear-gradient(180deg, rgba(0,184,255,.19), rgba(0,184,255,.04));
        }
        .toggles {
          display: grid;
          gap: 8px;
        }
        .order-hint {
          font-size: 12px;
          color: rgba(207,225,242,.72);
        }
        .category-order-list {
          display: grid;
          gap: 8px;
        }
        .category-order-item {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 12px;
          border: 1px solid rgba(157,190,220,.22);
          background:
            radial-gradient(circle at 18% 0%, rgba(102,180,255,.16), transparent 44%),
            linear-gradient(180deg, rgba(31,46,66,.86), rgba(12,18,28,.9));
          cursor: grab;
          user-select: none;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.15),
            inset 0 -10px 16px rgba(0,0,0,.42),
            0 8px 18px rgba(0,0,0,.25);
          transition: border-color .2s ease, background .2s ease, transform .14s ease, box-shadow .2s ease, filter .2s ease;
        }
        .category-order-item::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background: linear-gradient(180deg, rgba(255,255,255,.18), rgba(255,255,255,0) 42%);
          opacity: .5;
        }
        .category-order-item::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background: radial-gradient(circle at 88% 100%, rgba(0,170,255,.2), transparent 38%);
          opacity: .42;
        }
        .category-order-item:hover {
          border-color: rgba(100,201,255,.62);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.2),
            inset 0 -12px 18px rgba(0,0,0,.5),
            0 12px 24px rgba(22,112,176,.24);
          filter: saturate(1.06);
        }
        .category-order-item.drag-over {
          border-color: rgba(35,188,255,.86);
          box-shadow:
            0 0 0 1px rgba(35,188,255,.42) inset,
            0 10px 22px rgba(35,188,255,.22),
            inset 0 1px 0 rgba(255,255,255,.2);
        }
        .category-order-item.dragging {
          opacity: .8;
          transform: scale(.987);
          cursor: grabbing;
        }
        .category-order-main {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          font-size: 13px;
          font-weight: 800;
          color: #eaf4ff;
        }
        .category-order-main ha-icon {
          --mdc-icon-size: 18px;
          color: #96cfff;
        }
        .drag-handle {
          --mdc-icon-size: 18px;
          color: rgba(203,223,242,.76);
          pointer-events: none;
        }
        .seat-mode-picker {
          border: 1px solid rgba(157,190,220,.22);
          border-radius: 12px;
          padding: 10px 11px;
          background:
            radial-gradient(circle at 22% 0%, rgba(99,170,255,.16), transparent 42%),
            linear-gradient(180deg, rgba(31,46,66,.86), rgba(12,18,28,.9));
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.15),
            inset 0 -10px 16px rgba(0,0,0,.42),
            0 8px 18px rgba(0,0,0,.24);
        }
        .seat-mode-label {
          font-size: 12px;
          font-weight: 800;
          color: rgba(226,239,252,.85);
          margin-bottom: 8px;
        }
        .seat-mode-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
        }
        .seat-mode-btn {
          border: 1px solid rgba(157,190,220,.2);
          background: linear-gradient(180deg, rgba(20,29,40,.86), rgba(15,21,30,.9));
          border-radius: 12px;
          min-height: 44px;
          color: #e8f3fc;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          transition: transform .15s ease, border-color .2s ease, box-shadow .2s ease;
        }
        .seat-mode-btn:hover { transform: translateY(-1px); }
        .seat-mode-btn ha-icon { --mdc-icon-size: 18px; }
        .seat-mode-btn span { font-size: 13px; font-weight: 700; }
        .seat-mode-btn.active {
          border-color: #23bcff;
          box-shadow: 0 0 0 1px rgba(35,188,255,.65) inset, 0 12px 24px rgba(35,188,255,.14);
          background: linear-gradient(180deg, rgba(0,184,255,.19), rgba(0,184,255,.04));
        }
        .toggle-chip {
          position: relative;
          overflow: hidden;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 11px;
          border-radius: 12px;
          border: 1px solid rgba(157,190,220,.22);
          background:
            radial-gradient(circle at 22% 0%, rgba(99,170,255,.16), transparent 42%),
            linear-gradient(180deg, rgba(31,46,66,.86), rgba(12,18,28,.9));
          cursor: pointer;
          font-weight: 700;
          color: #e8f2fb;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.15),
            inset 0 -10px 16px rgba(0,0,0,.42),
            0 8px 18px rgba(0,0,0,.24);
          transition: border-color .2s ease, background .2s ease, box-shadow .2s ease, transform .14s ease, filter .2s ease;
        }
        .toggle-chip::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background: linear-gradient(180deg, rgba(255,255,255,.18), rgba(255,255,255,0) 42%);
          opacity: .48;
        }
        .toggle-chip:hover {
          border-color: rgba(100,201,255,.62);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.2),
            inset 0 -12px 18px rgba(0,0,0,.5),
            0 12px 24px rgba(22,112,176,.24);
          transform: translateY(-1px);
          filter: saturate(1.05);
        }
        .toggle-chip input[type="checkbox"] {
          width: 18px;
          height: 18px;
          accent-color: #2abfff;
          cursor: pointer;
          filter: drop-shadow(0 0 8px rgba(63,189,255,.35));
          z-index: 1;
        }
        .toggle-chip input[type="checkbox"] + span {
          z-index: 1;
          letter-spacing: .1px;
          text-shadow: 0 1px 8px rgba(0,0,0,.34);
        }
        .toggle-chip input[type="checkbox"]:checked + span {
          color: #f3fbff;
          text-shadow: 0 0 12px rgba(97,210,255,.45);
        }
        @media (max-width: 540px) {
          .editor {
            padding: 11px;
            gap: 10px;
          }
          .external-entities-body {
            grid-template-columns: 1fr;
          }
          .entity-icon-row {
            grid-template-columns: 1fr;
          }
          .entity-icon-edit-row {
            grid-template-columns: 30px minmax(0, 1fr);
          }
          .profiles,
          .lang-grid {
            grid-template-columns: 1fr;
          }
        }
        .slot-group { border: 1px solid rgba(157,190,220,.18); border-radius: 12px; background: rgba(13,18,27,.5); }
        .slot-group summary { cursor: pointer; padding: 11px 12px; display: flex; justify-content: space-between; gap: 8px; font-size: 13px; font-weight: 700; }
        .slot-count { opacity: .7; }
        .slot-list { display: grid; gap: 12px; padding: 0 12px 12px; }
        .slot-group:not([open]) .slot-list { display: none; }
        .slot-row { display: grid; gap: 5px; min-width: 0; }
        .slot-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .slot-label { font-size: 13px; font-weight: 700; }
        .slot-invert { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 600; }
        .slot-picker input { width: 100%; box-sizing: border-box; }
        .slot-picker.ha { background: var(--card-background-color, #fff); color: var(--primary-text-color, #212121); border-radius: 10px; padding: 4px 6px; }
        .slot-picker ha-selector { display: block; }
        .slot-status { font-size: 11px; opacity: .7; overflow-wrap: anywhere; }
        .editor { grid-template-columns: minmax(0, 1fr); }
        .editor > * { min-width: 0; }
        .band-pair { display: grid; grid-template-columns: auto minmax(0, 1fr) auto minmax(0, 1fr); gap: 6px 8px; align-items: center; font-size: 12px; }
        .band-pair input { width: 100%; min-width: 0; box-sizing: border-box; }
        .band-rates { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
        .band-rates .field { min-width: 0; }
        .band-rates input { width: 100%; min-width: 0; box-sizing: border-box; }
        .band-summary { display: grid; gap: 4px; padding: 9px 11px; border-radius: 10px; background: rgba(13,18,27,.5); border: 1px solid rgba(157,190,220,.18); font-size: 12px; }
        .band-summary .dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 6px; }
        .band-summary .dot.valle { background: #4fc3f7; }
        .band-summary .dot.llano { background: #ffd166; }
        .band-summary .dot.punta { background: #ff6b6b; }
        .band-summary b { margin-right: 4px; }
        .band-warning { color: #ffb4a8; font-weight: 700; }
        @media (max-width: 540px) { .band-rates { grid-template-columns: 1fr; } }
      </style>
    `;

    const onChange = () =>
      this._emitChange({
        seat_passenger_mode: normalizeSeatPassengerMode(
          this._config?.seat_passenger_mode,
          Boolean(this._config?.show_seat_cooling)
        ),
        refresh_interval_seconds: this._normalizeRefreshInterval(
          this.shadowRoot.getElementById("refresh_interval_seconds").value
        ),
        title: this.shadowRoot.getElementById("title").value.trim(),
        title_font_size: this._normalizeTitleFontSize(this.shadowRoot.getElementById("title_font_size").value),
        entity_prefix: this.shadowRoot.getElementById("prefix").value.trim(),
        language: this._config.language || "es",
        image_url: this.shadowRoot.getElementById("image_url").value.trim(),
        image_base_path: this.shadowRoot.getElementById("image_base_path").value.trim() || DEFAULT_IMAGE_BASE_PATH,
        custom_entities: this._selectedExternalEntitiesFromEditor(),
        custom_entity_names: this._customEntityNamesFromEditor(),
        custom_entity_icons: this._customEntityIconsFromEditor(),
        tire_pressure_unit: normalizeTirePressureUnit(this.shadowRoot.getElementById("tire_pressure_unit").value),
        show_climate: this.shadowRoot.getElementById("show_climate").checked,
        show_seat_cooling:
          normalizeSeatPassengerMode(this._config?.seat_passenger_mode, Boolean(this._config?.show_seat_cooling)) ===
          "cool",
        show_vehicle: this.shadowRoot.getElementById("show_vehicle").checked,
        show_tires: this.shadowRoot.getElementById("show_tires").checked,
        show_actions: this.shadowRoot.getElementById("show_actions").checked,
        show_location: this.shadowRoot.getElementById("show_location").checked,
        show_charging_cost: normalizeChargingCostEnabled(this.shadowRoot.getElementById("show_charging_cost")?.checked),
        show_trunk_button: normalizeTrunkButtonEnabled(this.shadowRoot.getElementById("show_trunk_button")?.checked),
        show_shutdown_button: normalizeShutdownButtonEnabled(this.shadowRoot.getElementById("show_shutdown_button")?.checked),
        charging_cost_per_kwh: normalizeChargingCostPerKwh(this.shadowRoot.getElementById("charging_cost_per_kwh")?.value),
        charging_cost_per_kwh_ac: normalizeChargingCostPerKwh(
          this.shadowRoot.getElementById("charging_cost_per_kwh_ac")?.value
        ),
        charging_cost_per_kwh_dc: normalizeChargingCostPerKwh(
          this.shadowRoot.getElementById("charging_cost_per_kwh_dc")?.value
        ),
        charging_type_default: normalizeChargingTypeDefault(
          this.shadowRoot.getElementById("charging_type_default")?.value
        ),
        charging_type_infer_from_power: normalizeChargingTypeInferFromPower(
          this.shadowRoot.getElementById("charging_type_infer_from_power")?.checked
        ),
        charging_type_power_ac_min_w: normalizeChargingTypePowerThreshold(
          this.shadowRoot.getElementById("charging_type_power_ac_min_w")?.value,
          DEFAULT_CONFIG.charging_type_power_ac_min_w
        ),
        charging_type_power_ac_max_w: normalizeChargingTypePowerThreshold(
          this.shadowRoot.getElementById("charging_type_power_ac_max_w")?.value,
          DEFAULT_CONFIG.charging_type_power_ac_max_w
        ),
        charging_cost_mode: normalizeChargingCostMode(this.shadowRoot.getElementById("charging_cost_mode")?.value),
        require_unlock_pin: normalizeUnlockPinEnabled(this.shadowRoot.getElementById("require_unlock_pin")?.checked),
        currency: this.shadowRoot.getElementById("currency").value.trim(),
        unlock_pin_code: normalizeUnlockPinCode(this.shadowRoot.getElementById("unlock_pin_code")?.value),
        show_external_entities: normalizeExternalEntitiesEnabled(
          this.shadowRoot.getElementById("show_external_entities")?.checked
        ),
      });

    const externalDetails = this.shadowRoot.getElementById("external_config_details");
    if (externalDetails) {
      externalDetails.addEventListener("toggle", () => {
        const expanded = Boolean(externalDetails.open);
        if (expanded === this._externalSectionExpanded) return;
        this._externalSectionExpanded = expanded;
        this._render();
      });
    }

    const bindChange = (id) => {
      this.shadowRoot.getElementById(id)?.addEventListener("change", onChange);
    };

    bindChange("title");
    bindChange("title_font_size");
    bindChange("prefix");
    bindChange("image_url");
    bindChange("image_base_path");
    bindChange("currency");
    bindChange("refresh_interval_seconds");
    bindChange("tire_pressure_unit");

    const entitiesSearch = this.shadowRoot.getElementById("custom_entities_search");
    if (entitiesSearch) {
      entitiesSearch.addEventListener("input", () => {
        this._customEntitiesSearch = entitiesSearch.value;
        this._refreshExternalEntitiesResultsInPlace();
      });
    }

    bindChange("show_external_entities");
    bindChange("show_climate");
    bindChange("show_vehicle");
    bindChange("show_tires");
    bindChange("show_actions");
    bindChange("show_location");
    bindChange("show_charging_cost");
    bindChange("show_trunk_button");
    bindChange("show_shutdown_button");
    bindChange("charging_cost_per_kwh");
    bindChange("charging_cost_per_kwh_ac");
    bindChange("charging_cost_per_kwh_dc");
    bindChange("charging_type_default");
    bindChange("charging_type_infer_from_power");
    bindChange("charging_type_power_ac_min_w");
    bindChange("charging_type_power_ac_max_w");
    bindChange("charging_cost_mode");
    bindChange("require_unlock_pin");
    bindChange("unlock_pin_code");

    this.shadowRoot.querySelectorAll("[data-add-custom-entity]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const entityId = btn.getAttribute("data-add-custom-entity");
        if (!entityId) return;
        this._addCustomEntity(entityId);
      });
    });

    this.shadowRoot.querySelectorAll("[data-remove-custom-entity]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const entityId = btn.getAttribute("data-remove-custom-entity");
        if (!entityId) return;
        this._removeCustomEntity(entityId);
      });
    });

    const findByDataAttr = (attr, value) =>
      [...this.shadowRoot.querySelectorAll(`[${attr}]`)].find((node) => node.getAttribute(attr) === value);
    const findAllByDataAttr = (attr, value) =>
      [...this.shadowRoot.querySelectorAll(`[${attr}]`)].filter((node) => node.getAttribute(attr) === value);
    const closeAllIconComboboxes = (exceptEntityId = "") => {
      this.shadowRoot.querySelectorAll("[data-icon-combobox]").forEach((node) => {
        const entityId = node.getAttribute("data-icon-combobox");
        if (exceptEntityId && entityId === exceptEntityId) return;
        node.classList.remove("open");
      });
    };
    const refreshIconDropdown = (entityId, queryValue) => {
      const dropdown = findByDataAttr("data-icon-dropdown", entityId);
      if (!dropdown) return;
      dropdown.innerHTML = this._renderIconDropdownOptions(entityId, queryValue);
      findAllByDataAttr("data-icon-select", entityId).forEach((btn) => {
        btn.addEventListener("mousedown", (ev) => ev.preventDefault());
        btn.addEventListener("click", () => {
          const iconValue = btn.getAttribute("data-icon-value") || "";
          const input = findByDataAttr("data-custom-icon-input", entityId);
          if (!input) return;
          input.value = iconValue;
          this._setCustomEntityIcon(entityId, iconValue);
          const preview = findByDataAttr("data-custom-icon-preview", entityId);
          if (preview) preview.setAttribute("icon", iconValue);
          const combobox = findByDataAttr("data-icon-combobox", entityId);
          combobox?.classList.remove("open");
        });
      });
    };

    this.shadowRoot.querySelectorAll("[data-custom-icon-input]").forEach((input) => {
      input.addEventListener("input", () => {
        const entityId = input.getAttribute("data-custom-icon-input");
        if (!entityId) return;
        const preview = findByDataAttr("data-custom-icon-preview", entityId);
        if (preview) {
          const icon = this._normalizeIconInputValue(input.value) || this._editorEntityIcon(entityId);
          preview.setAttribute("icon", icon);
        }
        closeAllIconComboboxes(entityId);
        const combobox = findByDataAttr("data-icon-combobox", entityId);
        if (combobox) combobox.classList.add("open");
        refreshIconDropdown(entityId, input.value);
      });
      input.addEventListener("focus", () => {
        const entityId = input.getAttribute("data-custom-icon-input");
        if (!entityId) return;
        closeAllIconComboboxes(entityId);
        const combobox = findByDataAttr("data-icon-combobox", entityId);
        if (combobox) combobox.classList.add("open");
        refreshIconDropdown(entityId, input.value);
      });
      input.addEventListener("blur", () => {
        const entityId = input.getAttribute("data-custom-icon-input");
        if (!entityId) return;
        setTimeout(() => {
          const combobox = findByDataAttr("data-icon-combobox", entityId);
          combobox?.classList.remove("open");
        }, 120);
      });
      input.addEventListener("change", () => {
        const entityId = input.getAttribute("data-custom-icon-input");
        if (!entityId) return;
        this._setCustomEntityIcon(entityId, input.value);
      });
    });

    this.shadowRoot.querySelectorAll("[data-icon-dropdown-toggle]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const entityId = btn.getAttribute("data-icon-dropdown-toggle");
        if (!entityId) return;
        const combobox = findByDataAttr("data-icon-combobox", entityId);
        if (!combobox) return;
        const willOpen = !combobox.classList.contains("open");
        closeAllIconComboboxes(entityId);
        if (!willOpen) {
          combobox.classList.remove("open");
          return;
        }
        combobox.classList.add("open");
        const input = findByDataAttr("data-custom-icon-input", entityId);
        refreshIconDropdown(entityId, input?.value || "");
      });
    });

    this.shadowRoot.querySelectorAll("[data-custom-name-input]").forEach((input) => {
      input.addEventListener("change", () => {
        const entityId = input.getAttribute("data-custom-name-input");
        if (!entityId) return;
        this._setCustomEntityName(entityId, input.value);
      });
    });

    this.shadowRoot.querySelectorAll(".profile").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.getAttribute("data-profile");
        if (!key) return;
        const defaults = PROFILE_DEFAULTS[key] || {};
        const isDefaultTitle = !this._config.title || Object.values(PROFILE_DEFAULTS).some((d) => d.title === this._config.title);
        this._emitChange({
          vehicle_profile: key,
          title: isDefaultTitle ? defaults.title : this._config.title,
        });
        this._render();
      });
    });

    this.shadowRoot.querySelectorAll(".lang-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.getAttribute("data-lang");
        if (!key) return;
        this._emitChange({ language: key });
        this._render();
      });
    });

    this.shadowRoot.querySelectorAll(".seat-mode-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.getAttribute("data-seat-mode");
        if (mode !== "heat" && mode !== "cool" && mode !== "both") return;
        this._emitChange({
          seat_passenger_mode: mode,
          show_seat_cooling: mode === "cool" || mode === "both",
        });
        this._render();
      });
    });

    this.shadowRoot.querySelectorAll(".profile img").forEach((img) => {
      img.addEventListener("error", () => {
        const currentSrc = img.getAttribute("src") || "";
        const fallback = img.getAttribute("data-fallback");
        if (!currentSrc.includes("/pic/") && !currentSrc.startsWith("data:")) {
          const picSrc = currentSrc.replace(/\/([^/]+)$/, "/pic/$1");
          img.setAttribute("src", picSrc);
          return;
        }
        if (fallback && img.getAttribute("src") !== fallback) {
          img.setAttribute("src", fallback);
        }
      });
    });

    this._bindCategoryOrderDnD();
    this._mountPickers();
    this._bindBandSettings();
  }

  _label(item) {
    return this._language() === "es" ? item.es : item.en;
  }

  _slotAutoEntity(key) {
    if (!String(this._config.entity_prefix || "").trim()) return null;
    const probe = this._probe || (this._probe = new Byd3DCard());
    probe._config = this._config;
    probe._hass = this._hass;
    return probe._autoEntity(key);
  }

  _slotIds(key) {
    const entities = this._config.entities || {};
    if (Object.prototype.hasOwnProperty.call(entities, key)) return toEntityList(entities[key]);
    const auto = this._slotAutoEntity(key);
    return auto ? [auto] : [];
  }

  /* Texto de ayuda: qué valor tiene la entidad y cómo lo interpreta la card. */
  _slotStatus(spec) {
    const ids = this._slotIds(spec.key);
    if (!ids.length) return "";
    const kind = STATE_KINDS[spec.key];
    const invert = normalizeStringList(this._config.invert).includes(spec.key);
    const auto = !Object.prototype.hasOwnProperty.call(this._config.entities || {}, spec.key);
    const parts = ids.map((id) => {
      const st = this._hass?.states?.[id];
      if (!st) return `${id}: ${this._t("entity_missing")}`;
      let text = `${id} = ${st.state}${st.attributes?.unit_of_measurement ? ` ${st.attributes.unit_of_measurement}` : ""}`;
      if (kind) {
        const read = canonicalState(kind, id, st, invert);
        text += ` → ${this._t(`read_${kind}_${read}`)}`;
      }
      return text;
    });
    return `${auto ? "(auto) " : ""}${parts.join(" · ")}`;
  }

  _renderSlot(spec) {
    const invert = normalizeStringList(this._config.invert).includes(spec.key);
    return `
      <div class="slot-row">
        <div class="slot-head">
          <span class="slot-label">${escapeHtml(this._label(spec))}</span>
          ${spec.invertible ? `<label class="slot-invert"><input type="checkbox" data-invert="${spec.key}" ${invert ? "checked" : ""}/> ${this._t("invert")}</label>` : ""}
        </div>
        <div class="slot-picker" data-picker="${spec.key}"></div>
        <small class="slot-status">${escapeHtml(this._slotStatus(spec))}</small>
      </div>
    `;
  }

  _renderEntitiesSection() {
    this._openGroups = this._openGroups || new Set();
    const group = (id, label, count, body) => `
      <details class="slot-group" data-slot-group="${id}" ${this._openGroups.has(id) ? "open" : ""}>
        <summary><span>${escapeHtml(label)}</span><span class="slot-count">${count}</span></summary>
        <div class="slot-list">${this._openGroups.has(id) ? body() : ""}</div>
      </details>
    `;
    const extra = normalizeExtraEntities(this._config.extra_entities);
    return `
      <section class="group">
        <div class="group-title">${this._t("settings_entities_title")}</div>
        <small>${this._t("settings_entities_hint")}</small>
        ${ENTITY_SLOTS.map((g) => {
          const mapped = g.slots.filter((s) => this._slotIds(s.key).length).length;
          return group(g.id, this._label(g), `${mapped}/${g.slots.length}`, () => g.slots.map((s) => this._renderSlot(s)).join(""));
        }).join("")}
        ${group("extra", this._t("settings_extra_entities"), String(extra.length), () => `
          <div class="slot-row">
            <small>${this._t("settings_extra_entities_hint")}</small>
            <div class="slot-picker" data-picker="__extra"></div>
          </div>
        `)}
      </section>
    `;
  }

  _setSlot(key, value) {
    const ids = toEntityList(value);
    if (key === "__extra") {
      const names = new Map(normalizeExtraEntities(this._config.extra_entities).map((i) => [i.entity, i.name]));
      const next = ids.map((id) => (names.get(id) ? { entity: id, name: names.get(id) } : id));
      this._emitChange({ extra_entities: next });
    } else {
      const entities = { ...(this._config.entities || {}) };
      if (!ids.length) delete entities[key];
      else entities[key] = SLOT_BY_KEY[key].multi && ids.length > 1 ? ids : ids[0];
      this._emitChange({ entities });
    }
    this._render();
  }


  /* Tarifa de carga por franja horaria: campos del editor visual. */
  _renderBandSettings() {
    const cfg = this._config || {};
    const on = new Set(["ute_triple", "ute_triple_horario", "triple_horario", "ute"]).has(
      String(cfg.charging_tariff || "").trim().toLowerCase().replace(/[\s-]+/g, "_")
    );
    const num = (id, label, value, attrs, placeholder = "") => `
      <div class="field">
        <label for="${id}">${label}</label>
        <input id="${id}" data-band-field type="number" ${attrs} value="${value === null || value === undefined ? "" : escapeHtml(String(value))}" placeholder="${escapeHtml(String(placeholder))}" />
      </div>`;
    const head = `
      <div class="field">
        <label for="band_tariff">${this._t("settings_band_tariff")}</label>
        <select id="band_tariff" data-band-field>
          <option value="" ${on ? "" : "selected"}>${this._t("settings_band_tariff_flat")}</option>
          <option value="ute_triple" ${on ? "selected" : ""}>${this._t("settings_band_tariff_ute")}</option>
        </select>
        ${on ? `<small>${this._t("settings_band_tariff_hint")}</small>` : ""}
      </div>`;
    if (!on) return head;

    const win = {
      valle: parseBandWindow(cfg.charging_valle_hours, BAND_DEFAULT_VALLE),
      punta: parseBandWindow(cfg.charging_punta_hours, BAND_DEFAULT_PUNTA),
    };
    const rate = (key) => {
      const n = Number(String(cfg[`charging_rate_${key}`] ?? "").replace(",", "."));
      return Number.isFinite(n) && n > 0 ? n : BAND_DEFAULT_RATES[key];
    };
    const rawVat = cfg.charging_vat_percent;
    const parsedVat = rawVat === undefined || rawVat === null || rawVat === "" ? NaN : Number(String(rawVat).replace(",", "."));
    const vat = Number.isFinite(parsedVat) ? Math.min(100, Math.max(0, parsedVat)) : BAND_DEFAULT_VAT;
    const eff = Number(String(cfg.charging_efficiency_percent ?? "").replace(",", "."));
    const holidays = bandHolidayList(cfg.charging_holidays).map(bandHolidayLabel).join(", ");
    const schedule = bandSchedule(win.valle, win.punta);
    const pair = (id, title, w, hint) => `
      <div class="field band-hours">
        <label>${title}</label>
        <div class="band-pair">
          <span>${this._t("settings_band_from")}</span>
          <input id="${id}_from" data-band-field type="number" min="0" max="24" step="1" value="${w.from}" />
          <span>${this._t("settings_band_to")}</span>
          <input id="${id}_to" data-band-field type="number" min="0" max="24" step="1" value="${w.to}" />
        </div>
        ${hint ? `<small>${hint}</small>` : ""}
      </div>`;
    return `
      ${head}
      ${pair("band_valle", `${this._t("band_valle")} · ${this._t("settings_band_every_day")}`, win.valle, "")}
      ${pair("band_punta", `${this._t("band_punta")} · ${this._t("settings_band_weekdays")}`, win.punta, "")}
      <div class="band-summary" data-band-summary>
        <div><span class="dot valle"></span><b>${this._t("band_valle")}</b> ${bandRangesText(schedule.ranges.valle)}</div>
        <div><span class="dot llano"></span><b>${this._t("band_llano")}</b> ${bandRangesText(schedule.ranges.llano)}</div>
        <div><span class="dot punta"></span><b>${this._t("band_punta")}</b> ${bandRangesText(schedule.ranges.punta)}</div>
        <small>${this._t("settings_band_llano_hint")}</small>
        ${schedule.overlap ? `<small class="band-warning">${this._t("settings_band_overlap")}</small>` : ""}
      </div>
      <div class="band-rates">
        ${num("band_rate_valle", `${this._t("band_valle")} (${this._t("settings_band_per_kwh")})`, rate("valle"), 'min="0" step="0.001"', BAND_DEFAULT_RATES.valle)}
        ${num("band_rate_llano", `${this._t("band_llano")} (${this._t("settings_band_per_kwh")})`, rate("llano"), 'min="0" step="0.001"', BAND_DEFAULT_RATES.llano)}
        ${num("band_rate_punta", `${this._t("band_punta")} (${this._t("settings_band_per_kwh")})`, rate("punta"), 'min="0" step="0.001"', BAND_DEFAULT_RATES.punta)}
      </div>
      <small>${this._t("settings_band_rates_hint")}</small>
      ${num("band_vat", this._t("settings_band_vat"), vat, 'min="0" max="100" step="0.1"', BAND_DEFAULT_VAT)}
      <div class="field">
        <label for="band_holidays">${this._t("settings_band_holidays")}</label>
        <input id="band_holidays" data-band-field type="text" value="${escapeHtml(holidays)}" placeholder="01/01, 08/02/2027" />
        <small>${this._t("settings_band_holidays_hint")}</small>
      </div>
      ${num("band_efficiency", this._t("settings_band_efficiency"), Number.isFinite(eff) && eff >= 50 && eff <= 100 ? eff : "", 'min="50" max="100" step="1"', "100")}
      <small>${this._t("settings_band_efficiency_hint")}</small>`;
  }

  /* Lee los campos y guarda solo lo que se aparta de lo de fábrica, para que el YAML quede corto. */
  _commitBandSettings() {
    const root = this.shadowRoot;
    const get = (id) => root.getElementById(id);
    const next = { ...(this._config || {}) };
    const setOrDrop = (key, value, isDefault) => {
      if (value === null || value === undefined || value === "" || isDefault) delete next[key];
      else next[key] = value;
    };
    const tariff = get("band_tariff")?.value === "ute_triple" ? "ute_triple" : "";
    setOrDrop("charging_tariff", tariff, false);
    if (tariff && get("band_valle_from")) {
      const hours = (id) => {
        const raw = get(id)?.value;
        return raw === "" || raw === undefined ? NaN : Number(raw);
      };
      const windowOf = (id, fallback) => {
        const from = hours(`${id}_from`);
        const to = hours(`${id}_to`);
        const win = Number.isInteger(from) && Number.isInteger(to) ? parseBandWindow(`${from}-${to}`, fallback) : fallback;
        return win;
      };
      const valle = windowOf("band_valle", BAND_DEFAULT_VALLE);
      const punta = windowOf("band_punta", BAND_DEFAULT_PUNTA);
      setOrDrop("charging_valle_hours", `${valle.from}-${valle.to}`, valle.from === BAND_DEFAULT_VALLE.from && valle.to === BAND_DEFAULT_VALLE.to);
      setOrDrop("charging_punta_hours", `${punta.from}-${punta.to}`, punta.from === BAND_DEFAULT_PUNTA.from && punta.to === BAND_DEFAULT_PUNTA.to);
      for (const key of ["valle", "llano", "punta"]) {
        const raw = get(`band_rate_${key}`)?.value;
        const n = raw === "" || raw === undefined ? NaN : Number(String(raw).replace(",", "."));
        setOrDrop(`charging_rate_${key}`, Number.isFinite(n) && n > 0 ? n : null, Number.isFinite(n) && n === BAND_DEFAULT_RATES[key]);
      }
      const vatRaw = get("band_vat")?.value;
      const vat = vatRaw === "" || vatRaw === undefined ? NaN : Number(String(vatRaw).replace(",", "."));
      setOrDrop("charging_vat_percent", Number.isFinite(vat) ? Math.min(100, Math.max(0, vat)) : null, Number.isFinite(vat) && vat === BAND_DEFAULT_VAT);
      const effRaw = get("band_efficiency")?.value;
      const eff = effRaw === "" || effRaw === undefined ? NaN : Number(String(effRaw).replace(",", "."));
      setOrDrop("charging_efficiency_percent", Number.isFinite(eff) && eff >= 50 && eff <= 100 ? eff : null, Number.isFinite(eff) && eff === 100);
      const holidayText = get("band_holidays")?.value ?? "";
      const list = [];
      for (const token of holidayText.split(/[\s,;]+/).filter(Boolean)) {
        const norm = normalizeBandHoliday(token);
        if (norm && !list.includes(norm)) list.push(norm);
      }
      const sameAsDefault = list.length === BAND_DEFAULT_HOLIDAYS.length && BAND_DEFAULT_HOLIDAYS.every((d) => list.includes(d));
      if (sameAsDefault) delete next.charging_holidays;
      else next.charging_holidays = list;
    }
    this._config = next;
    this._emitChange({});
    this._render();
  }

  _bindBandSettings() {
    this.shadowRoot.querySelectorAll("[data-band-field]").forEach((field) => {
      field.addEventListener("change", () => this._commitBandSettings());
    });
  }

  _mountPickers() {
    const useHa = Boolean(customElements.get("ha-selector") && this._hass);
    const allIds = this._allEntityIds();
    this.shadowRoot.querySelectorAll("[data-picker]").forEach((host) => {
      const key = host.getAttribute("data-picker");
      const extra = key === "__extra";
      const spec = extra ? { multi: true, domains: null } : SLOT_BY_KEY[key];
      const current = extra
        ? normalizeExtraEntities(this._config.extra_entities).map((i) => i.entity)
        : toEntityList((this._config.entities || {})[key]);
      if (useHa) {
        const picker = document.createElement("ha-selector");
        picker.hass = this._hass;
        picker.selector = { entity: { multiple: Boolean(spec.multi), ...(spec.domains ? { filter: { domain: spec.domains } } : {}) } };
        picker.value = spec.multi ? current : current[0] || "";
        picker.required = false;
        picker.addEventListener("value-changed", (ev) => {
          ev.stopPropagation();
          this._setSlot(key, ev.detail?.value);
        });
        host.classList.add("ha");
        host.appendChild(picker);
        return;
      }
      // Respaldo sin componentes de HA: campo de texto con sugerencias.
      const input = document.createElement("input");
      input.type = "text";
      input.setAttribute("list", `list-${key}`);
      input.value = current.join(", ");
      input.placeholder = spec.multi ? this._t("entity_placeholder_multi") : this._t("entity_placeholder");
      const list = document.createElement("datalist");
      list.id = `list-${key}`;
      allIds
        .filter((id) => !spec.domains || spec.domains.includes(domainOf(id)))
        .forEach((id) => {
          const option = document.createElement("option");
          option.value = id;
          list.appendChild(option);
        });
      input.addEventListener("change", () => this._setSlot(key, input.value.split(",")));
      host.append(input, list);
    });

    this.shadowRoot.querySelectorAll("[data-slot-group]").forEach((details) => {
      details.addEventListener("toggle", () => {
        const id = details.getAttribute("data-slot-group");
        if (details.open === this._openGroups.has(id)) return;
        if (details.open) this._openGroups.add(id);
        else this._openGroups.delete(id);
        this._render();
      });
    });

    this.shadowRoot.querySelectorAll("[data-invert]").forEach((box) => {
      box.addEventListener("change", () => {
        const key = box.getAttribute("data-invert");
        const set = new Set(normalizeStringList(this._config.invert));
        if (box.checked) set.add(key);
        else set.delete(key);
        this._emitChange({ invert: [...set] });
        this._render();
      });
    });
  }

}

function fireLovelaceRebuild() {
  const dispatch = (target) => {
    if (!target || typeof target.dispatchEvent !== "function") return;
    target.dispatchEvent(new Event("ll-rebuild", { bubbles: true, composed: true }));
  };

  dispatch(document);
  dispatch(document.querySelector("home-assistant"));
}

function registerBydCard() {
  if (!customElements.get(CARD_TYPE)) {
    customElements.define(CARD_TYPE, Byd3DCard);
  }
  if (!customElements.get("mi-byd-card-editor")) {
    customElements.define("mi-byd-card-editor", Byd3DCardEditor);
  }

  window.customCards = window.customCards || [];
  if (!window.customCards.find((card) => card.type === CARD_TYPE)) {
    window.customCards.push({
      type: CARD_TYPE,
      name: CARD_NAME,
      preview: false,
      description: "Tarjeta BYD con vista 3D usando tus propias entidades.",
      documentationURL: "https://github.com/moshiko2312/BYD-CARD",
    });
  }

  // Lovelace edit-mode can occasionally miss the initial rebuild event for
  // freshly loaded custom cards. Triggering rebuild retries helps new-card flow.
  fireLovelaceRebuild();
  window.setTimeout(() => fireLovelaceRebuild(), 600);
  window.setTimeout(() => fireLovelaceRebuild(), 1800);
}

registerBydCard();
console.info(`%c ${CARD_NAME} %c ${CARD_VERSION} `, "color:#00e5ff;font-weight:700;", "color:#9fb9c8;");
