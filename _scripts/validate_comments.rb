require 'yaml'
require 'uri'
require 'nokogiri'

site = YAML.safe_load_file('_config.yml')
backend = YAML.safe_load_file('staticman.yml').fetch('comments')
credentials = %w[siteKey secret]
unless backend.dig('reCaptcha', 'enabled') == true && credentials.all? do |key|
  value = site.dig('reCaptcha', key)
  value.is_a?(String) && !value.empty? && value == backend.dig('reCaptcha', key)
end
  abort 'Production reCAPTCHA configuration mismatch.'
end

endpoint = site.fetch('staticman_url')
uri = URI.parse(endpoint)
expected_path = "/v3/entry/github/yogigyle/yogigyle.github.io/#{backend.fetch('branch')}/comments"
unless uri.scheme == 'https' && uri.host == 'yogigyle-staticman.onrender.com' && uri.port == 443 &&
       uri.path == expected_path && !uri.userinfo && !uri.query && !uri.fragment
  abort 'Production Staticman route mismatch.'
end

root = ARGV.fetch(0)
abort 'Staticman configuration found in production output.' if File.exist?(File.join(root, 'staticman.yml'))
pages = Dir.glob(File.join(root, '**', '*.html'))
abort 'Development preview found in production HTML.' if pages.any? do |path|
  File.read(path).match?(/<form\b[^>]*\bdata-comment-preview\b/i)
end

page = Nokogiri::HTML5(File.read(File.join(root, 'elements/asanas/index.html')))
form = page.at_css('form.js-form')
if site['enableComments'] == true
  widget = form&.at_css('.g-recaptcha')
  unless form&.[]('action') == endpoint && form['method'] == 'post' &&
         widget&.[]('data-sitekey') == site.dig('reCaptcha', 'siteKey') &&
         form.at_css('input[name="options[reCaptcha][secret]"]')&.[]('value') == site.dig('reCaptcha', 'secret')
    abort 'Production comment form is missing or misconfigured.'
  end

  comment_script = page.at_css('script[src="/assets/js/comments.js"]')
  captcha_script = page.at_css('script[src="https://www.google.com/recaptcha/api.js"]')
  unless comment_script && captcha_script && File.file?(File.join(root, 'assets/js/comments.js')) &&
         File.size?(File.join(root, 'assets/js/comments.js'))
    abort 'Production comment scripts are missing.'
  end
elsif page.at_css('#comment-section, script[src*="recaptcha/api.js"], script[src*="comments.js"]')
  abort 'Comments are present while disabled.'
end
