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


  <div class="d-flex flex-column">
  <h5 class="text-center">Featured Shops</h5>
    <div class="card-group flex-wrap">
      {% for store in site.data.locations.markers limit:4 %}
      <div class="card m-1 p-1" style="background-color: #fff;">
        <img class="card-img-top img-thumbnail" src="{{ site.baseurl | append: '{{ store.img }}'" alt="Card image cap" />
        <div class="card-body">
          <h5 class="card-title-map">{{ store.name }}</h5>
          <p class="card-text">{{ store.type }}</p>
          <p class="card-text">{{ store.desc | truncate: 70 }}.</p>
          <a href="{{ site.baseurl }}{{ store.url }}" class="btn btn-dark" style="color: #fff;" target="_blank;" >Read More</a>
        </div>
      </div>
      {% endfor %}
    </div>
  </div>


<div class="d-flex flex-row justify-content-center">
  <div class="flex-item">
    <button class="btn btn-primary align-self-center" type="button" data-toggle="collapse" data-target=".multi-collapse" aria-expanded="false" aria-controls="multiCollapseExample1 multiCollapseExample2">View More</button>
  </div>
</div>

<div class="d-flex flex-column">

<div class="row">
{% assign store_data = site.data.locations.markers | uniq %}
{% assign store_titles = store_data | map: 'name' | uniq %}

{% for title in store_titles offset: 4 %}
  {% assign places = store_data | where: 'name', title %}
  {% assign place = places | first %}

  <div class="col-12 col-md-3">
    <div class="collapse multi-collapse" id="multiCollapseExample1">
      <div class="card card-body">
        <h5 class="card-title-map">{{ place.name }}</h5>
        <img class="img-thumbnail" src="{{ site.baseurl }}{{ place.img }}" alt="Card image cap" />
        <p class="card-text">{{ place.type }}</p>
        <p class="card-text">{{ place.desc | truncate: 80 }}.</p>
        <a href="{{ site.baseurl }}{{ place.url }}" class="btn btn-dark" style="color: #fff;" target="_blank;">Read More</a>
      </div>
    </div>
  </div>
{% endfor %}

</div>
  <div class="map-section">
    <div class="d-flex flex-column">
  {% include embeds/leafletmap.html data=site.data.locations %}
    </div>
  </div>

</div>
