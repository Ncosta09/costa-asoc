# Plan de contenidos — Costa & Asociados

Fuente de verdad de la cola de contenido. **Este archivo es el que lee la rutina automática**
para saber qué nota escribir: toma el primer ítem en estado ⬜ de la cola y abre un PR.

- **Cadencia objetivo:** 4 notas/mes (1 por semana). Meta: 100 clicks/día orgánicos.
- **Estados:** `⬜` pendiente · `🟡` en PR abierto · `✅` publicado · `🗄️` archivada por falta de volumen medido
- **Al publicar:** marcar ✅ con la fecha real y correr `npm run indexnow -- /blog/<slug>`.

---

## Reglas de redacción

No negociables, valen igual para Nico y para el agente:

1. **Autoría: Gabriel A. Costa** (Contador Público, RPA 8192). El contenido tiene que sostener
   esa firma: nada de generalidades que pueda escribir cualquiera.
2. **Público: consorcistas, propietarios y consejos de administración.** No administradores.
   Segunda persona del plural formal ("ustedes"), español rioplatense, cero tecnicismos gratuitos.
3. **Todo dato normativo se cita con fuente oficial linkeada.** CEDOM para leyes CABA, Infoleg
   para el CCyC, buscador del RPA para matrículas. Si no se puede verificar, no se afirma.
4. **Nunca inventar montos, plazos ni jurisprudencia.** Los números (salarios, multas, aranceles)
   salen de la planilla o del boletín oficial. Si no está a mano, la nota sale sin el número.
5. **Estructura:** H2 en forma de pregunta (matchean queries), 1.200–2.200 palabras, tablas donde
   ayuden, `faq` en el frontmatter (4–6 entradas → renderiza FAQ visible + `FAQPage` JSON-LD).
   El techo es orientativo: nunca recortes detalle normativo verificado (inciso, plazo, escala de
   sanciones) para entrar en el rango. Sí recortá relleno.
6. **Verificación:** `npm ci && npm run build && npm run typecheck`, **en ese orden**. `next-env.d.ts`
   está gitignoreado y lo genera `next build`; correr `typecheck` antes falla con TS2307 en los
   imports de `.png` de `logo.tsx` y `hero-mark.tsx` en cualquier clon limpio, sin que tenga nada
   que ver con el contenido.
7. **Frontmatter obligatorio:** `title`, `description`, `date`, `updated`, `author`, `tags`,
   `cover`, `coverAlt`, `draft: false`, `faq`. **Al editar una nota vieja, tocar `updated`** — sin
   eso el sitemap le informa a Google una fecha anterior al último crawl y no vuelve a pasar.
   La `cover` va de `images.unsplash.com` (único dominio remoto habilitado en `next.config.ts`),
   verificada con `curl -I`, y que no esté ya usada en otra nota **ni en la home**.
8. **Links internos:** mínimo 2 a otras notas del mismo cluster + 1 a `/servicios` + CTA a
   `/contacto`. Anchor text descriptivo con la keyword, nunca "hacé click acá".
9. **Sin promesas de resultado ni asesoramiento legal individual.** Explicamos el marco, no
   dictaminamos sobre el caso de nadie.
10. **Sin em-dashes (—) en ningún texto.** Regla de estilo dura (2026-08-17): los incisos van
    entre paréntesis, con comas o con dos puntos. Vale para el cuerpo, el frontmatter
    (`title`/`description`/`faq`) y cualquier copy. El sitio entero ya se limpió en el commit
    `dbe9755`; una nota nueva con em-dashes no se publica hasta reescribirlos.
11. **Patrón citable por IAs** (hipótesis del 2026-09-24, a medir). `expensas-ordinarias-y-extraordinarias-diferencias`
    está en pos 22 de Google con 0 clicks y es la nota que más citan ChatGPT y Copilot (GA4, canal AI Assistant).
    Lo que la distingue, y que toda nota nueva tiene que tener:
    - **Respuesta en la primera línea de cada H2**, en negrita y en una frase ("**El propietario de la unidad.**"),
      y recién después la explicación.
    - **Cada afirmación con el artículo puntual linkeado** a la fuente oficial, no un link genérico a la ley al
      principio. Esa nota tiene 12; la media del blog, 5.
    - **Un desmentido de una creencia del nicho** al abrir, en una frase citable ("no es el monto, es la decisión
      de la asamblea"). Si la nota no corrige nada de lo que dice la competencia, buscar el ángulo antes de escribir.
    - **Al menos una tabla de casos con veredicto** ("Situación → ¿Es X?" con Sí/No por fila), además de las
      tablas de datos.

    Se evalúa a fines de noviembre con GA4 (sesiones de AI Assistant por landing page) y Bing Webmaster Tools
    (AI Performance → Pages): si las notas nuevas no suman citas, se revisa la regla.

---

## Clusters

| Cluster | Pilar | Estado |
|---|---|---|
| Expensas | `/blog/expensas-consorcio-que-son-como-se-liquidan` | ✅ publicado |
| Administrador y normativa | `/blog/ley-941-obligaciones-administrador-consorcios` | ✅ publicado |
| Asambleas y consejo | `/blog/asamblea-de-consorcio-quorum-y-mayorias` | ✅ publicado |
| Personal del edificio | `/escala-salarial-encargados-de-edificio` (página viva) | ⬜ ítem 1 |
| Obligaciones del edificio en CABA | `/blog/ley-257-caba-fachadas-y-balcones` | ✅ publicado |
| Propiedad horizontal | `/blog/propiedad-horizontal-que-es-como-funciona` | ✅ publicado |
| Local / money pages | `/servicios` | track aparte, ver abajo |

---

## Prioridad medida (2026-08-24)

Hasta hoy la cola se priorizaba por inspección manual de SERPs. El 2026-08-24 se midió
volumen real con DataForSEO (Argentina, mensual) y **la mitad de la cola quedó en duda**.

**Regla nueva y no negociable: no se escribe una nota sin chequear el volumen de su keyword
objetivo.** Varios ítems de abajo apuntan a keywords de 0 a 30 búsquedas/mes. Que Google Ads
reporte 0 no significa cero tráfico (es "bajo el umbral de reporte", y esas notas igual traen
impresiones en GSC), pero sí significa que no pueden ir antes que un tema de 1.000+.

### Lo que hay que hacer, en orden

1. **Ampliar el pilar de expensas** (`expensas-consorcio-que-son-como-se-liquidan`). El cluster
   definicional suma **~16.600 búsquedas/mes con dificultad 0**: "expensas" 4.400, "que es
   expensas" 2.400, "que son expensas" 2.400, "qué son las expensas" 2.400, "que son las
   expensas" 1.900, "qué son expensas" 1.900, "expensas que son" 1.000, "que significa
   expensas" 210. El pilar está en **pos 21-28 con 1.233 palabras, el post más corto del
   sitio**, y hasta Liga del Consorcista está solo en pos 13-17. Es la acción de mejor retorno
   de todo el proyecto, por lejos.
2. **Cubrir "propiedad horizontal"** (1.600-1.900/mes). Hueco total: no hay nada del sitio
   apuntando ahí. Sumar también "reglamento de propiedad horizontal" (320).
3. **GBP** (no es contenido, es de Nico). Tres pruebas independientes el 2026-08-24: la SERP
   comercial principal tiene local_pack, "campana 4710" (nuestra propia dirección) rankea a
   pos 14,8, y ningún competidor del nicho tiene backlinks reales, así que lo que nos separa
   de ellos es entidad local, no autoridad de links.
4. Después, en este orden (fijado el 2026-09-04): consejo de propietarios (260/mes, nuestro
   comprador, fuentes ya verificadas), registro público de administradores (320/mes), ascensores
   CABA (110/mes, CPC $1,35, requiere verificar la normativa local), limpieza de tanques (30/mes
   pero **CPC $8,75**, el más alto del nicho, y es la query donde Ramos rankea #1).

### Lo que baja de prioridad, con el motivo

- **Ítem 1, escala salarial (era "máximo volumen del nicho"): BAJA.** Dos problemas. El slug
  apunta a "escala salarial encargados de edificio" = **320/mes**, cuando "escala salarial
  suterh" es 2.400 y "suterh" solo es 14.800. Pero lo decisivo: **la SERP de "escala salarial
  suterh" son 11 de 12 resultados de `suterh.org.ar`**. El sindicato la tiene monopolizada y
  no entra nadie. El doc 07 del vault suponía lo contrario. **La planilla de Gabriel dejó de
  ser el desbloqueo más valioso del plan.**
- **Landings por barrio: siguen, pero como jugada de conversión, no de clicks.** "administracion
  de consorcios villa devoto" y "villa del parque" dan **0** en Ads; Caballito 30, Belgrano 30,
  Palermo 20. Ojo con la ironía: el orden del doc 07 (los barrios que rodean la oficina) apunta
  justo a los de menos volumen. No sacarle presupuesto al contenido.
- **La página `/servicios/administracion-de-consorcios`: NO hacerla.** Ver el track de money
  pages más abajo.

## Medición del 2026-09-09 (DataForSEO, cuenta propia, costó $0,098 de $1)

Segunda medición del nicho. La primera (24-08) cubrió el núcleo comercial y el cluster de
expensas; esta cubrió **los ítems de la cola que nunca se habían medido** más dos SERPs en vivo.

### Lo que cambia la cola

- **Fachadas (ítem 10) es el mejor tema sin escribir:** 240/mes sumando variantes y con los CPC
  más altos del nicho después de los tanques ($1,48 a $1,77). Un consorcio que busca eso tiene
  que contratar a alguien. Sube al segundo puesto, detrás del 8.
- **Cuatro ítems eran humo y se archivaron:** obras y mayorías (19), matafuegos (22), traspaso de
  cuenta bancaria (23) y licencia del encargado (24). Volumen 0 a 10 en todas sus variantes.
  Escribirlas habría sido un mes de trabajo para nadie.
- **El cluster del consejo de propietarios es más grande de lo que decía la cola:** 410/mes, no
  260. Suma "consejo de administracion consorcio" (110) y "funciones del consejo de propietarios"
  (40). La nota del ítem 9 ya está publicada, pero **no usa la formulación "consejo de
  administración" en ningún H2**, y ese es el 27% del cluster. Vale una edición chica.
- **Keyword comercial nueva que no estaba en el radar: "administracion de edificios" 170/mes,
  competencia HIGH, CPC $1,51.** Es el CPC más alto de todo el núcleo comercial (el resto está en
  $0,58 a $0,78). Con su variante CABA (40) suma 210/mes de intención de contratar. **Hay que
  sumarla a Ads y evaluar cubrirla en `/servicios`.**
- **"administradores de consorcios caba" (plural) da 390/mes**, CPC $0,78. Es distinta de
  "administrador de consorcios caba" (720) que ya teníamos. Sumar la variante plural en Ads.
- Confirmado que **Villa Pueyrredón da 0**, igual que Devoto y Villa del Parque. La landing sigue
  teniendo sentido como jugada de conversión, no de tráfico.

### ⚠️ Veredicto del cluster definicional de expensas: la tesis se cae

Era la apuesta principal del proyecto desde el 24-08 ("~16.600 búsquedas/mes con dificultad 0").
Se amplió el pilar el 24-08 y **desde entonces cayó de posición 21-28 a 44**, con 0 clicks.
La SERP en vivo de "que son las expensas" explica por qué, y no es falta de profundidad:

1. **Hay AI Overview.** En una query definicional, el bloque de IA responde la pregunta arriba de
   todo y se come el click. La dificultad nominal 0 no mide eso.
2. **El top 10 es autoridad pura, no contenido del nicho:** Zonaprop #1, vivienda.buenosaires.gob.ar
   #2, CAPHAI #3, argentina.gob.ar #4, Facebook #5, Instagram #7, Mercado Libre #14, Naranja X #13,
   la Defensoría #12 y hasta la RAE #17. Administraciones reales solo Ramos (#10) y Monclair (#8).

Contra eso no se gana con una nota mejor escrita. **Dejar de invertir en ampliar el cluster
definicional.** Las notas ya publicadas se quedan como están (traen impresiones y sostienen el
cluster interno), pero no se escriben más notas apuntadas a "qué es / qué son" y no se vuelve a
ampliar el pilar. El presupuesto de contenido va a las queries con CPC, que son las que tienen
intención de contratar: fachadas, ascensores, tanques, seguros.

### La SERP comercial confirma el GBP como crítico #1, ahora con números

La SERP de "administracion de consorcios caba" (720/mes) tiene **local pack de 3, y los tres
perfiles tienen rating 5 con 23, 58 y 35 reseñas**. Ese bloque se lleva el click comercial y
nosotros no estamos porque la ficha no está verificada.

Y una corrección importante al análisis del 24-08: **la variante CABA sí es una SERP comercial**,
a diferencia de la head pelada. En el top 20 hay **ocho administraciones reales** (Ramos #5,
Saettone #9, ADSR #10, ELES #11, Fromo #14, DOMUS #15, Vitró #17, Consorcios de Buenos Aires #20).
Nosotros no aparecemos. O sea que es atacable orgánicamente, no solo con Ads. Sigue habiendo ruido
de cursos (CAPHAI #6, Liga #12, Facebook #16, Instagram #19), que es justo lo que bloquean las
negativas del plan de Ads.

---

## Medición del 2026-09-23 (DataForSEO, 171 keywords + 2 SERP, costó $0,098; acumulado $0,196 de $1)

Vocabulario para las landings por barrio y para el sitio entero (Google Ads, Argentina, es):

| Keyword | Vol/mes | Comp. | CPC |
|---|---|---|---|
| **administradora de consorcios** / administradoras de consorcios | **4.400** | MEDIUM | $0,54 |
| administracion de consorcios caba | 720 | MEDIUM | $0,62 |
| administracion de consorcios cerca de mi | 260 | MEDIUM | $0,19 |
| sueldo encargado de edificio 2026 | 90 | LOW | $0,01 |
| administracion de consorcios zona norte | 50 | HIGH | $0,48 |
| administracion de consorcios caballito (= "en caballito") | 30 | HIGH | $0,92 |
| administracion de consorcios belgrano (= "en belgrano") | 30 | HIGH | $0,34 |
| auditoria de consorcio | 30 | HIGH | $0,27 |
| administracion de consorcios palermo | 20 | HIGH | $1,48 |
| administracion de consorcios recoleta / villa urquiza / capital federal | 20 | | |
| administracion de consorcios zona belgrano · almagro · flores · nuñez · zona oeste | 10 | | |

- **El hallazgo grande no es de barrios: "administradora de consorcios" tiene 4.400/mes**, seis veces la head
  comercial que veníamos midiendo ("administracion de consorcios caba", 720). **Resuelto el 2026-09-23 con la SERP
  en vivo:** Google la trata como sinónimo de "administración de consorcios" (local pack + 13 administraciones en el
  top 20, casi todas tituladas "Administración de Consorcios", más registros oficiales y Liga). Sus variantes
  geográficas ("administradora de consorcios caba", "en caba", "capital federal", "cerca de mi") dan **0**, o sea
  que los 4.400 son nacionales. Por eso **no se tocó el title de la home** (es la página con mejor CTR y Google ya
  hace el mapeo) y la palabra se sumó donde suma CTR sin riesgo: meta description de la home, title y
  description de `/servicios`, y una mención en el cuerpo de Caballito y Belgrano. Lateral: "administradora de
  edificios" da **260/mes** (MEDIUM, CPC $0,69).
- **"administracion de consorcios cerca de mi" (260/mes)** es una query de GBP puro: refuerza que la ficha de
  Google Business Profile sigue siendo el crítico #1.
- Las variantes por barrio distintas de "administracion de consorcios {barrio}" dan todas 0 ("administrador de
  consorcios caballito", "consorcios belgrano", "expensas caballito", "belgrano r", etc.): la landing tiene que
  llevar la formulación exacta en title y H1, que es lo que ya hacen las cinco.
- **SERP "administracion de consorcios caballito"**: hay local pack (3 administraciones chicas) y el orgánico lo
  encabeza Ramos con su plantilla "en Caballito 2026", seguido de Páginas Amarillas, Instagram, Facebook, dos
  directorios (doorway y licuo), ADSR, Saettone, Fromo, ELES en #17. **SERP "administracion de consorcios
  belgrano"**: local pack, AGVSA #1, el portal barrial mibelgrano.com.ar #2 y #16, Ramos #3 ("Belgrano 2026"),
  Zabala, Admelian, Saettone, Focus, Facebook. En las dos, ninguna página con contenido local real: se gana con
  lo mismo que en Devoto (contenido propio + entidad local + GBP), pero contra más competidores que en el oeste.
- Los dumps completos quedaron en `dfs-dumps/` (gitignoreado). Runner: `~/.claude/tools/dataforseo/dfs.mjs`.

## Medición del 2026-09-24 (Google Trends vía DataForSEO, 2 consultas, costó $0,022; acumulado $0,31 de $1)

Trends da interés **relativo** (0-100, el pico del set vale 100), no volumen. Sirve para estacionalidad,
tendencia interanual y queries en subida; el volumen sigue saliendo de Google Ads. Comandos del runner:
`trends "kw1,kw2" [time_range] [location_code]` y `season [patrón]` (volumen mensual de los dumps, gratis).

- **Corrige la medición del 23-09: "administradora de consorcios" casi no existe en Trends** (interés medio ~0
  contra 5,3 de "administracion de consorcios", 5 años, Argentina). Google Ads les da el mismo 4.400/mes a las
  dos porque agrupa variantes cercanas: el número es del cluster, no de "administradora" sola. El cambio de
  `494ffa4` queda (es sinónimo y no hace daño), pero no hay 4.400 búsquedas nuevas por capturar.
- **Estacionalidad de "administracion de consorcios"** (índice 100 = media de 5 años):

  | ene | feb | mar | abr | may | jun | jul | ago | sep | oct | nov | dic |
  |---|---|---|---|---|---|---|---|---|---|---|---|
  | 88 | 93 | 110 | **126** | 109 | 90 | 111 | **126** | 108 | 97 | 79 | **62** |

  Picos en abril y agosto, piso en noviembre-diciembre. **Las landings y notas fuertes conviene publicarlas antes
  de marzo-abril y de julio-agosto**, para que estén indexadas cuando sube la demanda. CABA concentra el interés
  (100 contra 23 de provincia de Buenos Aires).
- "expensas" es estable todo el año (88-112) y viene +10% interanual: el cluster de expensas no depende del
  calendario.
- Top queries de "administracion de consorcios" (12 meses): "curso …" #1 y #2, "… caba" #3. Confirma que la head
  pelada es formativa y que la comercial es la variante CABA.

## Medición del 2026-10-05 (DataForSEO, 37 keywords + 2 SERP, costó $0,098; acumulado $0,50 de $1)

Para el ítem 12 (fondo de reserva). Google Ads, Argentina, es; más GSC por API.

| Keyword | Vol/mes | Comp. |
|---|---|---|
| fondo de reserva (pelada, SERP no es PH, ver abajo) | 140 | LOW |
| **fondo de reserva consorcio** | **50** | LOW |
| fondo de reserva expensas | 30 | LOW |
| que es el fondo de reserva / que es fondo de reserva | 30 + 30 | LOW |
| como se calcula el fondo de reserva · fondo de reserva porcentaje · cuanto es el fondo de reserva · fondo de reserva propiedad horizontal · fondo de reserva edificio · fondo de reserva inquilino · fondo de reserva codigo civil · para que sirve el fondo de reserva | 10 c/u | |
| quien paga / inquilino o propietario · se devuelve / al vender · contabilizacion · es obligatorio · ley 941 · caba · consejo · plazo fijo · alquiler y el resto de las 37 variantes | 0 | |

- Ninguna variante tiene CPC: es query informativa, no comercial. Ya estaba medida en 100/mes el 09-09; con las variantes "que es" suma ~140.
- **SERP "fondo de reserva consorcio"**: AI Overview (cita a adminprop, adminiamanager y Ramos con el art. 2046), PAA "¿Es obligatorio tener un fondo de reserva?" y "¿Cuándo se puede usar el fondo de reserva?", y en el top 20 argentina.gob.ar #2, **Reddit #4 ("Pagar fondo de reserva siendo inquilino")**, vivienda.buenosaires.gob.ar, Instagram x2, adminiamanager x2, CAPHAI, Liga, legaltica, fixros y administracionmandia. Contenido débil y genérico: atacable. Por el Reddit se sumó el H2 del inquilino aunque su volumen da 10.
- **SERP "fondo de reserva" pelada**: AI Overview genérico y el top 20 es Seguridad Social de España, pensiones de Chile, Ecuador. No es nuestra query: el title apunta a "fondo de reserva del consorcio".
- **GSC (90 días): 0 impresiones** en cualquier query con "reserva". No había canibalización con la nota del consejo.
- GSC 28 días de `como-denunciar-a-un-administrador-de-consorcio`: 701 impresiones, 7 clicks (1,0% CTR), pos 8,2. Top query "listado de administradores de consorcio denunciados" (45 impr, pos 9,4, 0 clicks), después "donde denunciar a un administrador de consorcio en caba" (21) y "denuncia digital a administradores de consorcio" (17). Se reescribieron title y description el 05-10 para nombrar el listado; **medir el CTR a fines de octubre**.

## Cola

> **Para la rutina automática y para quien retome esto:** el orden de las filas ES la prioridad.
> Se toma el primer ítem en `⬜` cuya columna Notas no diga **Bloqueada**. Los números son IDs
> estables, no orden: si algo cambia de prioridad se mueve la fila, no se renumera.
> **Próximo a escribir: 33 y después 34.** El 26 y el 35 se publicaron el 2026-12-30. Criterio nuevo tras el core update de Google de noviembre 2026 (10 al 24-11; el sitio pasó de posición media ~9 a ~20): de las 4 piezas por mes, **2 son notas nuevas con volumen medido ≥250/mes y 2 son refuerzos de notas que perdieron posiciones** (filas 36 a 40 son la primera tanda, hecha el 2026-12-15). No se escriben notas con volumen 0. Lectura anterior: El 20 (libro de actas y libros obligatorios) se publicó el 2026-12-07 (corrida del mismo día, que no pudo abrir fuentes oficiales; reescrita local con el CCyC y la Ley 941 leídos del texto oficial). El 17 (cómo leer una liquidación de expensas) quedó escrito el 2026-12-01 (corrida del 30-11, que no pudo abrir fuentes oficiales ni pushear; reescrita local con la Ley 941 y el CCyC leídos del texto oficial). El 15 (aguinaldo y vacaciones del encargado) se publica aparte, por fuera de esta corrida. No hay un ítem siguiente priorizado hasta que Nico lo fije. Con el 32 (ruidos molestos) se había completado la serie aprobada el 2026-10-28. Orden aprobado por Nico el 2026-10-28 con la investigación de competidores: 28 y 29 (mejoras de honorarios y de cambiar/remoción, ya hechas), 30 (hub de certificaciones), 21 (tanques, Ley 6040), 31 (reglamento de copropiedad) y 32 (ruidos molestos). Retiro de escombros (26) y la edición de alquiler (27) quedan detrás. Orden fijado el 2026-09-09 con la medición de DataForSEO; el 2026-10-05 y el 2026-10-28 se reordenaron las filas. El 32 (ruidos molestos) quedó escrito el 2026-11-24 (corrida del 23-11, reescrita local con el CCyC, el Código Contravencional y la Ley 1540 leídos del texto oficial), el 31 (reglamento de copropiedad) se publicó el 2026-11-19 (corrida del 16-11, reescrita local con el CCyC y la Ley 941 leídos del texto oficial), el 21 (tanques, Ley 6040) se publicó el 2026-11-12 (corrida del 09-11, reescrita local con la Ley 6040 leída del texto oficial), el 30 (hub de certificaciones) el 2026-11-02, el 7 (certificado de deuda de expensas) el 2026-10-28, el 13 (asamblea autoconvocada y judicial) el 2026-10-19, el 14 (seguro integral) el 2026-10-12, el 12 (fondo de reserva) el 2026-10-05, el 16 (ascensores) el 2026-09-28, el 10 (pilar de Obligaciones CABA) el 2026-09-23, el 8 el 2026-09-17 y el 9 el 2026-09-09. **Los ítems 19, 22, 23 y 24 se archivaron: volumen medido 0 a 10 en todas sus variantes.**


| # | Estado | Slug | Keyword objetivo | Cluster | Notas |
|---|---|---|---|---|---|
| 1 | ⬜ | `escala-salarial-encargados-de-edificio` (página, no post) | escala salarial encargados de edificio | Personal | ⬇️ **BAJADA DE PRIORIDAD (2026-08-24, dato medido).** El slug apunta a una keyword de **320/mes**; las grandes son "escala salarial suterh" (2.400) y "suterh" (14.800). Pero **la SERP de "escala salarial suterh" son 11 de 12 resultados de `suterh.org.ar`**: el sindicato la monopoliza. Si algún día se hace, la página tiene que girar sobre SUTERH como entidad y apuntar a las variantes que el sindicato no responde ("sueldo encargado de edificio 2026" 70, "aguinaldo encargado de edificio" 10), que casi no tienen volumen. **Bloqueada:** sigue necesitando la planilla oficial FATERYH que Gabriel liquida cada mes, pero ya no es el desbloqueo más valioso del plan |
| 2 | ✅ | `quien-paga-las-expensas-propietario-o-inquilino` | quién paga las expensas inquilino o propietario | Expensas | Publicada 2026-08-03. Ángulo diferencial: el criterio del art. 1209 es "gasto habitual", NO "ordinarias vs extraordinarias" (lo dice el propio texto). Vigencia post-DNU 70/2023 tratada como discusión abierta, no zanjada |
| 3 | ✅ | `expensas-ordinarias-y-extraordinarias-diferencias` | expensas extraordinarias quién las paga | Expensas | Publicada 2026-08-03. Ángulo: lo que define a la extraordinaria es la **resolución de la asamblea** (art. 2048), no el monto. Diferencial CABA: Ley 941 art. 10 inc. j) (texto Ley 5.983) obliga a liquidarlas separadas, art. 15 inc. d) lo hace infracción y art. 16 fija la escala de sanciones. Sin jurisprudencia citada (no se verificó ningún fallo en fuente oficial) |
| 4 | ✅ | `deuda-de-expensas-y-juicio-ejecutivo` | no pagar expensas consecuencias | Expensas | Publicada 2026-08-10. Ángulo: por qué la vía ejecutiva es tan rápida (certificado del art. 2048 CCyC + art. 524 CPCCN), defensas taxativas del art. 544 CPCCN (las quejas de gestión NO son defensa), prescripción 2 años (art. 2562 inc. c), privilegio especial (art. 2582 inc. a), el comprador hereda la deuda (art. 2049). Citas verificadas contra Infoleg |
| 5 | ✅ | `honorarios-del-administrador-de-consorcio` | cuánto cobra un administrador de consorcio | Administrador | Publicada 2026-08-17. Ángulo: no hay arancel oficial — art. 14 Ley 941 ("sin ninguna otra entidad o cámara que los regule", modificación solo por asamblea y en acta), art. 9º (detallar en acta qué incluye el honorario y qué va aparte), art. 10 (recibo con CUIT/matrícula en la liquidación). Sin tarifas propias ni de mercado. Citas verificadas contra CEDOM |
| 6 | ✅ | `asamblea-de-consorcio-quorum-y-mayorias` | quórum asamblea consorcio | Asambleas | Publicada 2026-08-24. **Pilar del cluster.** Ángulo: el art. 2059 se titula "Convocatoria y quórum" y no fija ningún número (el quórum sale del reglamento); lo decisivo es el art. 2060, mayoría absoluta sobre la **totalidad** con doble exigencia (unidades + partes indivisas). Diferencial CABA: Ley 941 art. 9º obliga a convocar **bajo pena de nulidad** con lugar, día, temario y **horario de comienzo y finalización**, más copia del acta anterior. Además arts. 2058 inc. b) (5% de partes indivisas somete temas), 2061 (conformidad expresa del titular), 2062 (actas y cotejo de firmas), 2063 (asamblea judicial, 10% del total, mayoría simple de presentes), 2064 inc. a). Citas verificadas contra Infoleg y CEDOM |
| 25 | ✅ | `propiedad-horizontal-que-es-como-funciona` | propiedad horizontal | Propiedad horizontal | Publicada 2026-08-31 (fecha de su corrida; subida el 04-09). **Pilar del cluster nuevo.** Ángulo: el régimen artículo por artículo (CCyC 2037-2045, 2056-2057, 2058, 2064-2066, 2068-2069) con la lectura contable: los incisos f) y g) del art. 2056 (parte indivisa vs. proporción de expensas, que pueden no coincidir) más la eximición parcial del art. 2049 son la base de cada liquidación; el consorcio es persona jurídica (art. 2044) con CUIT y cuenta propia; en CABA el administrador voluntario también debe inscribirse (Ley 941 arts. 2º y 3º). Cubre "reglamento de propiedad horizontal" (320/mes) como sección. Ley 13.512 derogada por art. 3º inc. a) Ley 26.994. Todas las citas leídas del texto oficial. **Ojo:** la rutina del 31-08 NO escribió esta nota sino la 7 (su contenedor tiene la cola vieja, no hace fetch de origin) |
| 9 | ✅ | `funciones-del-consejo-de-propietarios` | consejo de propietarios | Asambleas | Publicada 2026-09-07 (fecha de su corrida; subida el 09-09). Público = nuestro comprador real. **Vol medido: 260/mes.** Ángulo: las 4 atribuciones del art. 2064 en cuadro + el límite expreso del último párrafo (no sustituye al administrador); el inciso b (control económico y financiero) traducido a un cruce mensual de 5 puntos apoyado en Ley 941 arts. 9º y 10; certificado de deuda aprobado por el consejo = título ejecutivo (art. 2048); fondo de reserva visto desde 2064 inc. c y 2067 inc. d; entrega de libros AL CONSEJO en 15 días hábiles (2067 inc. j) y vacancia con 30 días para convocar (2064 inc. d) cruzada con la inscripción obligatoria de la Ley 941 arts. 2º y 3º. Dato verificado: **la Ley 941 no menciona al consejo ni una vez.** Todas las citas leídas del texto oficial. **Editada el 2026-09-17:** se sumó el H2 "¿Es lo mismo el consejo de administración que el consejo de propietarios?", que es la formulación con la que se busca el 27% del cluster (110 de 410/mes) y que la nota no usaba en ningún encabezado |
| 8 | ✅ | `como-verificar-la-matricula-rpa-de-tu-administrador` | **registro publico de administradores de consorcios** | Administrador | Publicada 2026-09-17 (escrita en la corrida del 14-09, reescrita local con las citas verificadas). **Vol medido: 320/mes.** El slug quedó como estaba pero el H1, el title y todo el cuerpo se reenfocaron sobre el Registro, no sobre el verbo "verificar" (esa variante da 0). Ángulo: el RPA no es una lista binaria sino un legajo público que por el art. 7º incluye **las sanciones de los últimos dos años**, y el art. 20 obliga a que consten ahí hasta dos años después de impuestas. Suma el certificado de acreditación del art. 6º (vale 30 días, lista sanciones y hay que exigirlo en la asamblea que designa, con el art. 15 inc. e) como sanción por no presentarlo), los 120 hs de capacitación + 10 hs de revalidación anual del art. 4º, los impedimentos del art. 5º, la DDJJ anual del art. 12, la escala del art. 16 (300 a 20.000 unidades fijas) y el Capítulo VI de la Aplicación Oficial (arts. 23, 27 y 29). Dato diferencial: **el administrador voluntario gratuito también tiene que inscribirse** (arts. 2º y 3º) y para él no estar inscripto es la única infracción posible (art. 15 inc. a). Todas las citas leídas del texto de CEDOM |
| 10 | ✅ | `ley-257-caba-fachadas-y-balcones` | **conservacion de fachadas caba** | Obligaciones CABA | Publicada 2026-09-23 (escrita en la corrida del 21-09, reescrita local con las citas leídas del texto oficial). **Pilar del cluster. Vol medido: 240/mes** entre "conservacion de fachadas caba" 110 (CPC $1,62), "ley 257 caba" 90 ($1,48) y "ley de fachadas caba" 40 ($1,77). **Hallazgo que cambió el encuadre: la Ley 257 fue ABROGADA por el art. 119 de la Ley 6438 (BOCBA 6194, 17/08/2021)**; antes la había reescrito la Ley 6116 (BOCBA 5534, 10/01/2019). El régimen vive hoy en el **art. 5.1.2 del Código de la Edificación** (CEDOM, Título 5): definición amplia de fachada (frente, contrafrente y laterales al espacio público), lista no taxativa de elementos, certificación técnica "única e improrrogable" con periodicidad por antigüedad (15-25 años cada 15 · 25-35 cada 12 · 35-45 cada 10 · 45-55 cada 9 · 55-70 cada 5 · +70 cada 4), eximidos PB ≤4 m y vivienda 4-9 m retirada 3 m (salvo salientes), profesionales con título y matrícula (CPAU/CPIC/CPII según el trámite del GCBA, portal instalaciones.agcontrol.gob.ar, certificado con QR, gratuito por Ley Tarifaria). Multa: Ley 451 art. **2.2.14.1** (la Ley 6116 lo llamó 2.1.14 bis por error, según nota del texto ordenado del MPF): 1.000 a 5.500 UF y/o inhabilitación/clausura; genérica 2.2.14: 50 a 5.500; estética urbana 2.2.16: 1.400 a 6.800 + remoción. UF = medio litro de nafta premium (art. 19). Ángulo contable: fachada y estructura de balcones son partes necesariamente comunes (CCyC 2041 incs. d e i); informe y reparaciones = ordinarias (2048), obra grande = extraordinaria por asamblea; reparar no es mejora (no aplica 2051); la certificación es deber del administrador (2067 inc. c + Ley 941 art. 9º) y el consejo controla (2064 b y c). Todas las citas leídas del texto oficial |
| 11 | ✅ | `como-denunciar-a-un-administrador-de-consorcio` | **denunciar administrador de consorcio** | Administrador | Publicada 2026-09-24. **Keyword corregida con volumen medido:** "administrador no rinde cuentas" y todas sus variantes dan 0; "denunciar/denuncia administrador de consorcio" 260/mes y "listado de administradores de consorcio denunciados" **480/mes** (LOW, CPC $0,65). La PAA "¿Dónde denunciar al administrador de consorcio en CABA?" sale en dos SERP comerciales. Ángulo: la denuncia sanciona pero no recupera (dos carriles), aprobación tácita de la rendición a los 30 días (CCyC 862-863), trámite oficial completo y "no hay listado de denunciados, sí de sancionados" (Ley 941 arts. 6º, 7º y 20 + buscador con disposición). |
| 16 | ✅ | `mantenimiento-obligatorio-de-ascensores-en-caba` | mantenimiento de ascensores caba | Obligaciones CABA | Conservador matriculado + libro de ascensores. **Vol medido: 110/mes, competencia HIGH, CPC $1,35.** Sube bastante: es el mejor de los ítems de obligaciones |
| 12 | ✅ | `fondo-de-reserva-del-consorcio` | **fondo de reserva consorcio** | Expensas | Publicada 2026-10-05 (la rutina del 05-10 la escribió pero no pudo pushear; reescrita local desde el spec de su log). **Vol medido 2026-10-05: ~140/mes del cluster PH** ("fondo de reserva consorcio" 50, "fondo de reserva expensas" 30, "que es el fondo de reserva" 30, "que es fondo de reserva" 30) + long-tail de 10 ("como se calcula", "porcentaje", "cuanto es", "inquilino", "codigo civil", "para que sirve"); "fondo de reserva" pelado da 140 pero su SERP es de pensiones España/Chile, no es nuestra. Ángulo: no es un porcentaje, es una provisión (inventario de partes comunes + costo de hoy + vida útil restante); el CCyC menciona el fondo de PH en solo tres artículos (2046 inc. d "si lo hay", 2064 inc. c, 2067 inc. d) y ninguno fija porcentaje; **la Ley 941 no lo menciona ni una vez**. Contabilización con Ley 941 arts. 9º inc. h (cuenta a nombre del consorcio) y 10 incs. c, i, j; rendición 2067 inc. e; tabla de casos "¿corresponde usar el fondo?"; los tres errores (tapar la mora sin reponerlo, mezclarlo con la caja, porcentaje fijo); inquilino con 1209 (texto Ley 27.551, abrogada por DNU 70/2023). Lo legal de la autorización queda en la nota del consejo. Todas las citas leídas del texto oficial |
| 14 | ✅ | `seguros-obligatorios-de-un-consorcio` | **seguro integral de consorcio** | Obligaciones CABA | Integral + ART + ascensores. **Vol medido 2026-09-09: 90/mes** con CPC comercial: "seguro integral de consorcio" 50 (MEDIUM, **$0,82**), "seguro de consorcio" 40 (MEDIUM, **$1,63**), "seguro obligatorio consorcio" 10. **Keyword objetivo corregida** a "seguro integral", que es como lo nombra el art. 2067 inc. h) del CCyC. "poliza de consorcio" da 0 |
| 13 | ✅ | `asamblea-autoconvocada-y-asamblea-judicial` | asamblea autoconvocada consorcio | Asambleas | CCyC art. 2059 / 2063. **Vol medido 2026-09-09: 60/mes** ("autoconvocatoria asamblea consorcio" 40, "asamblea autoconvocada consorcio" 20, "asamblea judicial consorcio" 20). Ya cubierto de costado en el pilar de asambleas y en la nota del consejo: verificar canibalización antes de escribir |
| 7 | ✅ | `certificado-de-deuda-de-expensas-para-escriturar` | certificado de deuda de expensas | Expensas | Publicada 2026-10-28 (la rutina del 26-10 la escribió pero no pudo pushear; reescrita local desde el spec). **Vol medido: 30/mes.** Ángulo: dos documentos con el mismo nombre. El de escriturar es el del **art. 2067 inc. l** CCyC (a pedido de parte interesada, **3 días hábiles**, deudas y créditos del consorcio por todo concepto + reclamos administrativos o judiciales + seguros vigentes; en Infoleg el inciso figura como "I)"); el del juicio es el del **art. 2048** último párrafo (título ejecutivo, aprobado por el consejo si existe). Deuda anterior: 2049 (devengadas antes de la adquisición; la enajenación no libera al vendedor), 1937 como regla general con la combinación con 2049 derivada a abogado, 2050 (poseedor con boleto). **La Ley 941 no menciona este certificado ni fija plazo**; sí art. 9º (libre acceso a la documentación; trámites fuera del honorario detallados en acta) y art. 10 (juicios y seguros en la liquidación). Retención del precio: ninguna norma la impone, se pacta (art. 958). Tabla de casos con veredicto. Sin aranceles ni jurisprudencia. Todas las citas leídas del texto oficial |
| 28 | ✅ | (mejora de nota existente) `honorarios-del-administrador-de-consorcio` | **honorarios administradores** | Administrador | Editada 2026-10-28. **Vol medido 2026-10-28:** "honorarios administradores" 590/mes (CPC $0,62, intención comercial), "administracion de consorcios honorarios" 170, "cuanto cobra un administrador de consorcio" 90. SERP: tablas de CAPHAI (#1) y AIERH (#2), Ramos #5 con "Tablas de honorarios"; nosotros fuera del top 30. Title nuevo con "tabla de honorarios"; H2 sobre las tablas de las cámaras (estructura por clases y unidades, lista de aranceles aparte, "sugerida" por la entidad) cruzada con Ley 941 arts. 14 y 9º inc. r, tabla de casos con veredicto y H2 "¿Cómo comparar dos propuestas de administración?" con checklist de extras. Sin montos. Citas leídas de CEDOM y de las páginas de las cámaras |
| 29 | ✅ | (mejora de nota existente) `como-cambiar-de-administrador-de-consorcio` | **remoción del administrador de consorcio** | Administrador | Editada 2026-10-28. Cluster "remoción del administrador de consorcio nuevo código civil" ~70+50 más cola de 10-20 (renuncia, mandato, destituir); SERP con AI Overview y Liga del Consorcista en #1, #2 y #5. Title conserva "cambiar de administrador" (lo que trae en GSC) y suma "remoción". H2 nuevos: remoción antes del vencimiento (Ley 941 art. 13 + CCyC 2066; justa causa vía 2065 y 1331 planteada como discusión, sin dictaminar), duración del mandato (un año en CABA, el CCyC no fija plazo), renuncia (2067 inc. j, 1329 inc. d, 1332, 2064 inc. d, Ley 941 art. 30) y entrega con Ley 941 art. 9º inc. k (aportes del personal, prohibición de retener). Tabla de casos con veredicto. Citas leídas de Infoleg y CEDOM |
| 30 | ✅ | `certificaciones-obligatorias-de-un-edificio-en-caba` | **conservacion y mantenimiento edilicio** | Obligaciones CABA | **Nota hub nueva (aprobada 2026-10-28).** Calendario anual de certificaciones y controles obligatorios de un edificio en CABA; enlaza fachadas (10), ascensores (16), seguros (14) y tanques (21). **Vol medido 2026-10-28: 260/mes, CPC $2,05**; Ramos en #19. Verificar cada periodicidad en la norma oficial antes de escribir (CE, Ley 6040, etc.): sin norma leída, el ítem va sin plazo |
| 21 | ✅ | `tanques-de-agua-limpieza-obligatoria-caba` | limpieza de tanques caba | Obligaciones CABA | Periodicidad + certificado. La norma es la **Ley 6040**, citarla. **Vol medido: 30/mes pero CPC $8,75, el más alto de todo el nicho** (intención comercial altísima), y es la query donde Ramos rankea #1 con 6 backlinks de spam: se gana con contenido. **Remedición 2026-10-28 (DataForSEO Labs): 170/mes, CPC $4,07.** Va después del hub (30) y se enlaza desde él. **Publicada 2026-11-12** (fechada 09-11, la corrida que le correspondía): Ley 6040 leída del texto oficial (CEDOM), enlazada desde el hub (30) |
| 31 | ✅ | `reglamento-de-copropiedad` | reglamento de copropiedad | Propiedad horizontal | **~1.000/mes** (dato del 2026-10-28). **Publicada 2026-11-19** (fechada 16-11, la corrida que le correspondía; reescrita local desde su spec). Ángulo para no canibalizar el pilar: la frontera entre lo que el CCyC delega en el reglamento (2056, 2059, 2049, 2047 a, 2040/2043, 2067 e, 2068) y lo que se reserva (2037, 1884, 2041, 2049, 2061, 2052, 2066, 2064), la capa CABA (Ley 941 arts. 9º, 13 y 14), la modificación (2057 dos tercios de la totalidad, 2059 orden del día, 2061, 2052/2053; 2056 inc. o vs 2057 planteado como pregunta abierta, sin dictaminar), escritura e inscripción (2038, 2053), qué no requiere reforma (2066, 2064, 2046 a) y qué mirar primero. Tabla de casos con veredicto. Enlazada desde la sección del reglamento del pilar. Todas las citas leídas del texto oficial (Infoleg y CEDOM) |
| 32 | ✅ | `ruidos-molestos-en-un-consorcio` | ruidos molestos | Propiedad horizontal | **880 + 480/mes** entre variantes (dato del 2026-10-28). Fechada 23-11 (la corrida de ese día no pudo pushear ni abrir fuentes oficiales; reescrita local). Ángulo: no hay horario legal de silencio en el CCyC ni en el Código Contravencional; el estándar es la normal tolerancia (2047 b, propietarios y ocupantes), reglamento interno (2046 a, 2047 a, 2056 h), quién reclama a quién (2065, 2067 b/c/m, 2064 sin facultad de sancionar), acción de cese (2069, desalojo del ocupante por reiteración), 1973 como regla general de inmisiones, Código Contravencional art. 98 (sanciones en UF, instancia privada, art. 19, UF art. 29, prescripción art. 42) y Ley 1540 (art. 14 períodos diurno/nocturno, art. 27 obras, arts. 3º y 6º) sin dar decibeles. Tablas de casos con veredicto y de quién reclama a quién. Enlazada desde la sección de prohibiciones (2047) del pilar. Todas las citas leídas del texto oficial (Infoleg y CEDOM) |
| 15 | ✅ | `aguinaldo-y-vacaciones-del-encargado-de-edificio` | aguinaldo encargado de edificio | Personal | Publicada 2026-12-01, antes de la segunda cuota (vence el 18-12). Ángulo: el aguinaldo no es "medio básico" sino el 50% de la mayor remuneración mensual del semestre por todo concepto (LCT art. 122, Decreto 1078/84), y no es expensa extraordinaria. Vacaciones en días hábiles por estatuto (Ley 12.981 art. 3º inc. d, CCT 589/10 art. 12 inc. c), aviso 30 vs 45 días (LCT art. 154 texto Ley 27.802 vs CCT), suplente a cargo del consorcio, control del consejo con Ley 941 art. 10 inc. d. Sin importes ni escalas. Pendiente de revisión de Gabriel: vigencia de la bonificación anual del 20% (CCT art. 15 inc. 7, t.o. 2016) y del aviso de 45 días |
| 17 | ✅ | `como-leer-una-liquidacion-de-expensas` | liquidacion de expensas | Expensas | **70/mes (MEDIUM, CPC $0,87)**; "como leer una liquidacion de expensas" da 0. Fechada 2026-12-01 (la corrida del 30-11 no pudo abrir fuentes oficiales ni pushear; reescrita local). Ángulo para no canibalizar el pilar: no explica qué son ni cómo se calculan, enseña a leerla en orden invertido (el total es lo último): siete pasos (encabezado, activo o pasivo total, banco, ingresos y mora, egresos, extraordinarias y fondo, porcentual de la unidad) más qué hacer si no cierra. Ley 941 art. 10 incs. a) a k) en tabla inciso por inciso, art. 9º incs. f (acceso a la documentación), h (cuenta a nombre del consorcio), i (auditoría por asamblea), l (recibos) y r, art. 14, art. 15 incs. d e i, art. 16; CCyC 2046 c, 2048, 2049, 2056 f y g, 2064 b, 2067 d, e, i. Ejemplo de conciliación con números hipotéticos, sin montos reales. Tabla de casos con veredicto. Enlazada desde la sección de la liquidación del pilar. Todas las citas leídas del texto oficial (CEDOM e Infoleg) |
| 18 | 🗄️ | `intereses-por-mora-en-expensas` | intereses por mora expensas | Expensas | Qué es legítimo y qué es abusivo. **Vol medido: 0.** El doc 07 la había subido porque iProfesional gana con contenido genérico; el volumen no lo justifica. **ARCHIVADA 2026-12-15** (criterio nuevo: no escribir notas con volumen 0; la rutina del 07-12 ya la había salteado) |
| 19 | 🗄️ | `obras-en-el-edificio-que-mayorias-se-necesitan` | mayorías para obras en un consorcio | Asambleas | **ARCHIVADA 2026-09-09: volumen 0** en las tres variantes medidas ("mayorias para obras en un consorcio", "obras en el consorcio", "innovaciones consorcio"). El tema ya está cubierto en el pilar de asambleas (arts. 2051 a 2053). No escribir |
| 20 | ✅ | `libro-de-actas-y-libro-de-administracion` | libro de actas consorcio | Administrador | Rubricación y qué exige la Ley 941. **Vol medido 2026-09-09: 50/mes** ("libro de actas consorcio" 30, "libros obligatorios consorcio" 20). "rubrica de libros consorcio" da 0. **Publicada 2026-12-07** (la corrida de ese día no pudo abrir fuentes oficiales; reescrita local con el CCyC y las Leyes 941 y 6040 leídos del texto oficial). Ángulo: el acta es la prueba de la decisión, no el resumen de la reunión; arts. 2062 (lista de control del acta, constancia al pie ligada al 2060) y 2067 incs. i) y j); Ley 941 art. 9º incs. d, e, f, j, k, r, s y art. 14; "rubricado" no figura en el Código (2062/2067 dicen "en legal forma"), con 148 h, 320, 323 y 324 como estándar contable; libro perdido sin trámite previsto en la norma |
| 22 | 🗄️ | `matafuegos-y-habilitaciones-del-edificio` | matafuegos consorcio obligatorio | Obligaciones CABA | **ARCHIVADA 2026-09-09: volumen 0** en las tres variantes ("matafuegos consorcio", "matafuegos obligatorio edificio", "habilitacion matafuegos caba"). Si algún día se cubre, que sea como sección dentro de la nota de seguros o de obligaciones, no como nota propia |
| 23 | 🗄️ | `traspaso-de-la-cuenta-bancaria-del-consorcio` | cuenta bancaria a nombre del consorcio | Administrador | **ARCHIVADA 2026-09-09: 10/mes** en la mejor variante ("cuenta bancaria consorcio"), 0 en "cuenta a nombre del consorcio". Dato lateral útil: "banco ciudad consorcios" da **50/mes**, así que si se retoma, el eje es el Banco Ciudad y la gratuidad de la cuenta, no el traspaso |
| 24 | 🗄️ | `que-hacer-si-el-encargado-se-enferma` | licencia encargado de edificio | Personal | **ARCHIVADA 2026-09-09: volumen 0** en "licencia encargado de edificio" y "reemplazo encargado de edificio"; "suplente encargado de edificio" da 10. No escribir |

| 26 | ✅ | `retiro-de-escombros-en-caba-obras-del-consorcio` | retiro de escombros caba | Obligaciones CABA | **1.900/mes.** Lo detectamos mirando qué rankea Liga del Consorcista (está en pos 5). Necesidad operativa real de un consorcio en obra y **nadie del rubro la cubre**. Verificar la normativa de CABA antes de escribir **Publicada 2026-12-30** (la corrida del 21-12 no pudo abrir fuentes ni pushear; reescrita local con todo leído del texto oficial). Ángulo: primero cómo se saca (147 hasta 500 kg / 15 bolsas; volquete inscripto por encima) y después quién paga (de quién es la obra, no dónde quedó el escombro). Dato fresco: régimen de volquetes nuevo de octubre de 2026 (Res. 1580/SSGOU/26, deroga la 2/SSOUR/26; Res. 153/SSHIG/26, reinscripción en 45 días). Multas Ley 451 arts. 1.3.10, 1.3.10.1, 2.1.7, 2.1.8 y solidaridad art. 5 |
| 27 | ✅ | (edición de `quien-paga-las-expensas-propietario-o-inquilino`, hecha 2026-12-15) | que son las expensas en un alquiler | Expensas | **930/mes entre las dos variantes**, dificultad 0. La nota `quien-paga-las-expensas-propietario-o-inquilino` ya cubre el tema pero no ataca esa formulación. Es una edición, no una nota: tocar `updated` al hacerlo |
| 33 | ⬜ | `rubrica-del-libro-de-sueldos-del-consorcio` | rubrica libro sueldos caba | Personal | **260/mes con CPC $7,96** (el más comercial del cluster) + "rubrica digital caba" 590/mes (dato del 2026-10-12). El consorcio con encargado es empleador: qué libro lleva, dónde se rubrica en CABA y cómo es la rúbrica digital. Diferencial: lo hace un contador todos los meses. Verificar LCT art. 52 y el trámite de la autoridad laboral porteña en fuente oficial antes de escribir |
| 34 | ⬜ | `formulario-931-del-consorcio` | f931 consorcio | Personal | **"f 931"/"f931" 1.000/mes + "formulario 931 que es"/"931 que es" 320/mes** (dato del 2026-10-28; volumen general de empleadores, ángulo consorcio). Qué es la declaración jurada F.931 de ARCA, por qué el consorcio la presenta, qué ve el consejo en la liquidación. Sin montos ni alícuotas que no salgan de la norma vigente |
| 35 | ✅ | `asamblea-virtual-de-consorcio` | asambleas online | Asambleas | **"asambleas online" 880/mes** (dato del 2026-10-28). ¿Es válida una asamblea virtual o mixta en CABA? Verificar CCyC (art. 158 sobre reuniones a distancia, régimen de PH 2058-2063) y si hay norma de CABA o de la Ley 941 que la regule; si no la hay, decirlo y explicar qué tiene que prever el reglamento **Publicada 2026-12-30** (fechada 28-12, la corrida que le correspondía; reescrita local con todo leído del texto oficial). Ángulo: consentimiento + acta (CCyC 158 inc. a y 2062), con la aplicabilidad del 158 al consorcio y el alcance de "todos" como discusión abierta. Disp. 5313/DGDYPC/2020 como guía de emergencia, no como garantía. Plataforma de la Ley 941 (art. 31): notifica, no delibera, y para la convocatoria es solo informativa |
| 36 | ✅ | (refuerzo) `propiedad-horizontal-que-es-como-funciona` | **ley de propiedad horizontal** | Propiedad horizontal | Editada 2026-12-15. Estaba "rastreada, no indexada" desde el 04-09. Reorientada a "ley de propiedad horizontal" (880) + "actualizada" (390) y recortada la superposición con `reglamento-de-copropiedad` |
| 37 | ✅ | (refuerzo) `asamblea-de-consorcio-quorum-y-mayorias` | **que es quorum** / reunion de consorcio | Asambleas | Editada 2026-12-15. Cayó de pos 6 a 17 en el core update. "que es quorum" 1.000, "que significa quórum" 590, "reunión de consorcio" 320 |
| 38 | ✅ | (refuerzo) `como-verificar-la-matricula-rpa-de-tu-administrador` | **listado de administradores de consorcios matriculados caba** | Administrador | Editada 2026-12-15. 720/mes, CPC $0,61 + "registro de administradores de consorcios caba" 590 |
| 39 | ✅ | (refuerzo) `honorarios-del-administrador-de-consorcio` | **honorarios administradores** | Administrador | Editada 2026-12-15. Cayó de pos 8,5 a 25; la keyword de 590/mes estaba en pos ~60 |
| 40 | ✅ | (refuerzo) `fondo-de-reserva-del-consorcio` | fondo de reserva quién lo paga | Expensas | Editada 2026-12-15. Cayó de pos 7 a 65 en el core update |

---

## Track aparte: money pages (no van en la cola del blog)

Estas traen **leads**, no clicks. Se hacen en tandas, no de a una, y las escribo con Nico:

- ~~`/servicios/administracion-de-consorcios`~~ **DESCARTADA (2026-08-24, dato medido).** La keyword
  "administracion de consorcios" tiene 4.400/mes, pero **su SERP es formativa, no comercial**: el
  top 12 son registros públicos oficiales (buenosaires.gob.ar #1, gba.gob.ar #2), cursos y
  diplomaturas (CAPHAI #4, UNLZ #6, capacitarte #8, UBA #11) y Liga #3. La única administración
  real es Ramos en pos 7. Atacarla traería gente que quiere **ser** administrador, que es
  exactamente el problema que ya tiene la nota de honorarios (le llegan "curso de administracion
  de consorcios", "donde estudiar administración de consorcios gratis"). La keyword comercial de
  verdad es **"administracion de consorcios caba" (720/mes, HIGH, CPC $0,58)** más el
  **local_pack**, y eso se gana con GBP, no con una página nueva.
- Landings por barrio. Orden según `07 — Estrategia competitiva SEO` del vault: los barrios que
  rodean la oficina, que son donde juega el único competidor local real y donde la SERP es débil.
  Contenido real por zona, no plantilla clonada: si son iguales, Google las trata como thin
  content y no indexa ninguna. **Control: al publicar una, medir el solapamiento de 8-gramas
  contra las anteriores** (Devoto vs Villa del Parque dio 17,7%, y ese resto es header y footer).
  - ✅ **Villa Devoto** (2026-08-17), ángulo: oficina real en el barrio, edificios chicos y PH.
  - ✅ **Villa del Parque** (2026-08-24), ángulo: conviven dos parques edilicios (PH de 1930-1960
    y más de 50 obras nuevas), y el art. 13 de la Ley 941 le pone fecha a la primera asamblea de
    un edificio nuevo, donde cesa el administrador que puso la desarrolladora si no lo ratifican.
  - ✅ **Monte Castro** (2026-09-04), ángulo: barrio de casas y PH de pocas unidades, muchas veces
    administrados por un vecino sin cobrar: la Ley 941 (arts. 2º, 3º y 4º) obliga a inscribir también al
    administrador voluntario, y el art. 2067 CCyC le impone las mismas obligaciones. Segundo eje: edificios
    con local en planta baja sobre Álvarez Jonte (art. 2056 incs. f y g + eximición parcial del art. 2049).
    Foto de Wikimedia Commons (Gobonobo, CC BY-SA 3.0).
  - ✅ **Villa Pueyrredón** (2026-09-23), ángulo: barrio consolidado a mediados del siglo XX, casas y PH en las
    calles internas y edificios de media altura con balcones sobre Mosconi, Artigas, Nazca y Albarellos, muchos ya
    con más de 40 o 50 años: la certificación técnica de conservación de fachadas del art. 5.1.2 del Código de la
    Edificación (tabla de periodicidad por antigüedad) presupuestada con años de anticipación en vez de llegar como
    extraordinaria de apuro. Segundo eje: la oficina está sobre Campana, la calle límite entre Devoto y Villa
    Pueyrredón (Comuna 12). Foto de Wikimedia Commons (Cornelius Kibelka, CC BY-SA 2.0). Cierra la tanda de los
    barrios del doc 07.
  - ✅ **Caballito** (2026-09-23), ángulo: la Comuna 6 entera, edificios de departamentos grandes con encargado
    (muchas veces con vivienda), suplentes y servicios centrales: la nómina como el renglón más pesado de la
    expensa. Diferencial: liquidación de sueldos bajo convenio y la nómina mostrada completa como exige el art. 10
    de la Ley 941 (categoría del edificio, CUIL, básico, horas extras, descuentos y aportes, clave SUTERH); quién
    decide qué (CCyC 2067 f y g, Ley 941 art. 9º seguro del personal, 2041 g vivienda del encargado). Foto de
    Wikimedia Commons (Dario Alpern, CC BY-SA 3.0), la esquina de Rivadavia y Emilio Mitre donde estuvo la pulpería.
  - ✅ **Belgrano** (2026-09-23), ángulo: dos Belgranos (R de casas y PH de categoría, C de torres sobre Cabildo y
    las Barrancas, más el Bajo) y consejos exigentes: la **auditoría contable y el informe de control de gestión
    por Profesionales de Ciencias Económicas que la asamblea puede disponer** (Ley 941 art. 9º), el detalle de
    proveedores, seguros y juicios del art. 10, la rendición documentada a 60 días (2067 e) y el fondo de reserva
    (2046 d, 2064 c, 2067 d). Foto de Wikimedia Commons (Patricia Curcio, CC BY-SA 3.0), torres sobre las Barrancas.
  - ✅ **Recoleta** (2026-10-12), ángulo: edificios catalogados y APH. Qué protege cada nivel de catalogación
    (Código Urbanístico 9.1.3.2.2), qué resuelve el consorcio (CCyC 2051/2052) y qué autoriza la Ciudad (visado,
    CE 3.2), y la fachada antigua (CE 5.1.2). Foto de Wikimedia Commons (Barcex, CC BY-SA 3.0), Alvear y Callao.
  - ✅ **Villa Urquiza** (2026-10-28), ángulo: edificios a estrenar del auge de obra nueva (2006-2013 según Reporte
    Inmobiliario) y los plazos para reclamar fallas a la desarrolladora: 60 días para denunciar el defecto oculto
    (CCyC 1054), 1 año por ruina (2564 c), 3 años de garantía (1055 a) y 10 años para solidez y destino (1273-1275,
    con 1274 a para quien vende lo que hizo construir y 1276 contra cláusulas limitativas). El reclamo de partes
    comunes es del consorcio (2041, 2044, 2065, 2067 c), el archivo de la obra (2067 i, Ley 941 art. 9º) y las unidades
    sin vender pagan expensas (2046 c). La primera asamblea se deriva a Villa del Parque. Foto de Wikimedia Commons
    (Fernando Martello, CC BY-SA 4.0), Congreso y Donado.
  - ⬜ Después: Núñez, Almagro, Flores y Colegiales dan 10 o menos.
- **Al publicar una landing:** agregar el barrio a `coverageZones` y a `zoneHrefs` en
  `content/zones.ts` (el chip de la home se vuelve link solo), sumar la ruta a `STATIC_LASTMOD`
  en `app/sitemap.ts`, correr `npm run indexnow -- <ruta>` y pedir indexación manual en GSC.

## Track aparte: herramientas y plantillas

Imanes de backlinks y de emails. Cada una vale más que 3 notas en links entrantes:

- Calculadora de expensas por porcentual fiscal
- Modelo de acta de asamblea (descargable)
- Modelo de carta documento para remover al administrador
- Checklist de traspaso de administración
