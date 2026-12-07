require 'sanitize'

module CommentHtml
  def sanitize_comment_html(html)
    Sanitize.fragment(html,
      elements: %w[p br strong em del h1 h2 h3 h4 h5 h6 ul ol li blockquote pre code table thead tbody tr th td a],
      attributes: { 'a' => %w[href title] },
      protocols: { 'a' => { 'href' => %w[http https] } })
  end
end

Liquid::Template.register_filter(CommentHtml)
