.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1313 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1313 demo
grafico:
	./bin/ara1313 grafico > assets/grafico.svg
serve:
	./bin/ara1313 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1313 grafico > /tmp/ara1313-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1313-grafico-check.svg
	./bin/ara1313 demo > /dev/null
	./bin/ara1313 explore exemplo/museus.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
