import sys, json, base64, urllib.request, os, mimetypes
# Nano Banana (Google AI Studio) picture maker. Usage: AR=4:3 GEMINI_KEY_FILE=path python3 -I scripts/nanobanana.py MODEL OUT.png PROMPT.txt [reference images...]
# usage: gen.py MODEL OUT.png PROMPT_FILE [ref images...]
model, out, pf, *refs = sys.argv[1:]
key = os.environ.get('GEMINI_API_KEY') or open(os.environ['GEMINI_KEY_FILE']).read().strip()  # never commit the key
parts = [{"text": open(pf).read()}]
for r in refs:
    mt = mimetypes.guess_type(r)[0] or 'image/png'
    parts.append({"inline_data": {"mime_type": mt, "data": base64.b64encode(open(r,'rb').read()).decode()}})
body = {"contents": [{"parts": parts}], "generationConfig": {"responseModalities": ["IMAGE","TEXT"], "imageConfig": {"aspectRatio": os.environ.get("AR","4:3")}}}
req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
    data=json.dumps(body).encode(), headers={"Content-Type":"application/json","x-goog-api-key":key})
try:
    d = json.load(urllib.request.urlopen(req, timeout=300))
except urllib.error.HTTPError as e:
    print("HTTP", e.code, e.read().decode()[:800]); sys.exit(1)
n=0
for c in d.get("candidates", []):
    for p in c.get("content", {}).get("parts", []):
        if "inlineData" in p:
            open(out,'wb').write(base64.b64decode(p["inlineData"]["data"])); n+=1
        elif "text" in p: print("text:", p["text"][:300])
print("images:", n, "usage:", d.get("usageMetadata"))
