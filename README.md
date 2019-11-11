# Jekyll + U.S. Web Design System

This is a [Jekyll theme](https://jekyllrb.com/docs/themes/)

## Installation

1. Install the theme as a Ruby Gem by adding it to your `Gemfile`
   like so:

    ```ruby
    gem 'uswds-jekyll'
    ```

1. Fetch and update your bundled gems by running:

    ```sh
    bundle
    ```

1. Set the `theme` in your site's Jekyll configuration,
   `_config.yml`:

    ```yml
    theme: uswds-jekyll
    ```

You will need to restart your Jekyll server to see the effects.

### Install as a new Jekyll site

1. Create a new Jekyll site:
    ```
    jekyll new
    ```
1. Replace the default `gem "minima", "~> 2.0"` gem with the `uswds-jekyll` gem in your `Gemfile`:

    ```ruby
    gem 'uswds-jekyll', :git => 'https://github.com/18F/uswds-jekyll.git'
    ```

1. Set the `theme` in your site's Jekyll configuration,
   `_config.yml`:

    ```yml
    theme: uswds-jekyll
    ```
1. Fetch and update your bundled gems by running:

    ```sh
    bundle
    ```
1. Run Jekyll `jekyll serve` to build your site locally at http://localhost:4000/

### Development

To develop this theme and/or test it locally:

1. Clone this repo
1. Run Jekyll (`jekyll serve`) in the local clone of this repo;
   **or**
1. Create a new Jekyll project, follow the
   [installation](#installation) instructions, then change your
   `Gemfile` to point at the local clone of this repo:

    ```ruby
    gem 'uswds-jekyll', :path => '../path/to/uswds-jekyll'
    ```

## Layouts

This theme provides the following layouts, which you can use by
setting the `layout` [front matter] on each page, like so:

```yml
---
layout: name
---
```
Supported (optional) front matter for page layouts.

- [page navigation](#page-subnavigation)
- [hero](#hero)
- [tagline intro](#tagline-intro)
- [graphics list](#graphics-list)

### `layout: default`

This is the bare-bones USWDS layout, which does all of the
basic page scaffolding then drops the page content into the
`<main>` element. All of the other layouts "inherit" this one and
provide other features in the content block.

The default layout provides a layout [front matter] hook to add
attributes to the `<main>` element. You can see how this works in
the [page layout](_layouts/page.html#L3-L4).

### `layout: home`

This layout implements the [home page
template](https://designsystem.digital.gov/page-templates/landing/), which
accommodates the following [front matter]:


Check out the YAML front matter in the [home demo
page](demo/home.html) for an example of how to structure it.

### `layout: page`

This layout implements the [document page
template](https://designsystem.digital.gov/page-templates/docs/).

See the [page demo page](demo/page.md) for an example of how this
works, and see [_data/navigation.yml](_data/navigation.yml) for how
to structure named navigation data for your site.

### `layout: post`

This layout is identical to the layout `page` and is included to allow for easier site creation using  `Jekyll new`.

### `layout: project`

This layout is used to show details for an individual project and uses the following front matter.

```yml
layout: project
title: Title of project
permalink: /projects/link-to-project/
description: Project description.
large_image: /path/to/image.ext
small_image: /path/to/image.ext
image_alt: The image alt text
```

To show a listing of projects on a page add `{% include project-list.html %} to the page`

### `layout: team-member`

This layout is used to show details for an individual team member and uses the following front matter.

```yml
layout: team-member
permalink: /team/link-to-team-member/
name: Team member name
image: /path/to/image.ext
job_title: Team member job title
phone: 123-456-7890
email: email@address.gov
```

To show a listing of team members on a page add `{% include team-list.html %} to the page`

[Sass]: http://sass-lang.com/guide
[Jekyll Sass]: https://jekyllrb.com/docs/assets/#sassscss
[front matter]: https://jekyllrb.com/docs/frontmatter/



```<script>
$('#myCollapsible').on('hidden.bs.collapse', function () {
 dispose: true
}) <script>```
