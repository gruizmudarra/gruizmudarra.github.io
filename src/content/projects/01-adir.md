---
featured: true
order: 1
title: "ADIR · Decisiones autónomas en cruces y rotondas"
kicker: "Robótica · Visión · TFG"
short: "Sistema que permite a un coche autónomo a escala 1:10 reconocer el escenario del circuito y planificar su trayectoria en tiempo real."
tags: ["ROS 1", "Gazebo", "Computer Vision", "C++", "Bézier / Splines", "Control proporcional"]
links:
  - ["GitHub", "https://github.com/gruizmudarra/adir"]
---

Trabajo Fin de Grado desarrollado en el Autonomous Driving Challenge (UPC · CARNET · SEAT). Dos años construyendo el stack de toma de decisiones para un vehículo autónomo a escala en un circuito urbano con intersecciones y rotondas.

## El problema

El coche sabía seguir una línea pintada en el suelo mediante visión por computador, y mientras el circuito fuera un trazado continuo aquello funcionaba. El problema aparecía en las intersecciones: en un cruce, una rotonda o una incorporación deja de haber una única línea que seguir, de manera que el vehículo se bloqueaba o tomaba la salida equivocada. Faltaba, en el fondo, la capa que decide.

## La solución

Desarrollé un nodo ROS que clasifica en qué parte del circuito se encuentra el coche combinando la odometría con la geometría de las líneas detectadas. Cuando reconoce un cruce o una rotonda, activa un planificador específico que genera la trayectoria con curvas de Bézier y splines, con el fin de que el paso por la intersección sea suave y no una sucesión de tramos rectos. Un segundo nodo se encarga de seguir esa trayectoria mediante un controlador proporcional de orientación.

## Resultado

El coche completó el circuito de forma totalmente autónoma y tomando decisiones coherentes en cada intersección. Todo se implementó sobre ROS 1 y se validó en el simulador Gazebo.
