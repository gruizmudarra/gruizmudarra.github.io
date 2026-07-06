---
order: 5
title: "Análisis de series temporales de sensores"
kicker: "Datos · Python · Visualización"
short: "Pipeline de ingesta, limpieza y visualización de datos de sensores industriales, con detección automática de anomalías basada en z-score adaptativo."
tags: ["Python", "Pandas", "InfluxDB", "Grafana", "Z-score", "TimeSeries"]
---

Herramienta interna desarrollada para el equipo de mantenimiento de una planta. Los ingenieros tenían acceso a logs en CSV sin ninguna forma de visualizarlos ni correlacionarlos entre si. El objetivo era pasar de datos en bruto a insights accionables en el menor tiempo posible.

## El problema

Los datos de sensores se exportaban manualmente a CSV cada día y se analizaban en hojas de cálculo. El proceso tardaba horas, no permitía correlacionar más de dos variables a la vez y no detectaba anomalías de forma automática.

## La solución

Pipeline en Python con Pandas para ingesta y normalización de los CSV, detección de anomalías con z-score adaptativo (ventana deslizante de 30 minutos) y exportación a InfluxDB. Los dashboards en Grafana permiten al equipo comparar variables de distintas máquinas y hacer zoom hasta el nivel de milisegundos.

## Resultado

El tiempo de análisis diario pasó de ~3 horas a menos de 10 minutos. La detección de anomalías automática identificó un patrón de vibración recurrente que correlacionaba con fallos de rodamientos, permitiendo sustituirlos de forma preventiva.
