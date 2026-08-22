import urllib.request
import json
import os

images_dir = r"c:\Users\dsais\Desktop\Study\Indian Art Form\Assignment 1\images"
os.makedirs(images_dir, exist_ok=True)

targets = {
    "bhimbetka.jpg": "Bhimbetka_rock_shelters",
    "dancing_girl.jpg": "Dancing_Girl_(Mohenjo-daro)",
    "priest_king.jpg": "Priest-King_(Mohenjo-daro)",
    "indus_seals.jpg": "Pashupati_seal",
    "lion_capital.jpg": "Lion_Capital_of_Ashoka",
    "ashokan_pillar.jpg": "Pillars_of_Ashoka",
    "sarnath_buddha.jpg": "Sarnath",
    "ajanta.jpg": "Ajanta_Caves",
    "ellora.jpg": "Kailasa_temple,_Ellora",
    "nataraja.jpg": "Nataraja",
    "mughal_miniature.jpg": "Mughal_painting",
    "rajput_krishna.jpg": "Pahari_painting",
    "rajput_pahari.jpg": "Rajput_painting",
    "company_school.jpg": "Company_style",
    "ravi_varma.jpg": "Raja_Ravi_Varma",
    "jamini_roy.jpg": "Jamini_Roy",
    "amrita_shergil.jpg": "Amrita_Sher-Gil"
}

# Wikipedia API requires User-Agent in specific format: AppName/Version (ContactInfo)
headers = {
    "User-Agent": "IndianArtHistoryMuseumApp/1.0 (student@srmist.edu.in)"
}

for filename, title in targets.items():
    api_url = f"https://en.wikipedia.org/w/api.php?action=query&titles={urllib.parse.quote(title)}&prop=pageimages&format=json&pithumbsize=800"
    try:
        req = urllib.request.Request(api_url, headers=headers)
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data['query']['pages']
            page_id = list(pages.keys())[0]
            if 'thumbnail' in pages[page_id]:
                img_url = pages[page_id]['thumbnail']['source']
                print(f"Found image URL for {title}: {img_url}")
                # Download image
                img_req = urllib.request.Request(img_url, headers=headers)
                with urllib.request.urlopen(img_req) as img_resp:
                    content = img_resp.read()
                    out_path = os.path.join(images_dir, filename)
                    with open(out_path, "wb") as f:
                        f.write(content)
                    print(f"SUCCESS: Saved {filename} ({len(content)} bytes)")
            else:
                print(f"NO THUMBNAIL for {title}")
    except Exception as e:
        print(f"ERROR for {title}: {e}")

