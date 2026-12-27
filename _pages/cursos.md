---
layout: page
permalink: /cursos/
title: Cursos
description: Cursos que he impartido en la Universidad de Costa Rica.
nav: true
nav_order: 3
---

<ul class="lista-academica">
  {% for bloque in site.data.cursos %}
    <li>
      <span class="lista-fecha">{{ bloque.ciclo }}</span>
      <div>
        {% for curso in bloque.cursos %}
          <div><strong>{{ curso.nombre }}</strong> <span class="etiqueta">{{ curso.sigla }}</span></div>
        {% endfor %}
      </div>
    </li>
  {% endfor %}
</ul>
