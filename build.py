import pathlib
src = pathlib.Path(__file__).parent / 'src'
r = lambda n: (src / n).read_text()
studio_css, studio_js = r('10-studio.js').split('/*SCRIPT*/')
js = ''.join(r(n) for n in ['4-core.js', '4b-logo.js', '5-render.js', '6-store.js', '7-app.js', '8-pages.js', '9-brand-cart.js']) + studio_js + r('11-admin.js') + r('12-boot.js')
html = r('1-head.html') + r('2-body.html') + r('3-views.css') + studio_css + '<script>\n{\n' + js + '\n}\n</script>\n</body>\n</html>\n'
out = pathlib.Path(__file__).parent / 'index.html'
out.write_text(html)
print(len(html), 'bytes', html.count('\n'), 'lines')
