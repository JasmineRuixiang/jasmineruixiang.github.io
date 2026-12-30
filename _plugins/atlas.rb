# Builds the cross-reference map of the blog from the `post_url` links inside posts.
#
# Every post gets: series_key, series_num, short_title, atlas_i (its column in the
# matrix), words, read_min, links_to and linked_from. The ordered list is site.data.atlas.posts.
# Series names, order and colour keys live in _data/series.yml.
module Atlas
  LINK = /\{%-?\s*post_url\s+(\S+?)\s*-?%\}/
  # "Manifold and Riemannian Geometry (X+1): Connections" -> num "X+1", title "Connections"
  NUMBERED = /\A.*?[(\[](\d+|X(?:\+\d+)?)[)\]]\s*:\s*(.+)\z/m

  # What a reader skips or takes in at a glance. Each formula counts as one word.
  MATH = /\$\$.*?\$\$|(?<!\\)\$[^$\n]+\$/m
  MARKUP = /\{%.*?%\}|\{\{.*?\}\}|<!--.*?-->|<[^>\n]+>|\]\([^)\s]*\)/m
  WORDS_PER_MINUTE = 180

  class Generator < Jekyll::Generator
    safe true
    priority :highest

    def generate(site)
      series = site.data["series"] || []
      posts = site.posts.docs
      posts.each { |post| describe(post, series) }

      ordered = posts.sort_by { |p| [series_rank(p, series), number_rank(p), p.date] }
      by_name = ordered.to_h { |p| [p.basename_without_ext, p] }
      ordered.each_with_index { |p, i| p.data["atlas_i"] = i }

      targets = ordered.to_h do |p|
        [p, p.content.scan(LINK).flatten.uniq.map { |name| by_name[name] }.compact - [p]]
      end
      ordered.each do |p|
        p.data["links_to"] = targets[p].map { |t| entry(t) }
        p.data["linked_from"] = ordered.select { |q| targets[q].include?(p) }.map { |q| entry(q) }
      end

      by_date = ordered.sort_by(&:date)
      site.data["atlas"] = {
        "posts" => ordered.map { |p| entry(p).merge("links" => targets[p].map { |t| t.data["atlas_i"] }, "order" => by_date.index(p)) },
        "link_count" => targets.values.sum(&:size),
      }
    end

    private

    def describe(post, series)
      known = series.find { |s| s["name"] == post.data["series"].to_s.strip }
      num, short = post.data["title"].to_s.match(NUMBERED)&.captures
      post.data["series_key"] = known ? known["key"] : "misc"
      post.data["series_num"] = num
      count = post.content.gsub(MATH, " x ").gsub(MARKUP, " ").scan(/[[:alnum:]][[:alnum:]'’\-]*/).size
      post.data["words"] = count.to_s.reverse.scan(/\d{1,3}/).join(",").reverse
      post.data["read_min"] = (count / WORDS_PER_MINUTE.to_f).ceil
      post.data["short_title"] = short ? short.strip.sub(/\A[[:lower:]]/, &:upcase) : post.data["title"].to_s.strip
    end

    def series_rank(post, series)
      series.index { |s| s["key"] == post.data["series_key"] } || series.size
    end

    # 1, 2, ... come first, then X, X+1, ...
    def number_rank(post)
      num = post.data["series_num"]
      return 0 unless num
      num.start_with?("X") ? 1000 + num.delete("X+").to_i : num.to_i
    end

    def entry(post)
      {
        "i" => post.data["atlas_i"],
        "title" => post.data["short_title"],
        "num" => post.data["series_num"],
        "key" => post.data["series_key"],
        "series" => post.data["series"].to_s.strip,
        "url" => post.url,
      }
    end
  end
end
