---
title: The Zeroist Method
layout: page
permalink: /zeroist-method-to-tackling-waste
img:
---

# Tackling the “Getting Started” Hump

<div class="d-flex flex-row mb-5">
  <img src="{{ site.baseurl }}/assets/img/page-imgs/get-started.jpg" width="20%" />
    <div class="m-4 p-4">
Zero waste is a series of small and simple changes that when done consistently, add up to a lifestyle. But, with so much single-use plastic in our faces at all times, doing things consistently can sometimes be a challenge.

Through ‘zero-wasting’ my own life, and helping others do the same, I’ve developed a simple method to systematically and radically reduce the waste at home and on the go in just a few months. My method is about making simple changes – starting with easy swaps and moving towards changes that require a little more time and thought – to radically reduce everyday waste, particularly single-use, disposable plastics.

And while I know everyone’s path is a little different, having a method that breaks it down definitely makes getting started easier!
  </div>
</div>

<hr />

#### The Zeroist Method

<div class="w-75 mx-auto">

<article>
  {% for step in site.data.zerosteps.steps %}
          <div class="d-flex flex-row justify-content-between">
            <div class="w-25">
              <img src="{{ site.baseurl }}{{ step.image }}" class="img-thumbnail" alt="Image" />
            </div>
          <div>
          <h2 class="align-item-end">
            <a class="media-link" href="{{ site.baseurl}}{{ step.action.url }}" target="_blank" title="{{ step.title }}">
              Step {{ step.order }}: {{ step.title }}
            </a>
          </h2>
            </div>
          </div>
        {% endfor %}
  </article>
</div>

  <div class="header-text text-center">Steps</div>
<div class="d-flex popular">
   <div class="d-flex justify-content-center customer-logos slider">
     {% for item in site.data.zerosteps.steps limit:4 %}
    <div class="col-3">
    <div class="slide">
      <h6 class="font-weight-bold">Step {{ item.order }}</h6>
      <h4 class="font-weight-bold">{{ item.title }}</h4>
      <a href="{{ item.action.url }}"> <img src="{{ item.image }}" class="rounded"> </a>
    </div>
    </div>
  {% endfor %}
   </div>
</div>
