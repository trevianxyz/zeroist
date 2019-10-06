---
title: Where to Shop in Amsterdam
layout: page
permalink: /map
---

<!--
{% assign data = site.data.locations.markers | uniq %}
<div class="slicky-slider">
  {% for store in data %}
  <div class="col">
    <a href="{{ site.baseurl }}{{ store.url }}"> <img src="{{ site.baseurl }}{{ store.img }}" class="rounded">
    <h5 class="card-title">{{ store.name }}</h5>
    </a>
    <p class="card-text">{{ store.type }}</p>
    <p class="card-text">{{ store.desc | truncate: 100 }}</p>
    <a href="{{ site.baseurl }}{{ store.url }}" class="btn btn-dark" style="color: #fff;">Read More</a>
  </div>
  {% endfor %}
</div> -->


  <div class="d-flex flex-column mb-5">
    <div class="card-group flex-wrap">
      {% for store in site.data.locations.markers limit:4 %}
      <div class="card m-1 p-1 w-25" style="background-color: #fff;">
        <img class="img-thumbnail" src="{{ site.baseurl }}{{ store.img }}" alt="Card image cap" />
        <div class="card-body">
          <h5 class="card-title">{{ store.name }}</h5>
          <p class="card-text">{{ store.type }}</p>
          <p class="card-text">{{ store.desc | truncate: 70 }}.</p>
          <a href="{{ site.baseurl }}{{ store.url }}" class="btn btn-dark" style="color: #fff;" target="_blank;" >Read More</a>
        </div>
      </div>
      {% endfor %}
    </div>
  </div>


<div class="container" id="all-stores">
  <button class="btn btn-primary" type="button" data-toggle="collapse" data-target="#collapseExample" aria-expanded="false" aria-controls="collapseExample">
      View More Stores
  </button>

  <div class="collapse" id="collapseExample">
      <div class="d-flex flex-row-reverse flex-wrap">
    {% assign store_data = site.data.locations.markers | uniq %}
        {% for place in store_data %}
    <div class="w-25">
      <div class="card m-1 p-1" style="background-color: #fff;">
        <img class="img-thumbnail" src="{{ site.baseurl }}{{ place.img }}" alt="Card image cap" />
        <div class="card-body mb-5">
          <h5 class="card-title">{{ place.name }}</h5>
          <p class="card-text">{{ place.type }}</p>
          <p class="card-text mb-5">{{ place.desc | truncate: 70 }}.</p>
          <a href="{{ site.baseurl }}{{ place.url }}" class="btn btn-dark mb-5" style="color: #fff;" target="_blank;">Read More</a>
        </div>
      </div>
    </div>
  {% endfor %}
      </div>
    </div>
</div>


<br>
<br>
<div class="container">
  <div class="d-flex flex-column mt-5">
{% include embeds/leafletmap.html data=site.data.locations %}
  </div>
</div>
