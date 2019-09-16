---
title: The Zeroist Method
layout: page
permalink: /zeroist-method-to-tackling-waste
---


<div class="d-flex page-layout">
<div class="d-flex method-img-div d-none d-lg-block">
  <img src="{{ site.baseurl }}/assets/img/page-imgs/get-started.jpg" class="method-main d-none d-md-block" />
</div>
  <div class="d-flex page-text">
  <h3 class="para">Tackling the “Getting Started” Hump</h3>
  <p class="para">
Zero waste is a series of small and simple changes that when done consistently, add up to a lifestyle. But, with so much single-use plastic in our faces at all times, doing things consistently can sometimes be a challenge.

Through ‘zero-wasting’ my own life, and helping others do the same, I’ve developed a simple method to systematically and radically reduce the waste at home and on the go in just a few months. My method is about making simple changes – starting with easy swaps and moving towards changes that require a little more time and thought – to radically reduce everyday waste, particularly single-use, disposable plastics.

And while I know everyone’s path is a little different, having a method that breaks it down definitely makes getting started easier!
  </p>
</div>
</div>


<hr>

<div class="w-75 mx-auto">
<h5> THE ZEROIST METHOD </h5>
  {% for step in site.data.zerosteps.steps %}
  <div class="d-flex page-layout">
  <div class="ml-auto steps-img-div">
      <img src="{{ site.baseurl }}{{ step.image }}" class="img-thumbnail" alt="Image" />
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
