---
title: Where to Shop in Amsterdam
layout: page
permalink: /map
---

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
</div>

<!--
  <div class="d-flex flex-column mb-5">
    <div class="card-group mt-5 mb-5 pb-5 flex-wrap">
      {% for store in site.data.locations.markers limit:4 %}
      <div class="card m-1 p-1 w-25" style="background-color: #fff;">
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


<div class="d-flex flex-column align-items-center pt-5 mt-5 store-collapse-button">
  <p>
    <button class="btn btn-primary" type="button" data-toggle="collapse" data-target="#collapseExample" aria-expanded="false" aria-controls="collapseExample">
      Read More Stores
    </button>
  </p>
  <div class="collapse mb-5" id="collapseExample">
    <div class="card-group mt-5 mb-5 pb-5">
      {% for store in site.data.locations.markers reversed  %}
      <div class="card m-1 p-1" style="background-color: #fff;">
        <img class="img-thumbnail" src="{{ site.baseurl }}{{ store.img }}" alt="Card image cap" />
        <div class="card-body mb-5 pb-5">
          <h5 class="card-title">{{ store.name }}</h5>
          <p class="card-text">{{ store.type }}</p>
          <p class="card-text">{{ store.desc | truncate: 100 }}.</p>
          <a href="{{ site.baseurl }}{{ store.url }}" class="btn btn-dark mb-5">Read More</a>
        </div>
      </div>
      {% endfor %}
      </div>
    </div>
  </div>
-->

<br>
<br>
  <div class="d-flex flex-column">
{% include embeds/leafletmap.html data=site.data.locations %}
  </div>
