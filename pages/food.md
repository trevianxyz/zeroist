---
title: Food Tips & Swaps
layout: page
permalink: /food
img:
---



<div class="w-100 mx-auto">
{% assign sorted = site.posts | reverse %}
  {% for blogpost in sorted %}
    {% if blogpost.tags contains 'Food' %}
         {% include blogroll-layout.html %}
    {% endif %}
  {% endfor %}
</div>
