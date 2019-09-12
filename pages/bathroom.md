---
title: Bathroom
layout: page
permalink: /bathroom
img:
---

# Steps go here.


  <div class="w-75 mx-auto">

  {% for post in site.posts %}
    {% if page.tags == "Kitchen" %}
            <div class="d-flex flex-row align-self-center">
              <div class="w-25">
                <img src="{{ site.baseurl }}{{ post.image }}" class="img-thumbnail" alt="Image" />
              </div>
            <div>
            <h2>
              <a class="media-link" href="{{ site.baseurl}}{{ post.action.url }}" target="_blank" title="{{ post.title }}">
                {{ post.title }}
              </a>
            </h2>
              </div>
            </div>
  {% endif %}
{% endfor %}
  </div>
