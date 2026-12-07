---
layout: page
title: Projects
permalink: /projects/
---

{% for project in site.projects reversed%}

{% assign project_href = project.url | prepend: site.baseurl | prepend: site.url %}
{% if project.redirect %}
  {% assign project_href = project.redirect %}
{% endif %}

{% if project.img %}
<div class="project">
    <div class="thumbnail">
        <a href="{{ project_href }}"{% if project.redirect %} target="_blank" rel="noopener"{% endif %}>
        <img class="thumbnail" src="{{ project.img | prepend: site.baseurl | prepend: site.url }}"/>
        <span>
            <h1>{{ project.title }}</h1>
            <br/>
            <p>{{ project.description }}</p>
        </span>
        </a>
    </div>
</div>
{% else %}
<div class="project project--text">
    <a class="project-text-card" href="{{ project_href }}"{% if project.redirect %} target="_blank" rel="noopener"{% endif %}>
        <h1>{{ project.title }}</h1>
        <p>{{ project.description }}</p>
    </a>
</div>
{% endif %}

{% endfor %}
