# Kramdown reads any "|" in a paragraph as a table separator, even inside $$...$$,
# so "$$|v| = 1$$" in running text turns into a broken table. Before parsing, write
# the bars inside math as \vert and \Vert, which render the same.
module MathPipes
  # Code comes first in the alternation so that it is matched, and left alone.
  CODE = /^(?:```|~~~).*?^(?:```|~~~)|`[^`\n]+`/m
  MATH = /\$\$.*?\$\$|(?<!\\)\$[^$\n]+\$/m

  def self.escape(text)
    text.gsub(/#{CODE}|(#{MATH})/m) do |match|
      next match if Regexp.last_match(1).nil? || match.include?("\\begin{array}")

      match.gsub("\\|", "\\Vert ").gsub("|", "\\vert ")
    end
  end
end

Jekyll::Hooks.register :posts, :pre_render do |post|
  post.content = MathPipes.escape(post.content) if post.extname == ".md"
end
