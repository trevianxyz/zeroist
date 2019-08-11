
start:
	bundle exec jekyll serve --config _config.yml,_config-dev.yml

build:
	bundle exec jekyll build --config _config.yml,_config-dev.yml

install:
	bundle install

clean:
	bundle exec jekyll clean
