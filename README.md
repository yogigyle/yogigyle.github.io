# Home of the Flow

Open the repository in its VS Code Dev Container. Install the Ruby dependencies
with `bundle install` if needed, then serve the development site.

```sh
JEKYLL_ENV=development bundle exec jekyll serve --config _config.yml,_config_dev.yml --port 4001 --livereload
```

Open http://localhost:4001 through the forwarded port. The comment form shows
Google's public reCAPTCHA v2 test checkbox. Fill out the form and check the box
to enable Submit. A simulated submission shows the spinner and confirmation
modal. The comment stays in your browser.

To generate the production site locally using the same configuration as GitHub
Pages, run the following command.

```sh
JEKYLL_ENV=production bundle exec jekyll build --config _config.yml
```

Set `enableComments: false` in `_config.yml` to omit comments, the form, and
the reCAPTCHA script from generated pages. Staticman is configured separately.
