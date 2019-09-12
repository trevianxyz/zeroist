---
title: On the Go
layout: page
permalink: /on-the-go
img:
---

<div class="w-100 mx-auto">
{% assign sorted = site.posts | reverse %}
  {% for blogpost in sorted %}
    {% if blogpost.tags contains 'On the go' %}
         {% include blogroll-layout.html %}
    {% endif %}
  {% endfor %}
</div>
