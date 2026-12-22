---
layout: page
permalink: /investigacion/
title: Investigación
description: Sistemas dinámicos, teoría ergódica y aprendizaje automático aplicado.
nav: true
nav_order: 1
---

## Exponentes de Lyapunov

Los exponentes de Lyapunov miden qué tan rápido se separan, o se acercan, las trayectorias de un sistema que empiezan muy cerca una de otra. Un exponente positivo es una de las señales del caos: dos condiciones iniciales casi iguales terminan en futuros muy distintos.

{% include lorenz.liquid %}

Mi trabajo se centra en el **problema de continuidad**: si el sistema cambia un poco, ¿cambian poco sus exponentes? He estudiado esta pregunta para cociclos sobre dinámicas parcialmente hiperbólicas y para productos aleatorios de matrices, incluido el caso de medidas con soporte no compacto. También he trabajado en condiciones que garantizan una dependencia más regular, analítica o de tipo Hölder.

## Estados de equilibrio

Los estados de equilibrio son las medidas invariantes que mejor describen un sistema dinámico desde el punto de vista de la termodinámica. Junto con Carlos F. Álvarez y Régis Varão estudié su existencia y unicidad para difeomorfismos parcialmente hiperbólicos del toro de dimensión cuatro que son isotópicos a un mapa de Anosov.

## Matemática aplicada

Investigo el uso de modelos de aprendizaje automático para pronosticar caudales extremos, tanto mínimos como máximos, en colaboración con el Instituto Costarricense de Electricidad (ICE). También he participado en investigación sobre sistemas de producción en el contexto de la industria 4.0 con herramientas de aprendizaje profundo, y trabajo en matemática actuarial y en la valuación de obligaciones según la NIC 19.

## Proyectos

<ul class="lista-academica">
  {% for p in site.data.cv.cv.sections["Proyectos de investigación"] %}
    <li>
      <span class="lista-fecha">{{ p.start_date }}{% if p.end_date != p.start_date %}–{{ p.end_date }}{% endif %}</span>
      <div>
        <strong>{{ p.company }}</strong>
        <br>{{ p.position }}
      </div>
    </li>
  {% endfor %}
</ul>
