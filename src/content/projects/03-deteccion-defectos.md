---
featured: true
order: 3
title: "Detección de defectos en línea de producción"
kicker: "Visión · Python · ML"
short: "Pipeline de inspección visual automática que clasifica piezas defectuosas en menos de 80 ms por fotograma, integrado directamente en el PLC de la línea."
tags: ["Python", "OpenCV", "PyTorch", "NVIDIA Jetson", "Modbus TCP", "albumentations"]
---

Sistema de inspección automática para una línea de fabricación de componentes mecánicos. La inspección manual era el cuello de botella del proceso: lenta, subjetiva y con una tasa de falsos negativos inaceptable para el cliente.

## El problema

Los operarios inspeccionaban manualmente cada pieza buscando rayaduras, rebabas y defectos dimensionales. El proceso era lento (un operario cada 3–5 segundos por pieza), cansado y generaba inconsistencias entre turnos. El rechazo de piezas defectuosas llegaba tarde al proceso, encareciendo las reposiciones.

## La solución

Developé un pipeline con OpenCV para segmentación y extracción de características geométricas, complementado con un clasificador entrenado con PyTorch sobre un dataset sintético aumentado con albumentations. La inferencia corre en una NVIDIA Jetson conectada vía Modbus TCP al PLC de la línea, que activa el rechazo automático de la pieza.

## Resultado

Tiempo de inspección de 80 ms por pieza. Precisión del 97,3 % sobre el conjunto de validación. El sistema opera en turno continuo sin intervención humana en la inspección.
