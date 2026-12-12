/* Banco de preguntas · Finanzas Operativas · Repaso preparado por José Antonio Sola
   Formato: q = enunciado, o = opciones, a = índice de la correcta (0..3), e = explicación, c = 1 si es de cálculo.
   Este mismo archivo se usa en la web y en el script de Google Forms. */
var BANCO = {
modulos: [
{ titulo: 'Módulo 0 · Fundamentos', preguntas: [
 {q:'Ventas 10.000; CMV 6.000; gastos operativos 2.500; amortizaciones 500. ¿Cuál es el EBIT?', o:['1.500','1.000','4.000','500'], a:1, c:1,
  e:'Margen bruto = 10.000 − 6.000 = 4.000. EBITDA = 4.000 − 2.500 = 1.500. EBIT = 1.500 − 500 = 1.000.'},
 {q:'Las ventas pasan de 10.000 a 15.000 y el margen bruto de 3.000 a 3.600. ¿Qué margen bruto sobre ventas tiene el segundo año?', o:['24 %','30 %','36 %','20 %'], a:0, c:1,
  e:'3.600 / 15.000 = 24 %. El margen en euros sube, pero en porcentaje cae del 30 % al 24 %: hay que mirar siempre los % sobre ventas.'},
 {q:'Una empresa rentable se queda sin dinero. ¿Cuál es la explicación más probable?', o:['Las amortizaciones han sido muy altas','Ha aumentado mucho su saldo de proveedores','Han aumentado mucho sus clientes y existencias','Ha ampliado capital'], a:2, c:0,
  e:'El beneficio puede quedar "atrapado" en clientes y existencias (más NOF). Amortizar no consume caja, y más proveedores o una ampliación de capital generan fondos.'},
 {q:'¿Cuál de estas operaciones GENERA fondos?', o:['Aumentan las existencias','Disminuye el saldo de clientes','Se devuelve un préstamo','Se reparten dividendos'], a:1, c:0,
  e:'Disminuir un activo (clientes) libera dinero. Aumentar un activo o reducir un pasivo/patrimonio aplica fondos.'},
 {q:'¿Cuál de estas operaciones APLICA fondos?', o:['El banco concede un préstamo','Se vende una nave','Aumenta el saldo de proveedores','Se compra una máquina al contado'], a:3, c:0,
  e:'Aumentar el activo (inmovilizado) es invertir: aplica fondos.'},
 {q:'Beneficio 500; clientes +400; existencias +300; proveedores +100 (sin amortizaciones ni inversiones). ¿Cómo varía la caja?', o:['+500','+1.300','−100','+100'], a:2, c:1,
  e:'500 − 400 − 300 + 100 = −100. Gana dinero, pero lo ha metido en clientes y existencias: necesita financiación.'},
 {q:'¿Cuál de estos es un recurso espontáneo?', o:['Póliza de crédito','Proveedores','Préstamo a largo plazo','Ampliación de capital'], a:1, c:0,
  e:'Los proveedores nacen de las propias operaciones sin negociar financiación: son un recurso espontáneo. La póliza es un recurso negociado.'},
 {q:'¿Por qué se suman las amortizaciones al beneficio cuando calculamos la caja generada?', o:['Porque son un ingreso extraordinario','Porque son un gasto que no supone salida de dinero en el año','Porque las paga el banco','Porque reducen los impuestos a cero'], a:1, c:0,
  e:'La amortización reparte en el tiempo el coste de una inversión ya pagada: reduce el beneficio pero no sale dinero ese año.'},
 {q:'Beneficio 200; amortizaciones 50; aumento de NOF 300; inversiones 100; nueva deuda 150. ¿Variación de caja?', o:['0','+300','−150','+500'], a:0, c:1,
  e:'200 + 50 − 300 − 100 + 150 = 0.'},
 {q:'Existencias iniciales 400; compras 2.000; existencias finales 600. ¿Cuál es el CMV (consumo)?', o:['2.200','1.800','2.000','2.600'], a:1, c:1,
  e:'CMV = Ex. inicial + compras − ex. final = 400 + 2.000 − 600 = 1.800.'},
 {q:'¿Qué mide el EBITDA?', o:['La caja que ha entrado en el año','El beneficio después de impuestos','El resultado del negocio ordinario antes de amortizaciones, intereses e impuestos','El dinero disponible para dividendos'], a:2, c:0,
  e:'El EBITDA mide lo que produce el funcionamiento ordinario del negocio. No es caja ni beneficio.'},
 {q:'Mirado financieramente, el activo del balance indica…', o:['Quién ha puesto el dinero','Dónde está invertido el dinero','Cuánto vale la empresa en el mercado','Cuánto beneficio se ha generado'], a:1, c:0,
  e:'Activo = usos (dónde está el dinero). Pasivo + patrimonio neto = orígenes (quién lo ha puesto).'},
 {q:'Una empresa ha tenido pérdidas este año, pero su caja ha aumentado. ¿Es posible?', o:['No, nunca','Sí, por ejemplo si ha cobrado clientes antiguos, reducido existencias o pedido un préstamo','Solo si ha subido precios','Solo si ha pagado más rápido a proveedores'], a:1, c:0,
  e:'La caja puede subir temporalmente por reducir circulante, vender activos, endeudarse o ampliar capital. No significa que el negocio vaya bien.'}
]},
{ titulo: 'Módulo 1 · Método, NOF y FM', preguntas: [
 {q:'¿Cuál es el orden correcto del método de análisis visto en el curso?', o:['Causas → síntomas → plan → déficit → previsiones','Síntomas → cuantificación del déficit → causas → plan de acción → previsiones','Previsiones → síntomas → causas → plan → déficit','Plan → causas → síntomas → previsiones → déficit'], a:1, c:0,
  e:'Síntomas (¿hay problema?), cuantificación (¿cuánto falta?), causas (¿por qué?), plan de acción (¿qué hacemos?) y previsiones (¿qué pasará?).'},
 {q:'¿Cuál NO es uno de los tres síntomas típicos de falta de liquidez?', o:['La caja está por debajo de la necesaria','Se paga a proveedores más tarde de lo pactado','Las pólizas bancarias están al límite o excedidas','Caen las ventas'], a:3, c:0,
  e:'Los síntomas se ven en caja, proveedores y banco. La caída de ventas puede ser una causa, no un síntoma de liquidez.'},
 {q:'Compras anuales 7.300.000 € (año de 365 días). Plazo pactado con proveedores: 45 días. En el balance hay 1.300.000 € de proveedores. ¿Cuántos proveedores están forzados?', o:['900.000 €','1.300.000 €','400.000 €','200.000 €'], a:2, c:1,
  e:'Compra diaria = 7.300.000 / 365 = 20.000 €. Proveedores normales = 20.000 × 45 = 900.000 €. Forzados = 1.300.000 − 900.000 = 400.000 €.'},
 {q:'Caja operativa 50; clientes 600; existencias 400; proveedores 350; otros acreedores operativos 100. ¿Cuánto valen las NOF?', o:['600','1.050','700','500'], a:0, c:1,
  e:'NOF = 50 + 600 + 400 − 350 − 100 = 600.'},
 {q:'Fondos propios 800; deuda a largo 400; activo no corriente 900. ¿Cuál es el fondo de maniobra?', o:['1.200','300','−100','2.100'], a:1, c:1,
  e:'FM = FP + deuda LP − activo no corriente = 800 + 400 − 900 = 300.'},
 {q:'NOF 1.000; FM 300; póliza disponible 500. ¿Cuál es la situación?', o:['Excedente de 200','Déficit de 700','Déficit de 200','Excedente de 800'], a:2, c:1,
  e:'Recursos negociados necesarios = NOF − FM = 700. Disponibles 500. Déficit = 700 − 500 = 200.'},
 {q:'Clientes en balance 1.210.000 € (IVA 21 % incluido); ventas 6.000.000 €; año de 365 días. ¿Días de cobro?', o:['≈ 74 días','≈ 61 días','≈ 50 días','≈ 120 días'], a:1, c:1,
  e:'Clientes sin IVA = 1.210.000 / 1,21 = 1.000.000. Días = 1.000.000 / 6.000.000 × 365 ≈ 61 días. Sin quitar el IVA saldrían ≈ 74 (error típico).'},
 {q:'Ventas 7.200.000 € (año de 360 días). Si el plazo de cobro baja de 90 a 60 días, ¿cuánto dinero se libera?', o:['600.000 €','300.000 €','1.800.000 €','720.000 €'], a:0, c:1,
  e:'Venta diaria = 20.000 €. 30 días × 20.000 = 600.000 € menos en clientes.'},
 {q:'Existencias 500; CMV anual 3.650 (365 días). ¿Días de existencias?', o:['137 días','73 días','50 días','30 días'], a:2, c:1,
  e:'Consumo diario = 3.650 / 365 = 10. Días = 500 / 10 = 50.'},
 {q:'Consumos 3.000; existencias finales 700; existencias iniciales 500. ¿Cuántas compras se han hecho?', o:['3.200','2.800','3.700','4.200'], a:0, c:1,
  e:'Compras = consumos + ex. final − ex. inicial = 3.000 + 700 − 500 = 3.200.'},
 {q:'Ventas 5.000 y NOF 1.000. Si las ventas crecen un 30 % con las mismas políticas, ¿cuántas NOF adicionales hay que financiar?', o:['1.300','150','300','No cambian'], a:2, c:1,
  e:'NOF/ventas = 20 %. Nuevas ventas 6.500 → NOF 1.300. Incremento = 300: es el precio de crecer.'},
 {q:'Empresa rentable cuyo plazo de cobro pasa de 45 a 100 días. ¿Dónde está la causa principal de su necesidad de dinero?', o:['Rentabilidad: gana menos','Operaciones: gestiona peor (suben las NOF)','Estructura: FM insuficiente','En el banco, que no le da más crédito'], a:1, c:0,
  e:'Cobrar más tarde aumenta las NOF: es un problema de gestión operativa.'},
 {q:'¿Qué efecto tienen las pérdidas sobre el fondo de maniobra?', o:['Lo aumentan','No lo afectan, solo afectan a la caja','Lo reducen, porque reducen los fondos propios','Aumentan las NOF'], a:2, c:0,
  e:'Las pérdidas reducen los fondos propios y con ellos el FM: también hay que financiarlas.'},
 {q:'¿Qué medida NO corrige la causa de un déficit originado por un problema de rentabilidad?', o:['Subir precios','Reducir gastos de estructura','Pedir una póliza de crédito a corto plazo','Eliminar líneas que pierden dinero'], a:2, c:0,
  e:'La póliza cubre el hueco temporalmente, pero no arregla la causa: el problema volverá (y más grande).'},
 {q:'¿Cuál de estas afirmaciones sobre las NOF es correcta?', o:['Cuanto más pequeñas, siempre mejor','Son una deuda de la empresa','Son la inversión necesaria para operar en las condiciones actuales; la mejor no es la mínima','Las decide únicamente el director financiero'], a:2, c:0,
  e:'Reducir NOF a toda costa (stock cero, sin crédito a clientes) puede deteriorar el negocio. Además las deciden ventas, compras, producción y dirección.'},
 {q:'Una empresa compra una nave y la paga con su póliza de crédito a corto plazo. ¿Qué ocurre?', o:['Aumenta el FM','Baja el FM: financia un activo permanente con recursos a corto','Bajan las NOF','No cambia nada financieramente'], a:1, c:0,
  e:'Aumenta el activo no corriente sin aumentar recursos permanentes: baja el FM. Rompe la regla de financiar lo permanente con recursos permanentes.'},
 {q:'FM actual 200. Se prevé un beneficio de 300 (sin dividendos), una inversión de 400 y una nueva deuda a largo de 250. ¿FM previsto?', o:['350','750','−150','550'], a:0, c:1,
  e:'FM = 200 + 300 − 400 + 250 = 350.'}
]},
{ titulo: 'Módulo 2 · Situaciones típicas (casos)', preguntas: [
 {q:'En el caso Carrefour, ¿qué es lo realmente importante para entender su modelo financiero?', o:['Que el fondo de maniobra es negativo','Que las NOF son negativas: las operaciones generan financiación','Que tiene mucha deuda bancaria','Que su margen bruto es muy alto'], a:1, c:0,
  e:'Lo importante no es el FM negativo sino que las NOF son negativas: cobra al contado, rota rápido y paga a plazo.'},
 {q:'Carrefour gana un ROE cercano al 39 % con un beneficio neto de solo ~2 % sobre ventas. ¿Cómo lo consigue?', o:['Con precios muy altos','Con alta rotación de activos y apalancamiento','Con subvenciones','Vendiendo activos'], a:1, c:0,
  e:'Margen pequeño × alta rotación × apalancamiento (sin forzar a proveedores) = alta rentabilidad del accionista.'},
 {q:'¿Cuál es el principal riesgo de un modelo con NOF negativas como el de Carrefour?', o:['Que suban los tipos de interés','Que se frene el crecimiento o caigan las ventas: la financiación de proveedores se reduce','Que los clientes paguen tarde','Que aumente el capital'], a:1, c:0,
  e:'Si las ventas se estancan, las compras bajan y hay que devolver financiación justo cuando peor va. No hay que gastar en inmovilizado toda esa financiación.'},
 {q:'En el Proyecto Columba (servicios informáticos), ¿por qué el crecimiento consume tanta caja?', o:['Por la compra de grandes instalaciones','Porque sus NOF son muy altas sobre ventas, sobre todo clientes con plazos de cobro largos','Porque paga dividendos elevados','Porque tiene mucho stock'], a:1, c:0,
  e:'Con un plazo de cobro muy largo, cada euro de ventas adicional exige una gran inversión en clientes.'},
 {q:'Una empresa con NOF/ventas del 50 % prevé pasar de 4 M€ a 6 M€ de ventas. ¿Cuánta financiación adicional necesitará para las NOF?', o:['0,5 M€','2 M€','1 M€','3 M€'], a:2, c:1,
  e:'ΔVentas = 2 M€ × 50 % = 1 M€ más de NOF.'},
 {q:'Fresatrice vende ~55 M€ en 2020. Su NOF/ventas sube del 23 % previsto al 34 % real. ¿Aproximadamente cuántas NOF adicionales supone esa subida de porcentaje?', o:['≈ 1 M€','≈ 6 M€','≈ 19 M€','≈ 13 M€'], a:1, c:1,
  e:'55 × 34 % ≈ 18,7 M€; 55 × 23 % ≈ 12,7 M€. Diferencia ≈ 6 M€ (de ahí el déficit de 4,2 M€).'},
 {q:'Según el caso Fresatrice, ¿cuál es la lección principal sobre las crisis en empresas cíclicas?', o:['Hay que esperar a que pase la crisis sin tocar nada','Solo se sobrevive si se ajustan las NOF y se reducen costes rápidamente','Hay que aumentar existencias para estar listos','Lo mejor es repartir dividendos para tranquilizar al accionista'], a:1, c:0,
  e:'En crisis cae el margen, se cobra peor, se acumula stock y bajan los anticipos: hay que actuar rápido sobre NOF y costes.'},
 {q:'En Fresatrice las ventas bajan y, sin embargo, las NOF suben. ¿Por qué?', o:['Porque compra más maquinaria','Porque cobra peor, acumula existencias, recibe menos anticipos y tiene menos proveedores','Porque reparte dividendos','Porque aumenta su capital'], a:1, c:0,
  e:'Todo empuja las NOF hacia arriba: más días de cobro y de existencias, menos anticipos de clientes y menos financiación de proveedores.'},
 {q:'En Muebles Ferrer las NOF pasan de −617 a +306 miles €. ¿Cuál fue la razón principal?', o:['Una ampliación de capital','La caída de ventas redujo los anticipos de clientes que financiaban el negocio','La compra de la fábrica','Una mejora del plazo de pago'], a:1, c:0,
  e:'Los anticipos (recurso espontáneo) caen con las ventas: las NOF dejan de ser negativas y pasan a pedir financiación.'},
 {q:'Muebles Ferrer tiene 437.000 € en caja. ¿Por qué aun así hay un problema?', o:['Porque la caja siempre debe ser cero','Porque tiene proveedores forzados y la deuda bancaria se ha disparado','Porque no tiene existencias','Porque no tiene clientes'], a:1, c:0,
  e:'Hay que preguntar con quién se está incumpliendo: los proveedores van forzados (340.000 €) y la deuda bancaria subió de 0,8 a 2 M€.'},
 {q:'NOF 306; FM −1.336; recursos negociados disponibles 1.302 (miles €). ¿Cuál es el déficit?', o:['1.642','340','−340','1.030'], a:1, c:1,
  e:'Necesario = NOF − FM = 306 − (−1.336) = 1.642. Déficit = 1.642 − 1.302 = 340 (coincide con los proveedores forzados).'},
 {q:'En una empresa estacional, ¿cómo conviene financiar la punta estacional de las NOF?', o:['Con ampliaciones de capital cada año','Con recursos negociados a corto plazo','Con préstamos a 10 años','Vendiendo inmovilizado'], a:1, c:0,
  e:'La parte permanente de las NOF debe cubrirla el FM; la parte estacional, recursos negociados a corto que se devuelven al bajar la punta.'},
 {q:'Una empresa tiene FM negativo y NOF positivas. ¿Qué significa?', o:['Que está igual de sana que Carrefour','Que financia parte de su inmovilizado y todas sus NOF con recursos a corto: situación de riesgo','Que tiene excedente de tesorería','Que no necesita banco'], a:1, c:0,
  e:'Con NOF positivas, un FM negativo obliga a financiar todo con deuda a corto. Es muy distinto del caso Carrefour, donde las NOF son negativas.'},
 {q:'En un grupo con varios negocios (como Muebles Ferrer), ¿qué recomienda el curso?', o:['Mirar solo el consolidado','Analizar cada línea de negocio por separado: cuenta de resultados y NOF','Cerrar siempre el negocio más pequeño','Fusionar todas las sociedades'], a:1, c:0,
  e:'El consolidado puede esconder negocios que pierden dinero (como Supermobel) o que consumen mucha financiación.'}
]},
{ titulo: 'Módulo 3 · Gestión de clientes (Ofipro)', preguntas: [
 {q:'Un proveedor te ofrece un 2,5 % de descuento si pagas 45 días antes. ¿Cuál es el coste anual (TAE) aproximado de ese descuento?', o:['2,5 %','≈ 20,3 %','≈ 22,8 %','≈ 11,3 %'], a:2, c:1,
  e:'Coste del periodo = 2,5 / 97,5 = 2,56 %. TAE = (1,0256)^(365/45) − 1 ≈ 22,8 %. El cálculo simple daría ≈ 20,8 %.'},
 {q:'Descuento por pronto pago del 2 % por pagar 30 días antes (año de 365 días). ¿TAE?', o:['≈ 27,9 %','≈ 24,8 %','2 %','≈ 12,2 %'], a:0, c:1,
  e:'2 / 98 = 2,04 % por periodo. (1,0204)^(365/30) − 1 ≈ 27,9 %. (24,8 % sería el cálculo simple sin componer.)'},
 {q:'Si un cliente impaga, la pérdida potencial sería de 8.300 €. Su margen de contribución anual es de 10.200 €. ¿Cuánto tiempo tardarías en recuperar la pérdida?', o:['≈ 1,2 años','≈ 10 meses','≈ 2 meses','≈ 8 meses'], a:1, c:1,
  e:'8.300 / 10.200 = 0,81 años ≈ 10 meses de vender a ese cliente.'},
 {q:'Cuando un cliente impaga, la pérdida real para la empresa es…', o:['El importe total de la factura','El coste de lo entregado (mercancía, logística, comercial, financiero)','Solo el IVA','Cero, porque lo cubre el banco'], a:1, c:0,
  e:'Se pierde lo que costó servir esa venta, no el margen que nunca se cobró. Aun así, recuperarlo exige muchas ventas.'},
 {q:'En el scoring de clientes del caso Ofipro, ¿qué factor tiene más peso?', o:['El sector (60 %)','La información financiera (60 %)','Las experiencias previas con el cliente (60 %)','Los propietarios (60 %)'], a:2, c:0,
  e:'Ponderación del caso: experiencias 60 %, información financiera 15 %, propietarios 15 %, sector 10 %.'},
 {q:'Con la ponderación del caso (experiencias 60 %, info financiera 15 %, propietarios 15 %, sector 10 %), un cliente puntúa 8, 5, 6 y 4. ¿Puntuación final?', o:['5,75','6,85','7,20','6,00'], a:1, c:1,
  e:'8×0,6 + 5×0,15 + 6×0,15 + 4×0,1 = 4,8 + 0,75 + 0,9 + 0,4 = 6,85.'},
 {q:'Según el curso, ¿cuándo termina el proceso de venta?', o:['Cuando se firma el pedido','Cuando se entrega la mercancía','Cuando se emite la factura','Cuando se cobra'], a:3, c:0,
  e:'La venta acaba con el cobro. Separar venta, concesión de crédito y cobro facilita eludir responsabilidades.'},
 {q:'¿Cuál es la forma más habitual que tienen los clientes de "quejarse" de un mal servicio?', o:['Llamar al director general','Retrasar el pago','Cambiar de proveedor inmediatamente','Escribir una reclamación formal'], a:1, c:0,
  e:'Un buen servicio es el mejor sistema anti-impagos: las incidencias de servicio se traducen en retrasos de pago.'},
 {q:'¿Cuál es una causa típica de que falle el seguimiento de clientes?', o:['Tener un sistema de scoring','Que la periodicidad de revisión no se cumpla o no haya un responsable que conozca al cliente','Conceder límites de crédito','Usar domiciliación bancaria'], a:1, c:0,
  e:'El seguimiento solo requiere rigor, pero falla por no revisar, no tener responsable, no tomar ni ejecutar las decisiones previstas y acumular excepciones.'},
 {q:'Ofipro (2009–2012): cae el margen bruto, suben los fallidos, aumentan los días de cobro y de existencias y la deuda/EBITDA pasa de 3,4 a 14,3. ¿Cuál es el diagnóstico?', o:['Solo un problema de rentabilidad','Solo un problema de gestión del circulante','Las tres causas a la vez: gana menos, gestiona peor y la deuda es insostenible','Solo un problema de falta de capital'], a:2, c:0,
  e:'Margen y fallidos (rentabilidad), cobro y stock (operaciones) y una deuda desproporcionada respecto al EBITDA (estructura).'},
 {q:'Una deuda bancaria / EBITDA de 14,3 significa, aproximadamente, que…', o:['La empresa paga un 14,3 % de interés','Necesitaría unos 14 años de EBITDA íntegro para devolver la deuda','La deuda es 14,3 veces el capital','Tiene 14,3 meses de caja'], a:1, c:0,
  e:'Es una medida de capacidad de devolución en años de EBITDA. Por encima de 4–5 se considera tensa.'},
 {q:'¿Qué ventaja aporta un seguro de crédito?', o:['Elimina todos los fallidos sin coste','Transfiere parte del riesgo de impago y aporta información y disciplina en los límites por cliente','Sustituye a la póliza bancaria','Aumenta las ventas automáticamente'], a:1, c:0,
  e:'Cubre impagados de clientes clasificados a cambio de una prima, con franquicias. Hay que comparar su coste con los fallidos evitados.'},
 {q:'¿Qué medio de cobro deja menos iniciativa al cliente?', o:['Transferencia cuando el cliente quiera','Domiciliación bancaria con vencimiento fijo','Cheque enviado por el cliente','Cobro en efectivo cuando pase por la tienda'], a:1, c:0,
  e:'Con la domiciliación (o confirming, pagaré con vencimiento) la empresa controla el momento del cobro.'},
 {q:'Ofipro reduce días de cobro y de existencias y libera unos 0,4 M€, pero sigue en pérdidas. ¿Qué conclusión se extrae?', o:['Las medidas de circulante no sirven','Las medidas de circulante dan caja, pero no arreglan la rentabilidad','Hay que aumentar de nuevo las existencias','La empresa ya no necesita hacer nada más'], a:1, c:0,
  e:'Liberar NOF da oxígeno y permite reducir deuda, pero la cuenta de resultados exige otras medidas (margen, fallidos, gastos).'},
 {q:'Ventas de Ofipro 2012: 2.522 miles €. Los días de cobro pasan de 116 a 141 (365 días). ¿Cuánto dinero adicional queda metido en clientes por esos 25 días?', o:['≈ 63 miles €','≈ 173 miles €','≈ 975 miles €','≈ 250 miles €'], a:1, c:1,
  e:'Venta diaria = 2.522 / 365 ≈ 6,9. 25 días × 6,9 ≈ 173 miles €.'}
]},
{ titulo: 'Módulo 4 · Financiación: banco, deuda vs capital y flujos', preguntas: [
 {q:'¿Qué mira principalmente el banco para decidir si concede un préstamo?', o:['Las garantías que se aporten','La capacidad de la empresa para devolverlo (generación de caja)','El tamaño de la empresa','Los años de antigüedad como cliente'], a:1, c:0,
  e:'Al banco le preocupa la generación de caja y la capacidad de pago. Quiere que le devuelvan el dinero, no quedarse bienes.'},
 {q:'Según el curso, ¿qué papel tienen las garantías en un préstamo?', o:['Son el criterio principal de concesión','Son el plan B: el banco quiere cobrar con la caja del negocio','Sustituyen al análisis financiero','Solo se usan con grandes empresas'], a:1, c:0,
  e:'La garantía es el plan B. Consejo: no ofrecerlas si no las piden.'},
 {q:'¿Qué es la CIRBE?', o:['Un tipo de préstamo a largo plazo','La Central de Información de Riesgos del Banco de España, que muestra la deuda agregada del cliente con todas las entidades','Una aseguradora de crédito','Un índice de tipos de interés'], a:1, c:0,
  e:'Permite al banco ver toda la deuda bancaria de la empresa, no solo la que tiene con él.'},
 {q:'¿Qué es el "pool bancario"?', o:['Un préstamo sindicado entre varios bancos','La relación de deudas de la empresa con cada entidad y sus condiciones','Una cuenta remunerada','El conjunto de garantías personales'], a:1, c:0,
  e:'Es la información que la empresa entrega con el detalle de su deuda por entidad: transparencia.'},
 {q:'Deuda financiera 1.278; EBITDA 352 (miles €). ¿Deuda / EBITDA?', o:['≈ 2,8','≈ 3,6','≈ 0,28','≈ 12,1'], a:1, c:1,
  e:'1.278 / 352 ≈ 3,6 años de EBITDA. Zona de vigilancia.'},
 {q:'EBIT 110; gastos financieros 106. ¿Cobertura de intereses (EBIT / intereses) y qué indica?', o:['≈ 1,04: casi todo el resultado de explotación se va en intereses','≈ 0,96: no hay problema','≈ 10,4: muy holgada','≈ 2,1: holgada'], a:0, c:1,
  e:'110 / 106 ≈ 1,04 (Envases de Levante 2008): apenas cubre los intereses. Señal de alarma.'},
 {q:'Beneficio neto 13; amortizaciones 242. ¿Fondos generados?', o:['229','255','13','242'], a:1, c:1,
  e:'Fondos generados = beneficio neto + amortizaciones = 255. El banco los compara con el principal que hay que devolver.'},
 {q:'Quimitex tiene 20.000 acciones. Un nuevo socio suscribe 10.000 acciones nuevas a 300 €. ¿Qué porcentaje tendrá el nuevo socio?', o:['50 %','33 %','25 %','10 %'], a:1, c:1,
  e:'10.000 / (20.000 + 10.000) = 33 %. Aporta 3 M€.'},
 {q:'Con esa operación (acciones a 300 €), ¿cuánto se está valorando a Quimitex antes de la ampliación (pre-money)?', o:['3 M€','9 M€','6 M€','300.000 €'], a:2, c:1,
  e:'20.000 acciones × 300 € = 6 M€. Después de la ampliación (post-money) valdría 9 M€.'},
 {q:'Valor de las acciones 6.000; deuda financiera 3.901 (miles €). ¿Valor de la empresa (EV)?', o:['2.099','6.000','9.901','3.901'], a:2, c:1,
  e:'EV = valor de las acciones + deuda = 9.901. Dividido por el EBITDA da el múltiplo EV/EBITDA.'},
 {q:'BAIT 1.000; tipo impositivo 25 %; amortizaciones 200; aumento de NOF 300; inversiones 400. ¿Flujo de fondos libre?', o:['250','500','1.050','−50'], a:0, c:1,
  e:'FCF = 1.000 × 0,75 + 200 − 300 − 400 = 750 + 200 − 700 = 250.'},
 {q:'Beneficio neto 500; amortizaciones 100; aumento de NOF 200; inversiones 300; nueva deuda 150. ¿Flujo para el accionista?', o:['100','250','400','−50'], a:1, c:1,
  e:'500 + 100 − 200 − 300 + 150 = 250.'},
 {q:'¿Cómo obtiene su rentabilidad un nuevo socio que entra en el capital (caso Clarity)?', o:['Cobrando intereses fijos','Por dividendos y/o por plusvalía al vender sus acciones','Por las garantías aportadas','Por las amortizaciones'], a:1, c:0,
  e:'El accionista cobra si hay dividendos o si la acción se revaloriza. Por eso repartir dividendos es importante.'},
 {q:'¿Qué es la "transaccionalidad" en la relación con el banco?', o:['El número de préstamos firmados','El uso real del banco: cobros, pagos, nóminas… que mejora la relación y el rating','El coste de las transferencias','La firma de garantías'], a:1, c:0,
  e:'Una cuenta abierta sin movimiento (como Envases de Levante) no construye relación con el banco.'},
 {q:'Al preparar una solicitud de financiación, ¿qué recomienda el curso?', o:['Dar la mínima información posible','Aportar la información de forma anticipada y explicar las partidas extrañas (transparencia)','Ofrecer garantías desde el principio','Trabajar solo con una entidad'], a:1, c:0,
  e:'El comité dedica poco tiempo a cada operación: toda la información anticipada ayuda. Además, conviene diversificar entidades.'},
 {q:'En un cuadro de financiación, un aumento del activo es…', o:['Un origen de fondos','Una aplicación de fondos','Un beneficio','Neutral'], a:1, c:0,
  e:'Aumentos de activo y disminuciones de pasivo son aplicaciones; disminuciones de activo y aumentos de pasivo son orígenes.'},
 {q:'¿Cuál es la diferencia esencial entre financiarse con deuda o con capital?', o:['No hay diferencia','La deuda hay que devolverla con intereses pase lo que pase; el capital no se devuelve pero diluye la propiedad y el control','El capital siempre es más barato','La deuda diluye la propiedad'], a:1, c:0,
  e:'La deuda aumenta el riesgo financiero; el capital reparte el riesgo y el futuro valor con nuevos socios.'}
]}
],
simulacros: [
{ titulo: 'Simulacro 1', preguntas: [
 {q:'Caja operativa 30; clientes 450; existencias 300; proveedores 280. ¿NOF?', o:['780','500','1.060','220'], a:1, c:1, e:'30 + 450 + 300 − 280 = 500.'},
 {q:'Un fondo de maniobra negativo es siempre señal de una mala situación financiera.', o:['Verdadero','Falso: depende de las NOF; con NOF negativas (como Carrefour) puede ser perfectamente sano'], a:1, c:0,
  e:'Lo que importa es la relación entre NOF y FM. Si las NOF son negativas, un FM negativo no implica problema.'},
 {q:'Caja necesaria 80 y real 30; proveedores forzados 200; excedido en la póliza 20. ¿Déficit aproximado?', o:['250','270','300','220'], a:1, c:1,
  e:'Pensando con quién incumplimos: (80 − 30) + 200 + 20 = 270.'},
 {q:'Las NOF son…', o:['Financieras en su origen y operativas en su consecuencia','Operativas en su origen y financieras en su consecuencia','Una deuda con el banco','Un gasto del ejercicio'], a:1, c:0,
  e:'Las deciden ventas, compras, producción y dirección; su consecuencia es una necesidad de financiación.'},
 {q:'Proveedores en balance 726.000 € (IVA 21 % incluido); compras anuales 3.650.000 €; año de 365 días. ¿Días de pago?', o:['≈ 73 días','≈ 60 días','≈ 50 días','≈ 90 días'], a:1, c:1,
  e:'726.000 / 1,21 = 600.000. Compra diaria = 10.000. 600.000 / 10.000 = 60 días.'},
 {q:'En Carrefour, los proveedores financian…', o:['Solo una parte de las existencias','Todas las existencias y además parte del inmovilizado','Solo a los clientes','Nada: se financia con capital'], a:1, c:0,
  e:'Con NOF negativas, la financiación de proveedores supera el circulante y cubre parte del activo fijo.'},
 {q:'Ventas 8.000 y NOF/ventas 25 %. Si las ventas crecen un 25 %, ¿cuántas NOF adicionales hacen falta?', o:['2.000','500','250','625'], a:1, c:1,
  e:'ΔVentas = 2.000 × 25 % = 500.'},
 {q:'Un cliente te propone pagarte 60 días antes a cambio de un 3 % de descuento (365 días). ¿Coste anual (TAE) de concederlo?', o:['3 %','≈ 18,8 %','≈ 20,4 %','≈ 36 %'], a:2, c:1,
  e:'3 / 97 = 3,09 % por periodo. (1,0309)^(365/60) − 1 ≈ 20,4 %. El cálculo simple daría ≈ 18,8 %.'},
 {q:'Para el banco, ¿qué preocupa más al analizar una empresa?', o:['El EBITDA','La generación de caja y la capacidad de pago','El número de empleados','La antigüedad de los socios'], a:1, c:0,
  e:'El EBITDA no es caja: el banco mira si el negocio genera dinero suficiente para devolver la deuda.'},
 {q:'Lección de Muebles Ferrer sobre las NOF negativas:', o:['Siempre son una ventaja sin riesgos','Generan caja que puede tapar problemas operativos; si se gasta, faltará cuando caigan las ventas','Indican que hay que pedir más deuda','Solo existen en hipermercados'], a:1, c:0,
  e:'La financiación de anticipos y proveedores desaparece con la caída de ventas.'},
 {q:'En una crisis (caso Fresatrice), ¿qué suele aparecer primero?', o:['Una ampliación de capital','Que se cobra peor, incluso antes de vender menos','Un aumento del margen','Una reducción de existencias'], a:1, c:0,
  e:'Los clientes también sufren y retrasan pagos: primer síntoma de la crisis.'},
 {q:'Beneficio neto 390; fondos propios 1.000. ¿ROE?', o:['3,9 %','39 %','25 %','2,6 %'], a:1, c:1, e:'390 / 1.000 = 39 % (similar a Carrefour 1971).'},
 {q:'Una empresa tiene 15.000 acciones y emite 5.000 nuevas para un socio. ¿Qué porcentaje tendrá el socio?', o:['33 %','25 %','20 %','50 %'], a:1, c:1, e:'5.000 / 20.000 = 25 %.'},
 {q:'Empresa rentable y bien gestionada que compra una nave pagándola con la póliza a corto. ¿Dónde está la causa de su tensión de tesorería?', o:['Rentabilidad','Operaciones','Estructura financiera (FM insuficiente)','No tiene problema'], a:2, c:0,
  e:'Ha financiado un activo permanente con recursos a corto: baja el FM.'},
 {q:'Al prever NOF con el atajo "ventas × NOF/ventas", ¿qué estamos suponiendo?', o:['Que las ventas no cambian','Que se mantienen las políticas de cobro, existencias y pago','Que no hay inflación','Que el FM es cero'], a:1, c:0,
  e:'Si cambian los días (cobro, stock, pago), cambia el porcentaje NOF/ventas.'}
]},
{ titulo: 'Simulacro 2', preguntas: [
 {q:'Ventas 20.000; margen bruto 35 %; gastos operativos 5.000. ¿EBITDA?', o:['7.000','2.000','15.000','1.750'], a:1, c:1, e:'Margen bruto = 7.000. EBITDA = 7.000 − 5.000 = 2.000.'},
 {q:'Activo corriente 2.500; pasivo corriente 2.800. ¿Fondo de maniobra?', o:['300','−300','5.300','0'], a:1, c:1, e:'FM = AC − PC = −300.'},
 {q:'Existencias 900; CMV 5.475 (año de 365 días). ¿Días de existencias?', o:['60','90','16','45'], a:0, c:1, e:'5.475 / 365 = 15 diarios. 900 / 15 = 60 días.'},
 {q:'Compras 2.920.000 € (365 días); plazo pactado 30 días; proveedores en balance 400.000 €. ¿Proveedores forzados?', o:['240.000 €','160.000 €','400.000 €','80.000 €'], a:1, c:1,
  e:'Compra diaria 8.000 €. Normales = 240.000 €. Forzados = 400.000 − 240.000 = 160.000 €.'},
 {q:'¿Cuál de estas operaciones genera fondos?', o:['Comprar maquinaria','Vender un inmovilizado','Pagar dividendos','Reducir la deuda con proveedores'], a:1, c:0, e:'Disminuir un activo libera fondos.'},
 {q:'En el Proyecto Columba, la mayor parte de las NOF son…', o:['Existencias','Clientes','Caja','Proveedores'], a:1, c:0,
  e:'Es una empresa de servicios: casi no tiene stock y cobra a plazos muy largos.'},
 {q:'Margen de contribución anual de un cliente: 12.000 €. Pérdida potencial si impaga su límite: 9.000 €. ¿Tiempo de recuperación?', o:['≈ 4 meses','≈ 9 meses','≈ 16 meses','≈ 12 meses'], a:1, c:1, e:'9.000 / 12.000 = 0,75 años = 9 meses.'},
 {q:'Respecto a las garantías, el consejo del curso a la empresa es…', o:['Ofrecerlas siempre de entrada','No ofrecerlas si no las piden','No aceptarlas nunca','Exigirlas al banco'], a:1, c:0,
  e:'El banco intentará pedirlas; la empresa no debe adelantarse a ofrecerlas.'},
 {q:'Valor de las acciones 4.000; deuda 2.000; EBITDA 1.000. ¿Múltiplo EV/EBITDA?', o:['4×','6×','2×','3×'], a:1, c:1, e:'EV = 4.000 + 2.000 = 6.000. 6.000 / 1.000 = 6×.'},
 {q:'Beneficio 120; amortizaciones 80; principal a devolver este año 250. ¿Puede atender la deuda con lo que genera?', o:['Sí, le sobran 50','No: genera 200 y debe devolver 250','Sí, exactamente','No se puede saber'], a:1, c:1,
  e:'Fondos generados = 200 < 250. Necesitará refinanciar o liberar NOF.'},
 {q:'NOF 2.400; FM 900; póliza disponible 1.200. ¿Situación?', o:['Excedente de 300','Déficit de 300','Déficit de 1.500','Excedente de 2.100'], a:1, c:1,
  e:'Necesario = 1.500; disponible = 1.200; déficit = 300.'},
 {q:'"Retrasar los pagos a proveedores" en un plan de acción es…', o:['Una buena medida operativa','Un síntoma de déficit, no una medida','Una forma de aumentar el FM','Una medida de rentabilidad'], a:1, c:0,
  e:'Negociar más plazo (pactado) sí es una medida; retrasarse es incumplir.'},
 {q:'En Ofipro los fallidos pasan del 0,5 % al 3,5 % de las ventas. ¿Qué efecto tiene?', o:['Mejora la rentabilidad','Reduce la rentabilidad (y el FM)','No afecta a la cuenta de resultados','Reduce las NOF sin coste'], a:1, c:0, e:'Los fallidos son un gasto: reducen el EBITDA.'},
 {q:'¿Por qué el capital riesgo no quiso entrar en Quimitex (Clarity)?', o:['Porque el producto era malo','Por el alto riesgo (negocio en transición, deuda previa, dependencia de un producto) y la dificultad de salida','Porque la empresa no necesitaba dinero','Porque no había demanda'], a:1, c:0,
  e:'Un inversor financiero necesita rentabilidad y una salida clara; aquí había mucho riesgo y control familiar.'},
 {q:'En un cuadro de financiación, una disminución del saldo de clientes es…', o:['Una aplicación','Un origen de fondos','Un gasto','Una inversión'], a:1, c:0, e:'Disminuir un activo es un origen de fondos.'}
]},
{ titulo: 'Simulacro 3', preguntas: [
 {q:'Beneficio 300; amortizaciones 100; clientes +250; existencias +150; proveedores +50; sin inversiones ni deuda. ¿Variación de caja?', o:['+400','+50','−50','+850'], a:1, c:1, e:'300 + 100 − 250 − 150 + 50 = 50.'},
 {q:'¿Qué partida NO forma parte de las NOF?', o:['Clientes','Existencias','Deuda bancaria a corto plazo','Proveedores'], a:2, c:0,
  e:'La deuda bancaria a corto es un recurso negociado: financia las NOF, no forma parte de ellas.'},
 {q:'Datos de 8 meses: ventas 4.800.000 €; clientes sin IVA 1.200.000 €. Usando 240 días, ¿días de cobro?', o:['90','60','120','45'], a:1, c:1,
  e:'Venta diaria = 4.800.000 / 240 = 20.000 €. 1.200.000 / 20.000 = 60 días.'},
 {q:'CMV anual 7.300.000 € (365 días). Si las existencias pasan de 120 a 90 días, ¿cuánto dinero se libera?', o:['300.000 €','600.000 €','2.400.000 €','900.000 €'], a:1, c:1, e:'Consumo diario 20.000 €. 30 días × 20.000 = 600.000 €.'},
 {q:'Si la empresa tiene pérdidas, ¿qué le ocurre al fondo de maniobra?', o:['Aumenta','Disminuye','No varía','Se convierte en NOF'], a:1, c:0, e:'Las pérdidas reducen los fondos propios y por tanto el FM.'},
 {q:'En un modelo como el de Carrefour, al aumentar las ventas…', o:['Aumentan las necesidades de financiación','Aumenta la financiación que genera el negocio','No cambia nada','Aumenta el plazo de cobro'], a:1, c:0, e:'Con NOF negativas, cuanto más vende, más financiación genera.'},
 {q:'La parte permanente (estable) de las NOF debería financiarse con…', o:['Proveedores forzados','Recursos permanentes (FM)','Excedidos en la póliza','Retrasos en nóminas'], a:1, c:0, e:'Lo permanente, con recursos permanentes. Lo estacional, con deuda a corto.'},
 {q:'¿Puede una empresa con pérdidas aumentar su caja en un año?', o:['No, es imposible','Sí, si reduce clientes o existencias, vende activos o se endeuda','Solo si sube precios','Solo si reparte dividendos'], a:1, c:0,
  e:'La caja puede aumentar temporalmente aunque el negocio vaya mal.'},
 {q:'EBITDA 600; gastos financieros 150. ¿Cobertura EBITDA/intereses?', o:['0,25×','4×','90×','6×'], a:1, c:1, e:'600 / 150 = 4 veces: zona de vigilancia.'},
 {q:'BAIT 800; impuestos 30 %; amortizaciones 100; ΔNOF 200; inversiones 300. ¿Flujo de fondos libre?', o:['400','160','−100','560'], a:1, c:1, e:'800 × 0,7 = 560; 560 + 100 − 200 − 300 = 160.'},
 {q:'¿Para qué sirve un scoring de clientes?', o:['Para calcular el IVA','Para decidir de forma consistente si se concede crédito y con qué límite','Para fijar los precios','Para reducir las existencias'], a:1, c:0,
  e:'Pondera experiencia, información financiera, propietarios y sector.'},
 {q:'Desde el punto de vista del banco en Fresatrice, un sector muy cíclico…', o:['Admite mucha deuda','No admite mucha deuda por su alto riesgo operativo','No necesita financiación','Siempre tiene NOF negativas'], a:1, c:0,
  e:'Con beneficios muy variables, una deuda alta puede ser imposible de pagar en la parte baja del ciclo.'},
 {q:'Quimitex: 20.000 acciones antiguas a 300 € más una ampliación de 3 M€ al mismo precio. ¿Valor post-money?', o:['6 M€','9 M€','3 M€','12 M€'], a:1, c:1, e:'6 M€ (pre-money) + 3 M€ aportados = 9 M€.'},
 {q:'ALBOR "crecer mejor": NOF 1.310; FM 400; límite bancario 1.200. ¿Holgura o déficit?', o:['Déficit de 290','Holgura de 290','Holgura de 910','Déficit de 110'], a:1, c:1,
  e:'Necesita 1.310 − 400 = 910 < 1.200. Holgura = 290.'},
 {q:'¿Cuál es la regla de coherencia financiera vista en el curso?', o:['Todo se financia a corto porque es más barato','Lo permanente se financia con recursos permanentes','Las inversiones se pagan con proveedores','El FM siempre debe ser cero'], a:1, c:0,
  e:'Inmovilizado y NOF estables con FP y deuda a largo; puntas estacionales con recursos negociados a corto.'}
]}
]
};

/* =====================================================================
   GENERADOR DE FORMULARIOS · Finanzas Operativas (repaso J. A. Sola)
   Ejecutar la función crearFormularios() UNA sola vez.
   Crea 8 formularios en modo cuestionario dentro de una carpeta de Drive
   y escribe en el registro (Ver > Registros) las URL para compartir.
   ===================================================================== */
function limpiar_(t){ return String(t).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' '); }

function crearForm_(titulo, descripcion, preguntas, carpeta){
  var form = FormApp.create(titulo);
  form.setIsQuiz(true)
      .setDescription(descripcion)
      .setShuffleQuestions(true)
      .setProgressBar(true)
      .setShowLinkToRespondAgain(true)
      .setCollectEmail(false)
      .setConfirmationMessage('¡Enviado! Pulsa "Ver puntuación" para ver tu nota y la explicación de cada pregunta.');
  preguntas.forEach(function(p, k){
    var item = form.addMultipleChoiceItem();
    item.setTitle(limpiar_(p.q) + (p.c ? '  [cálculo]' : ''))
        .setPoints(1)
        .setRequired(false);
    item.setChoices(p.o.map(function(op, i){ return item.createChoice(limpiar_(op), i === p.a); }));
    item.setFeedbackForCorrect(FormApp.createFeedback().setText('Correcto. ' + limpiar_(p.e)).build());
    item.setFeedbackForIncorrect(FormApp.createFeedback().setText('Respuesta correcta: ' + limpiar_(p.o[p.a]) + '. ' + limpiar_(p.e)).build());
  });
  var file = DriveApp.getFileById(form.getId());
  file.moveTo(carpeta);
  return form;
}

function crearFormularios(){
  var carpeta = DriveApp.createFolder('Finanzas Operativas · Formularios de repaso');
  var autor = 'Material de repaso preparado por el tutor José Antonio Sola · PYMEX Sevilla 2026.';
  var salida = [];
  BANCO.modulos.forEach(function(m){
    var f = crearForm_('Finanzas Operativas · ' + m.titulo,
      autor + '\nEntrenamiento por módulo (' + m.preguntas.length + ' preguntas). Ten calculadora a mano: las preguntas marcadas [cálculo] requieren operar. Al enviar verás tu nota y la explicación de cada respuesta.',
      m.preguntas, carpeta);
    salida.push({titulo: m.titulo, url: f.getPublishedUrl(), editar: f.getEditUrl()});
  });
  BANCO.simulacros.forEach(function(s){
    var f = crearForm_('Finanzas Operativas · ' + s.titulo + ' (15 min)',
      autor + '\nSIMULACRO DE EXAMEN: 15 preguntas en 15 minutos, como el examen real. Pon un cronómetro antes de empezar, no mires los apuntes y contesta todas. Al enviar verás tu nota y las explicaciones.',
      s.preguntas, carpeta);
    salida.push({titulo: s.titulo, url: f.getPublishedUrl(), editar: f.getEditUrl()});
  });
  salida.forEach(function(x){ Logger.log(x.titulo + '\n  Compartir: ' + x.url + '\n  Editar:    ' + x.editar); });
  Logger.log('Carpeta en Drive: ' + carpeta.getUrl());
}
