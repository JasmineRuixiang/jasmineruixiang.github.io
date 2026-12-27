---
layout: default
permalink: /blog/
title: Blogs
nav: true
nav_order: 1
pagination:
  enabled: true
  collection: posts
  permalink: /page/:num/
  per_page: 8
  sort_field: date
  sort_reverse: true
  trail:
    before: 1 # The number of links before the current page
    after: 3 # The number of links after the current page
---

<div class="post blog">
{% if paginator.page == 1 or paginator == nil %}

  {% include page_header.liquid title=page.title description=site.blog_description key="manifold" fig="matrix" %}

  {% assign atlas = site.data.atlas.posts %}
  {% assign n = atlas.size %}
  <section class="index" aria-label="All posts by series">
    <p class="index-key">
      All posts, by series. On the right, a filled cell means the post in that row links to the post in that column.
    </p>
    {% for s in site.data.series %}
      {% assign group = atlas | where: "key", s.key %}
      {% if group.size > 0 %}
        <div class="index-series s-{{ s.key }}" id="{{ s.key }}">
          <h2>{{ s.name }}</h2>
          <ol>
            {% for p in group %}
              <li>
                <a href="{{ p.url | relative_url }}"><span class="index-num">{{ p.num }}</span><span class="index-title">{{ p.title }}</span></a>
                <svg class="index-cells" viewBox="0 0 {{ n }} 1" preserveAspectRatio="none" aria-hidden="true">
                  <rect class="self" x="{{ p.i }}" y="0" width="1" height="1"></rect>
                  {% for j in p.links %}<rect class="s-{{ atlas[j].key }}" x="{{ j }}" y="0" width="1" height="1"><title>{{ p.title | escape }} → {{ atlas[j].title | escape }}</title></rect>{% endfor %}
                </svg>
              </li>
            {% endfor %}
          </ol>
        </div>
      {% endif %}
    {% endfor %}
  </section>

  {% if site.display_tags or site.display_categories %}
    <section class="topics">
      <div>
        <h2>Fields</h2>
        <ul>
          {% for category in site.display_categories %}
            <li><a href="{{ category | slugify | prepend: '/blog/category/' | relative_url }}">{{ category }}</a></li>
          {% endfor %}
        </ul>
      </div>
      <div>
        <h2>Tags</h2>
        <ul>
          {% for tag in site.display_tags %}
            <li><a href="{{ tag | slugify | prepend: '/blog/tag/' | relative_url }}">{{ tag }}</a></li>
          {% endfor %}
        </ul>
      </div>
    </section>
  {% endif %}

{% else %}
  {% capture page_label %}Page {{ paginator.page }} of {{ paginator.total_pages }}{% endcapture %}
  {% include page_header.liquid title=page.title description=page_label key="manifold" fig="matrix" %}
{% endif %}

  <section class="recent" id="recent">
    <h2>By date</h2>
    <ul class="post-list">
      {% if page.pagination.enabled %}
        {% assign postlist = paginator.posts %}
      {% else %}
        {% assign postlist = site.posts %}
      {% endif %}
      {% for post in postlist %}
        {% if post.external_source == blank %}
          {% assign read_time = post.content | number_of_words | divided_by: 180 | plus: 1 %}
        {% else %}
          {% assign read_time = post.feed_content | strip_html | number_of_words | divided_by: 180 | plus: 1 %}
        {% endif %}
        {% if post.redirect == blank %}
          {% assign post_url = post.url | relative_url %}
        {% elsif post.redirect contains '://' %}
          {% assign post_url = post.redirect %}
        {% else %}
          {% assign post_url = post.redirect | relative_url %}
        {% endif %}
        <li class="s-{{ post.series_key }}">
          <p class="post-meta">
            {{ post.date | date: '%Y.%m.%d' }}<br>{{ read_time }} min
            {% if post.external_source %}<br>{{ post.external_source }}{% endif %}
          </p>
          <div>
            <h3><a class="post-title" href="{{ post_url }}">{{ post.short_title | default: post.title }}</a></h3>
            <p>{{ post.description }}</p>
          </div>
          <p class="post-list-series">{{ post.series }}{% if post.series_num %} ({{ post.series_num }}){% endif %}</p>
        </li>
      {% endfor %}
    </ul>
    {% if page.pagination.enabled %}
      {% include pagination.liquid %}
    {% endif %}
  </section>
</div>
