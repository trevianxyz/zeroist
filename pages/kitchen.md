---
title: Kitchen Tips & Swaps
layout: page
permalink: /kitchen
img:
---

# Steps go here.


<div class="w-100 mx-auto">
{% assign sorted = site.posts | reverse %}
  {% for blogpost in sorted %}
    {% if blogpost.tags contains 'Kitchen' %}
        <div class="d-flex flex-row align-self-center">
          <div class="w-25">
            <img src="{{ site.baseurl }}{{ blogpost.image }}" class="img-thumbnail" alt="Image" />
          </div>
          <div>
            <h2>
              <a class="media-link" href="{{ site.baseurl}}{{ blogpost.action.url }}" target="_blank" title="{{ post.title }}">
                {{ blogpost.title }}
              </a>
            </h2>
          </div>
        </div>
    {% endif %}
  {% endfor %}
</div>
