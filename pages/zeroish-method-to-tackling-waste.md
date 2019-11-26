---
title: The Zeroish Living Method
layout: page
permalink: /zeroish-living-method-to-tackling-waste
---

<div class="row">
<div class="col-sm-12 col-md-4 method-img-div">
  <img src="{{ site.baseurl }}/assets/img/page-imgs/new-methods-img.png" class="method-main" />
</div>
<div class="col-sm-12 col-md-8">
  <h3 class="para">Tackling the “Getting Started” Hump</h3>
  <p class="para"> Zeroish Living is a series of small and simple changes that when done consistently, add up to a lifestyle. But, with so much single-use plastic in our faces at all times out there, doing things consistently can sometimes be a challenge. Through ‘zero-wasting’ my own life, and helping others do the same, I’ve developed a simple method to systematically and radically reduce waste at home and on the go in just a few months. My method is about making simple changes – starting with easy swaps of single-use, disposable plastics, and moving towards ones that require more effort but will radically reduce everyday waste. I know that everyone’s path is a little different, but a method to break it down makes zero waste choices easier!
  </p>
</div>
</div>

<hr>
<div class="w-75 mx-auto">
<h5> THE ZEROISH LIVING METHOD </h5>
  {% for step in site.data.zerosteps.steps %}
  <div class="d-flex page-layout">
  <div class="ml-auto steps-img-div">
      <img src="{{ site.baseurl }}/{{ step.image }}" class="img-thumbnail" alt="Image" />
  </div>
  <div class="mr-auto page-text">
        <h2 class="para-header">
        <a class="media-link" href="{{ site.baseurl}}{{ step.action.url }}" target="_blank" title="{{ step.title }}">
        Step {{ step.order }}: {{ step.title }}
        </a>
    </h2>
  </div>
  </div>
  {% endfor %}
</div>
