---
title: Where to Shop in Amsterdam
layout: page
permalink: /map
---

  <div class="d-flex flex-column">
    <div class="card-group mt-5 mb-5 pb-5 flex-wrap">
      {% for store in site.data.locations.markers limit:3 %}
      <div class="card m-1 p-1" style="background-color: #fff;">
        <img class="img-thumbnail" src="{{ site.baseurl }}{{ store.img }}" alt="Card image cap" />
        <div class="card-body mt-5 mb-5 pb-5">
          <h5 class="card-title">{{ store.name }}</h5>
          <p class="card-text">{{ store.type }}</p>
          <p class="card-text">{{ store.desc | truncate: 100 }}.</p>
          <a href="{{ site.baseurl }}{{ store.url }}" class="btn btn-dark">Read More</a>
        </div>
      </div>
      {% endfor %}
    </div>
  </div>
<br>
<br>
  <div class="d-flex flex-column m-5 p-5">
{% include embeds/leafletmap.html data=site.data.locations %}
  </div>
