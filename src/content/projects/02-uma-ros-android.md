---
featured: true
order: 2
title: "UMA-ROS-Android · El móvil del rescatador como nodo ROS"
kicker: "Robótica de rescate · Android · TFM"
short: "App Android open-source que convierte cualquier smartphone en un nodo sensor de una red robótica ROS: cámara HD, audio, IMU y GPS publicados en tiempo real."
tags: ["ROS", "rosjava", "Android", "Java", "IoRT", "Cloud Robotics"]
links:
  - ["GitHub", "https://github.com/gruizmudarra/uma-ros-android"]
---

Trabajo Fin de Máster desarrollado en el Departamento de Ingeniería de Sistemas y Automática de la Universidad de Málaga, en colaboración con las Jornadas Internacionales UMA sobre Seguridad, Emergencias y Catástrofes. Título oficial: «Integración de sensores 5G con ROS para misiones de respuesta a emergencias».

## El problema

En una misión de rescate conviven humanos, vehículos terrestres (UGV) y drones (UAV). Los robots publican sus datos en ROS, pero los agentes humanos —los que más contexto tienen sobre el terreno— quedan fuera de esa red. Instrumentarlos con hardware dedicado es caro y lento de desplegar.

## La solución

Cada rescatador ya lleva encima un equipo de sensores completo: su móvil. Desarrollé una app Android open-source, sobre rosjava, que publica cámara HD, audio, IMU y GPS del dispositivo como topics ROS estándar, funcionando tanto en LAN como en WAN. Cualquier agente de la misión —humano, UGV o UAV— se convierte así en un nodo más de la red, dentro del concepto de IoRT y Cloud Robotics.

## Resultado

La app quedó publicada como software libre y el departamento continuó la línea de trabajo, portándola a ROS 2 como UMA-ROS2-Android.
