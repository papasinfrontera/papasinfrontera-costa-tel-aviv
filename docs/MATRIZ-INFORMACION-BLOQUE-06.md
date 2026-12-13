# Matriz de información — Sprint 02 / Master V1.12.2
Base aprobada para continuar: V1.12.1, commit 6ca5dec74e9f63a748bbf82f5ed5bba7977086ea.
Este documento es un inventario de fuentes y controles, no autorización de publicación ni validación financiera.
| ID | Módulo | Datos a integrar | Fuente prevista | Estado / control | Visibilidad prevista |
|---|---|---|---|---|---|
| IMP-01 | Impacto humano | Viviendas, familias, personas, edificios, impacto acumulado | Modelo humanitario y cronograma | Conciliar unidades, fechas y premisa personas/hogar; distinguir metas de resultados | Resumen público ya visible; ampliación por aprobar |
| TEC-02 | Factibilidad técnica | Sistema túnel, capacidad semanal, superficies, infraestructura | Project Explorer y memoria técnica | Conciliar superficies y rendimientos; no duplicar planos | Resumen público; detalles por aprobar |
| HUM-03 | Modelo humanitario | Origen/destino, complementariedad, multiplicador | Dashboard humanitario privado | Conciliar montos y condiciones Renace | Cifras pendientes de autorización expresa |
| FIN-04 | Factibilidad financiera | Presupuesto, captación, liquidez, sensibilidad | Excel maestro y dashboard privado | Sincronizar versión, comprobar fórmulas y escenarios | Resumen por autorizar; detalle privado |
| CRO-05 | Cronograma y entregas | Grupos, etapas, hitos, fechas, Digital Twin | Cronograma maestro y planos originales | Conciliar fechas y asignación de edificios; no inventar implantación | Proyección pública por aprobar |
| APO-06 | Aportes humanitarios | Categorías, necesidades, cantidades, equivalencias | Cómputos métricos y presupuesto privado | Validar unidades, evitar doble contabilización | Catálogo público por aprobar; datos de donantes privados |
| TRA-07 | Trazabilidad | Ruta de la Luz, evidencias, pasaporte | Modelo conceptual existente | Diferenciar demostración de sistema operativo; validar permisos | Concepto público; registros y documentos restringidos |
| LEG-08 | Legado social | Educación, deporte, Centro Cívico, obras emblemáticas | Equipamiento urbano y memoria técnica | Validar superficies, alcance y presupuesto propio | Concepto público; cifras por aprobar |
## Contrato de datos futuro
Cada registro tendrá ID, fuente exacta, versión, unidad, valor, condición de cálculo, estado de validación, autorización de publicación y fecha de revisión. No almacenar cifras privadas, archivos Excel ni datos personales en este repositorio público. La sincronización se desarrollará en Sprint 11.
## Puerta de aprobación
Sprint 02: ocho pestañas persistentes, controles anterior/siguiente, contador y puntos de navegación, modal institucional con altura consistente y contenido desplazable. Preservar Hero y calculadora. Detener antes del Sprint 03 para revisión del usuario.