---
title: Bath & Beauty Tips & Swaps
layout: page
permalink: /bath-beauty
img:
---


<div class="w-100 mx-auto">
{% assign sorted = site.posts | reverse %}
  {% for blogpost in sorted %}
    {% if blogpost.tags contains 'bathBeauty' %}
         {% include blogroll-layout.html %}
    {% endif %}
  {% endfor %}
</div>
