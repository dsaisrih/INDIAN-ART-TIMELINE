import os
import urllib.request

images_dir = r"c:\Users\dsais\Desktop\Study\Indian Art Form\Assignment 1\images"
os.makedirs(images_dir, exist_ok=True)

# Dictionary of artifact key to real image URLs (Wikimedia Commons / Open Museum access)
real_images = {
    "bhimbetka.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Bhimbetka_cave_paintings_Madhya_Pradesh.jpg/1024px-Bhimbetka_cave_paintings_Madhya_Pradesh.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/47/Bhimbetka_Cave_Paintings.jpg"
    ],
    "dancing_girl.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Dancing_Girl_of_Mohenjo-daro.jpg/800px-Dancing_Girl_of_Mohenjo-daro.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/8b/Dancing_Girl_of_Mohenjo-daro.jpg"
    ],
    "priest_king.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Priest_King_Mohenjo-daro.jpg/800px-Priest_King_Mohenjo-daro.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b2/Priest_King_Mohenjo-daro.jpg"
    ],
    "indus_seals.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Stamp_seal_and_modern_impression_unicorn_bull_and_inscription_50_Met_2010.143.1_d1.jpg/800px-Stamp_seal_and_modern_impression_unicorn_bull_and_inscription_50_Met_2010.143.1_d1.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Indus_valley_seals_National_Museum_New_Delhi.jpg/1024px-Indus_valley_seals_National_Museum_New_Delhi.jpg"
    ],
    "lion_capital.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Sarnath_capital.jpg/800px-Sarnath_capital.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/30/Sarnath_capital.jpg"
    ],
    "ashokan_pillar.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Ashoka_pillar_at_Vaishali.jpg/800px-Ashoka_pillar_at_Vaishali.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/7b/Ashoka_pillar_at_Vaishali.jpg"
    ],
    "sarnath_buddha.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Buddha_in_Sarnath_Museum_%28Dhammajak_Mutra%29.jpg/800px-Buddha_in_Sarnath_Museum_%28Dhammajak_Mutra%29.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Seated_Buddha_Sarnath_Gupta_5th_century.jpg/800px-Seated_Buddha_Sarnath_Gupta_5th_century.jpg"
    ],
    "ajanta.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Padmapani_Ajanta.jpg/800px-Padmapani_Ajanta.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Aurangabad_-_Ajanta_Caves_%2813%29.JPG/800px-Aurangabad_-_Ajanta_Caves_%2813%29.JPG"
    ],
    "ellora.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Ellora_cave16_001.jpg/1024px-Ellora_cave16_001.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/a5/Ellora_cave16_001.jpg"
    ],
    "nataraja.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/NatarajaMET.JPG/800px-NatarajaMET.JPG",
        "https://upload.wikimedia.org/wikipedia/commons/e/e0/NatarajaMET.JPG"
    ],
    "mughal_miniature.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Akbar_inspecting_construction_of_Fatehpur_Sikri.jpg/800px-Akbar_inspecting_construction_of_Fatehpur_Sikri.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Akbarnama_construction_of_Fatehpur_Sikri.jpg/800px-Akbarnama_construction_of_Fatehpur_Sikri.jpg"
    ],
    "rajput_krishna.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Krishna_and_Radha_in_a_Pavilion_LACMA_M.71.1.25.jpg/800px-Krishna_and_Radha_in_a_Pavilion_LACMA_M.71.1.25.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/c/c5/Krishna_and_Radha_in_a_Pavilion_LACMA_M.71.1.25.jpg"
    ],
    "rajput_pahari.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Radha_and_Krishna_in_the_forest%2C_Pahari%2C_Kangra_school.jpg/800px-Radha_and_Krishna_in_the_forest%2C_Pahari%2C_Kangra_school.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b3/Radha_and_Krishna_in_the_forest%2C_Pahari%2C_Kangra_school.jpg"
    ],
    "company_school.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/A_Company_School_Painting%2C_Calcutta%2C_circa_1800.jpg/800px-A_Company_School_Painting%2C_Calcutta%2C_circa_1800.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/87/A_Company_School_Painting%2C_Calcutta%2C_circa_1800.jpg"
    ],
    "ravi_varma.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Raja_Ravi_Varma_-_Mahabharata_-_Shakuntala.jpg/1024px-Raja_Ravi_Varma_-_Mahabharata_-_Shakuntala.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b3/Raja_Ravi_Varma_-_Mahabharata_-_Shakuntala.jpg"
    ],
    "jamini_roy.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Jamini_Roy_-_Three_Pujarins.jpg/800px-Jamini_Roy_-_Three_Pujarins.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Jamini_Roy_-_Gopini.jpg/800px-Jamini_Roy_-_Gopini.jpg"
    ],
    "amrita_shergil.jpg": [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Amrita_Sher-Gil_-_Three_Girls.jpg/800px-Amrita_Sher-Gil_-_Three_Girls.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/8/8a/Amrita_Sher-Gil_-_Three_Girls.jpg"
    ]
}

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36 EducationalMuseumProject/1.0"
}

success_count = 0

for filename, url_list in real_images.items():
    filepath = os.path.join(images_dir, filename)
    downloaded = False
    for url in url_list:
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=15) as resp:
                if resp.status == 200:
                    data = resp.read()
                    if len(data) > 5000:
                        with open(filepath, "wb") as f:
                            f.write(data)
                        print(f"[OK] Downloaded real image for {filename} ({len(data)} bytes)")
                        downloaded = True
                        success_count += 1
                        break
        except Exception as e:
            print(f"[WARN] Failed {url}: {e}")
            continue
    if not downloaded:
        print(f"[FAIL] Could not download real image for {filename}")

print(f"\nDownload summary: {success_count}/{len(real_images)} real images downloaded.")
