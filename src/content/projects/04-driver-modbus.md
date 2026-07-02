---
order: 4
title: "Driver MODBUS para sensor de presión"
kicker: "Embebido · C · RTOS"
short: "Firmware bare-metal en C con RTOS para sensor de presión piezoeléctrico, con driver MODBUS RTU propio sobre RS-485 y calibración automática al arranque."
tags: ["C", "FreeRTOS", "MODBUS RTU", "RS-485", "DMA", "ARM Cortex-M0"]
---

El hardware de un cliente utilizaba un sensor de presión piezoeléctrico con un microcontrolador ARM Cortex-M0 propio. Los drivers genéricos disponibles tenían problemas de timing con el hardware específico y no soportaban la rutina de calibración requerida. El proyecto fue desarrollar el stack completo desde el driver ADC hasta la capa MODBUS.

## El problema

El driver comercial fallaba esporádicamente en lecturas rápidas (≥10 Hz) por un problema de timing entre la conversión ADC y la transmisión RS-485 en half-duplex. Además, el sensor requiere una secuencia de calibración al arranque que el driver genérico no implementaba.

## La solución

Reescribí el driver en C puro bajo FreeRTOS. Implementé el control de dirección RS-485 mediante un GPIO sincronizado con interrupciones DMA, eliminando el race condition. La calibración automática aplica una regresión lineal sobre 16 puntos de referencia almacenados en flash.

## Resultado

Cero fallos de comunicación en pruebas de 72 h continuas a 20 Hz. El tiempo de arranque con calibración completa es de 1,8 s. El código fue integrado en el producto final del cliente.
