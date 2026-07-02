---
featured: true
order: 2
title: "Monitorización IoT para maquinaria industrial"
kicker: "IoT · Rust · MQTT"
short: "Dispositivo embebido con firmware en Rust que recoge datos de sensores industriales y los publica en la nube vía MQTT con latencia inferior a 50 ms."
tags: ["Rust", "MQTT", "ARM Cortex-M", "InfluxDB", "Grafana", "Node-RED"]
---

Sistema completo de monitorización para maquinaria industrial: desde el firmware del dispositivo hasta el dashboard en la nube. El objetivo era dar visibilidad en tiempo real de variables críticas (temperatura, vibración, presión) en máquinas que hasta entonces eran completamente opacas.

## El problema

Las máquinas del cliente carecen de cualquier tipo de conectividad. Los operarios detectan fallos únicamente cuando la máquina ya ha parado, lo que genera paradas no planificadas costosas. No existe historial de datos ni forma de correlacionar variables de proceso con averías.

## La solución

Diseñé un dispositivo basado en ARM Cortex-M con firmware escrito en Rust. El firmware lee sensores vía SPI/I2C, aplica un filtro de media móvil para suavizar ruido y publica los datos en un broker MQTT sobre WiFi. En la nube, un pipeline Node-RED almacena en InfluxDB y sirve dashboards en Grafana con alertas configurables por umbral.

## Resultado

Latencia end-to-end inferior a 50 ms. El equipo de mantenimiento detectó dos anomalías de temperatura antes de que derivaran en avería, ahorrando tiempos de parada estimados en varias horas de producción.
