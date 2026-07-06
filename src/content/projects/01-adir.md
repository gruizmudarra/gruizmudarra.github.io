---
featured: true
order: 1
title: "ADIR · Decisiones autónomas en cruces y rotondas"
kicker: "Robótica · Visión · TFG"
short: "Sistema que permite a un coche autónomo a escala 1:10 reconocer el escenario del circuito y planificar su trayectoria en tiempo real."
tags: ["ROS 1", "Gazebo", "Computer Vision", "C++", "Bézier / Splines", "Control proporcional"]
links:
  - ["GitHub", "https://github.com/grob0/adir"]
  - ["Artículo", "https://gruizmudarra.github.io/blog/adir/"]
---

Trabajo Fin de Grado desarrollado en el Autonomous Driving Challenge (UPC · CARNET · SEAT). Dos años construyendo el stack de toma de decisiones para un vehículo autónomo a escala en un circuito urbano con intersecciones y rotondas.

## El problema

El coche seguía líneas pintadas en el suelo mediante visión por computador, pero carecía de lógica para actuar en intersecciones: cruces, rotondas e incorporaciones. Sin ese sistema, el vehículo se bloqueaba o tomaba rutas incorrectas.

## La solución

Desarrollé un nodo ROS que clasifica el contexto del circuito combinando odometría y la geometría de las líneas detectadas. Al identificar un cruce o rotonda, activa un planificador específico que genera trayectorias suaves con curvas de Bézier y splines. Un segundo nodo sigue esa trayectoria con un controlador proporcional de orientación.

## Resultado

El coche completó el circuito de forma totalmente autónoma, tomando decisiones coherentes en cada intersección. Implementado en ROS 1 y validado sobre el simulador Gazebo.
