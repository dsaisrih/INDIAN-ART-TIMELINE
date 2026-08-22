import urllib.request
import json
import os

images_dir = r"c:\Users\dsais\Desktop\Study\Indian Art Form\Assignment 1\images"

targets = {
    "dancing_girl.jpg": ["Dancing_Girl_(statue)", "Dancing_Girl_(Mohenjo-daro)", "Mohenjo-daro"],
    "priest_king.jpg": ["Priest-King_(sculpture)", "Mohenjo-daro"],
    "ellora.jpg": ["Ellora_Caves", "Kailash_Temple,_Ellora"],
    "jamini_roy.jpg": ["Kalighat_painting", "Patua", "Jamini_Roy"]
}

headers = {
    "User-Agent": "IndianArtHistoryMuseumApp/1.0 (student@srmist.edu.in)"
}

for filename, titles in targets.items():
    downloaded = False
    for title in titles:
        api_url = f"https://en.wikipedia.org/w/api.php?action=query&titles={urllib.parse.quote(title)}&prop=pageimages&format=json&pithumbsize=960"
        try:
            req = urllib.request.Request(api_url, headers=headers)
            with urllib.request.urlopen(req) as resp:
                data = json.loads(resp.read().decode('utf-8'))
                pages = data['query']['pages']
                page_id = list(pages.keys())[0]
                if 'thumbnail' in pages[page_id]:
                    img_url = pages[page_id]['thumbnail']['source']
                    print(f"Found image URL for {title}: {img_url}")
                    img_req = urllib.request.Request(img_url, headers=headers)
                    with urllib.request.urlopen(img_req) as img_resp:
                        content = img_resp.read()
                        out_path = os.path.join(images_dir, filename)
                        with open(out_path, "wb") as f:
                            f.write(content)
                        print(f"SUCCESS: Saved {filename} ({len(content)} bytes)")
                        downloaded = True
                        break
        except Exception as e:
            print(f"ERROR for {title}: {e}")
            continue

