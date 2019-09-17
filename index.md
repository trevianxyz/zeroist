---
layout: home
---



<div class="d-flex flex-column">
{% include components/carousel.html %}
{% include components/3-cards.html %}
{% include slick-slider.html %}
</div>

<!--{% include components/card-deck-slider.html %} -->
{% include components/jumbotron-hero.html %}

<div class="d-flex flex-column justify-content-center">
<div class="header-title mx-auto" style="font-size: 2rem; font-family: Volkhov 700;">Meet Erica</div>
<a class="mx-auto" href="{{ site.baseurl | append: '/meet-erica' }}">
<img src="{{ site.baseurl | append: '/assets/img/homepage_bio.png' }}" class="beeka-pic rounded-circle mx-auto" width="250" height="250" focusable="false"></a>
<p class="mx-auto pt-3">Founder of the Zeroist.</p>
<p class="mx-auto">Living an imperfect zero waste life with her husband and three kids in Amsterdam.</p>
<!--<p class="mx-auto">Read more about Erica <a href="/meet-erica">here</a>.</p>-->
</div>
