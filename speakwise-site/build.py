import re,os
D=os.path.dirname(os.path.abspath(__file__))+"/src/"
head=open(D+"head.html").read()
i=head.index('<div id="app">'); top,body=head[:i],head[i:]
top=re.sub(r'<meta name="claude:[^>]*>\n?','',top)
html=('<!doctype html>\n<html lang="uk">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
 '<meta name="theme-color" content="#101B34">\n<meta name="description" content="Speakwise: персональна AI-школа англійської мови. Тест рівня, AI-викладач, голосовий speaking, словник, граматика.">\n'
 +top+'<style>html{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}[hidden]{display:none!important}</style>\n</head>\n<body>\n'+body
 +'<script>\n'+open(D+"data.js").read()+open(D+"app.js").read()+'</script>\n</body>\n</html>\n')
open(D+"../public/index.html","w").write(html); print("built",len(html))
