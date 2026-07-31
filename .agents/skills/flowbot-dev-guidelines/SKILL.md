---
name: flowbot-dev-guidelines
description: Development guidelines and critical context for FlowBot and Nevox. Includes Docker deployment caching rules, Laravel Eloquent casting, AI model standards, and business strategy context.
---
# FlowBot & Nevox Development Guidelines

Este documento captura el contexto crítico, reglas de negocio y peculiaridades técnicas aprendidas durante el desarrollo de FlowBot.

## 1. Docker, Despliegue y Caché de Vistas
- **Código Empaquetado (Baked-in):** La imagen de producción en Docker (`ghcr.io/edixon0602/flowbot:latest`) compila y guarda el código internamente. Los cambios locales o en el host no se reflejan automáticamente.
- **Caché Automático:** El script `docker/entrypoint.sh` ejecuta automáticamente `php artisan view:cache` y otros cachés al iniciar el contenedor en `APP_ENV=production`.
- **Resolución de Errores 500 (Vistas Antiguas):** Si producción arroja errores en archivos compilados dentro de `storage/framework/views`, significa que el contenedor está corriendo una versión vieja de la vista. Limpiar la caché en el host no hace nada (el volumen de código no está montado). Debes asegurarte de que la nueva imagen se haya subido a GHCR y ejecutar:
  ```bash
  docker compose pull
  docker compose up -d --force-recreate
  ```
  *(Nota: Incluso si borras la caché dentro del contenedor, el OPCache de PHP-FPM puede seguir sirviendo el archivo viejo desde la memoria RAM, por lo que reiniciar el contenedor es la solución definitiva).*

## 2. Laravel: Eloquent vs. Query Builder (Casteo de JSON)
- **El Problema:** Al consultar la base de datos localmente usando Query Builder (`DB::table`), las columnas JSON retornan como strings (requiriendo `json_decode()`). Pero en producción/controladores, al usar **Eloquent**, Laravel hace un auto-cast a `array` (por ejemplo, `$casts = ['features' => 'array']`).
- **El Error Fatal:** Usar `json_decode($plan->features, true)` en una variable que ya fue parseada por Eloquent arroja un `TypeError` fatal (`Argument #1 must be of type string, array given`).
- **Mejor Práctica:** En Blade o Controladores, siempre asume que puede venir en cualquier formato utilizando un fallback:
  ```php
  $features = is_array($model->features) ? $model->features : (json_decode($model->features, true) ?? []);
  ```
- **Pruebas de Vistas:** Los scripts de prueba locales para renderizado de vistas siempre deben utilizar Modelos de Eloquent para imitar el comportamiento real en tiempo de ejecución.

## 3. Integraciones de IA (Groq y N8n)
- **Modelos Obsoletos:** `meta-llama/llama-4-scout-17b-16e-instruct` se encuentra descontinuado. No utilizarlo en payloads de N8n.
- **Modelo de Visión (Recomendado):** Para procesamiento multimodal y análisis de imágenes (como extraer números de referencia de capturas de pago en WhatsApp), utiliza **`qwen/qwen3.6-27b`** como estándar en la integración de Groq API.

## 4. Contexto de Negocio e Identidad Visual
- **Marca Principal (White-label):** **NEVOX** (`nevox.pro`).
- **Motor / Producto API:** **FlowBot**.
- **Generación de Documentos/Propuestas:** El diseño, pie de página y títulos comerciales deben llevar el branding de **NEVOX**. Sin embargo, todas las menciones técnicas del producto (la plataforma SaaS, la API, el CRM de chats) se deben referir como **FlowBot**.
- **Estrategia Comercial de WhatsApp API (OTPs y Plantillas):** 
  - NUNCA se debe "alquilar" un número del portafolio comercial a clientes de alto riesgo (ej. aplicaciones políticas) debido a las estrictas políticas de Meta de suplantación de marca y el alto riesgo de bloqueos por reportes de Spam que podrían afectar a toda la WABA comercial.
  - El cliente SIEMPRE debe aportar su propio Business Manager y asociar su tarjeta de crédito para que Meta les cobre el costo de mensajería (conversaciones) directamente.
  - Nevox/FlowBot monetiza mediante una suscripción base mensual + un **fee de enrutamiento API (ej. $0.01 por plantilla)**, logrando margen de ganancia del 100% libre de riesgos financieros.
