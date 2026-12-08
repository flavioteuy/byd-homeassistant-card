# Mi BYD Card

Tarjeta de Home Assistant para autos BYD que funciona con **tus propias entidades**. Es una versión de [BYD-CARD](https://github.com/moshiko2312/BYD-CARD) (licencia MIT). Es un solo archivo, con los idiomas incluidos.

## Instalación

Elegí **una** de las tres formas.

### A. Home Assistant 2026.11 o más nuevo (Marketplace)

1. Entrá con un usuario administrador a **Ajustes → Marketplace**.
2. Arriba a la derecha, tocá **Add from link** (agregar desde enlace).
3. Pegá `https://github.com/flavioteuy/byd-homeassistant-card` y tocá **Add**. Si pide el tipo, elegí **Dashboard** (panel).
4. Si pide conectar GitHub, seguí los pasos que muestra.
5. Elegí **Mi BYD Card** en la lista → **Install** → **Install**.
6. Recargá el navegador (en el celular, cerrá y abrí la app).

El recurso se agrega solo. Si manejás los recursos por YAML, copiá la dirección que muestra la ventana de instalación.

### B. Versiones anteriores, con HACS

1. HACS → menú ⋮ → **Repositorios personalizados**.
2. Repositorio: `https://github.com/flavioteuy/byd-homeassistant-card` · Tipo: **Dashboard** → Agregar.
3. Buscá **Mi BYD Card** → Descargar.
4. Recargá el navegador.

### C. Manual

1. Bajá [`byd-homeassistant-card.js`](byd-homeassistant-card.js) y copialo a `/config/www/` (si la carpeta `www` no existía, reiniciá Home Assistant).
2. Ajustes → Paneles → menú ⋮ → **Recursos** → Agregar recurso:
   - URL: `/local/byd-homeassistant-card.js?v=1`
   - Tipo: **Módulo JavaScript**
   - Si no ves "Recursos", activá el modo avanzado en tu perfil.
3. Recargá el navegador.

Cuando reemplaces el archivo por una versión nueva, cambiá `?v=1` por `?v=2`, y así sucesivamente.

## Agregar la tarjeta

1. En tu panel: **Editar → Agregar tarjeta → Mi BYD Card**.
2. En el editor, abrí **Mis entidades** y elegí cada una.
3. Guardá.

Si preferís YAML, el tipo es `custom:mi-byd-card`.

## Cómo conectar tus entidades

- Dejá vacío lo que tu auto no tenga: ese control no aparece o queda apagado.
- Las **acciones** aceptan botón, script, escena, automatización, switch, cover o lock.
- **Puertas, vidrios y valija** aceptan varias entidades. Si una está abierta, se muestra abierto.
- Si bloquear y desbloquear son dos botones separados, usá "Acción: bloquear" y "Acción: desbloquear", y poné el sensor de estado en "Cerradura".
- Debajo de cada selector vas a ver el valor actual y cómo lo lee la tarjeta. Si lo lee al revés, marcá **Invertir** (no aplica a entidades `lock.`).
- Para ver los botones de **valija** y **apagado** arriba de la imagen, hay que activarlos en el editor.
- Si tu auto solo informa el estado de la valija (sin abrir ni cerrar), mapeá "Valija (estado)": se muestra en la pestaña Vehículo.
- La ventilación de asientos funciona aunque no tengas calefacción de asientos.
- **Tiempo restante de carga:** mientras carga, aparece bajo el título cuánto falta y la hora estimada de fin. El sensor puede dar minutos (u horas o segundos, según su unidad), `02:35`, `2 h 35 min` o la fecha y hora de fin.
- Lo que no entre en ningún casillero va en **Datos extra** (pestaña Vehículo) o en **Acciones externas** (en la tarjeta figuran como **Más acciones**). Las acciones externas se ejecutan al tocarlas, sin pedir confirmación.

### Listar todas tus entidades

En **Herramientas para desarrolladores → Plantilla**, pegá el contenido de [`plantilla-entidades.txt`](plantilla-entidades.txt). Antes de compartir el resultado, borrá el VIN, la matrícula o las coordenadas si aparecen.

## Foto de tu auto

El dibujo que trae es genérico. Para usar una foto (mejor PNG con fondo transparente), copiala a `/config/www/mi-auto.png` y poné `/local/mi-auto.png` en "Imagen del vehículo".

Los otros perfiles usan las imágenes de la original: si las querés, copiá los PNG de su carpeta `dist` a `/config/www/mi-byd-card/` y poné `/local/mi-byd-card` en "Ruta base para imágenes de perfil".

## Ejemplo en YAML

Los nombres de entidades son inventados: reemplazalos por los tuyos.

```yaml
type: custom:mi-byd-card
title: BYD e2
vehicle_profile: e2
language: es
currency: "$"
show_charging_cost: true
charging_cost_per_kwh: 0
show_trunk_button: true
require_unlock_pin: false
entities:
  battery: sensor.mi_auto_bateria
  range: sensor.mi_auto_autonomia
  charging: binary_sensor.mi_auto_cargando
  charge_remaining: sensor.mi_auto_tiempo_restante_de_carga
  lock: lock.mi_auto
  doors:
    - binary_sensor.mi_auto_puerta_conductor
    - binary_sensor.mi_auto_puerta_acompanante
  trunk_lid: binary_sensor.mi_auto_valija
  open_trunk: button.mi_auto_abrir_valija
  climate: climate.mi_auto
  location: device_tracker.mi_auto
  tire_fl: sensor.mi_auto_presion_di
invert: []
extra_entities:
  - entity: sensor.mi_auto_bateria_12v
    name: Batería 12 V
```

Opciones que solo se cambian por YAML:

| Opción | Para qué |
|---|---|
| `charging_active_states: ["1"]` | Si tu sensor de carga usa códigos o textos raros |
| `climate_hvac_mode: cool` | Forzar el modo al encender el A/C |
| `climate_preset_cool` / `climate_preset_heat` | Nombres de los presets de frío y calor máximo |
| `entity_prefix: xxx` | Autocompletar entidades llamadas `dominio.xxx_nombre` (nombres de `hass-byd-vehicle`) |
| `hybrid: true` | Mostrar combustible |
| `currency: "$"` | Símbolo de los importes del costo de carga. Sin configurar usa `$`. Un símbolo va pegado al número (`$66.22`); un código va con espacio (`$U 66.22`, `UYU 66.22`) |
| `charging_tariff: ute_triple` | Costo de carga por franja horaria de UTE (ver más abajo) |

## Costo de carga por franja horaria (UTE Triple Horario)

Con la tarifa **UTE Triple Horario**, el diálogo de costo de carga (el ícono de billete) muestra el mes en curso dividido en **Valle**, **Llano** y **Punta**, con los kWh y el costo de cada una, la franja de ahora y el total.

**Se configura en el editor visual** de la tarjeta, en la parte de costo de carga: elegí *Tarifa de carga → UTE Triple Horario* y aparecen los horarios, los precios, el IVA, los feriados y la eficiencia. Debajo de los horarios ves cómo queda repartido el día. Solo se guarda lo que cambiás, así el YAML queda corto.

- **Valle:** por defecto de 00 a 07, todos los días.
- **Punta:** por defecto de 18 a 22, solo de lunes a viernes que no sean feriado.
- **Llano:** lo que queda fuera de Valle y Punta. Los sábados, domingos y feriados la punta se cobra como llano.
- **Horarios:** horas enteras de 0 a 24. Si "hasta" es menor que "desde", cruza la medianoche (por ejemplo, Valle de 23 a 6). Si Valle y Punta se superponen, gana Valle.
- **Precios (2026, sin IVA):** punta 12.034, llano 5.172, valle 2.443 $/kWh, más 22 % de IVA. UTE los ajusta cada enero: actualizalos en el editor.
- **Feriados de fábrica:** 1/1, 1/5, 18/7, 25/8 y 25/12. Carnaval y Turismo cambian cada año: agregalos con la fecha completa (`08/02/2027`) según el calendario de UTE. Al editar la lista se reemplaza la de fábrica, así que dejá también los fijos.
- **Zona horaria:** se usa la de Home Assistant.

Lo mismo por YAML:

```yaml
charging_tariff: ute_triple
charging_valle_hours: "0-7"       # desde-hasta, horas enteras
charging_punta_hours: "17-21"
charging_rate_valle: 2.443        # $/kWh sin IVA
charging_rate_llano: 5.172
charging_rate_punta: 12.034
charging_vat_percent: 22          # con 0, los precios se usan tal cual
charging_holidays: ["01-01", "05-01", "07-18", "08-25", "12-25", "2027-02-08"]   # también acepta "25/12" y "08/02/2027"; [] = sin feriados
charging_efficiency_percent: 90   # opcional (50 a 100), solo con potencia de batería
```

**Rango de fechas.** El diálogo de costo (el ícono de billete) abre siempre en **Mes actual**. Con **Personalizado** podés elegir **Desde** y **Hasta** con día, hora y minuto (en la zona horaria de Home Assistant), por ejemplo para el período de facturación de UTE. El último rango que usaste queda guardado en ese navegador y se vuelve a cargar al tocar *Personalizado*. Si el "Hasta" todavía no llegó, se cuenta hasta este momento. El máximo es de 100 días. También funciona con el precio fijo por kWh, usando el historial de Home Assistant y el precio configurado.

**Cómo calcula.** Lee el historial de Home Assistant (el *recorder*) y reparte la energía por franja según la hora en que se cargó:

1. Si mapeaste **Energía cargada** (kWh), suma sus aumentos.
2. Si no, integra la **Potencia de batería** solo mientras el **Estado de carga** está activo. Se toma el valor absoluto, así que sirve aunque el signo sea al revés.

Lo calculado se guarda en el navegador y después solo se pide lo nuevo.

**Límites:**

- Es una **estimación**. No incluye el cargo fijo mensual ni el cargo por potencia contratada.
- El medidor de UTE mide en la pared; la potencia de la batería no cuenta las pérdidas del cargador (alrededor de un 10 %). Podés compensarlo con `charging_efficiency_percent`.
- La primera vez solo puede reconstruir lo que el historial conserve (por defecto Home Assistant guarda unos 10 días). Si el mes ya venía avanzado, falta lo anterior. Lo mismo vale para un rango personalizado que empiece antes.
- Las cargas en cargadores públicos también cuentan, porque el cálculo no distingue dónde se cargó.
- Con este modo se ignoran las tarifas AC/DC y el modo de costo por sesión: se muestra el total del mes o del rango elegido.

## Diferencias con la original

- **No adivina entidades.** La original, si faltaba una, podía tomar cualquier otra de la casa con nombre parecido (por ejemplo la cerradura de una puerta, o la batería de un teléfono).
- **No fuerza actualizaciones.** La original pedía actualizar las entidades cada 25 segundos; con integraciones que consultan la nube eso puede gastar batería del auto. Acá viene en 0 y se puede cambiar.
- Se puede mapear todo desde el editor.

## A tener en cuenta

- El PIN solo protege los botones de la tarjeta. Quien tenga acceso a Home Assistant puede accionar la cerradura por otro lado.
- El costo de carga mensual se acumula en cada navegador por separado (igual que en la original). Con el costo por franja, cada navegador lo reconstruye del historial de Home Assistant.

## Licencia

MIT. Basada en [BYD-CARD](https://github.com/moshiko2312/BYD-CARD) de moshiko2312; ver [`LICENSE`](LICENSE).
