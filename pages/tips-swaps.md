---
title: All Categories
layout: page
permalink: /tips-swaps
---

<div class="w-100 mx-auto">
{% assign sorted = site.tags | reverse %}
    {% if sorted contains 'Kitchen & Food' or 'cleaning' %}
    <div class="d-flex flex-column blogroll-contents">
      <div class="mx-auto blogroll-title-text mt-4 ml-4 mr-4 text-center">
        <a class="media-link" href="{{ site.baseurl}}{{ sorted.url }}" target="_blank" title="{{ sorted.title }}">{{ sorted.title }}
        </a>
      </div>

      <img src="{{ site.baseurl }}{{ post.image }}" class="blogroll-img mx-auto" alt="Image" />

      <div class="mx-auto blogroll-meta">
      <div class="mx-auto sorted-headline pl-5 pr-5 text-center text-secondary">{{ post.headline }}</div>
      <!--<div class="text-secondary mx-auto text-center" style="text-transform: uppercase;">By Erica</div>-->
      </div>

      <a class="media-link mx-auto" href="{{ site.baseurl}}{{ sorted.url }}" target="_blank" title="{{ sorted.title }}">
        <button type="button" class="mt-3 mb-5 btn btn-dark">Read More</button>
      </a>
    </div>



    {% endif %}
</div>
