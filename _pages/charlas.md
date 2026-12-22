---
layout: page
permalink: /charlas/
title: Charlas
description: Charlas, seminarios, pósteres y participación en eventos académicos.
nav: true
nav_order: 4
---

{% assign por_anio = site.data.charlas | group_by: "anio" %}
{% for grupo in por_anio %}

  <h2>{{ grupo.name }}</h2>
  <ul class="lista-academica">
    {% for c in grupo.items %}
      <li>
        <span class="lista-fecha">{{ c.mes }}</span>
        <div>
          <strong>{{ c.titulo }}</strong>
          <br>{{ c.evento }}.{% if c.lugar %} {{ c.lugar }}.{% endif %}{% if c.tipo %} <span class="etiqueta">{{ c.tipo }}</span>{% endif %}
        </div>
      </li>
    {% endfor %}
  </ul>
{% endfor %}

<h2>Participación en otros eventos</h2>
<ul class="lista-academica">
  {% for e in site.data.eventos %}
    <li>
      <span class="lista-fecha">{{ e.mes }} {{ e.anio }}</span>
      <div>
        <strong>{{ e.evento }}</strong>
        <br>{{ e.lugar }}.{% if e.tipo %} <span class="etiqueta">{{ e.tipo }}</span>{% endif %}
      </div>
    </li>
  {% endfor %}
</ul>
