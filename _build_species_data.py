"""
bitki_ceviriler.csv -> species_data.js
1.706 bitki turu Latince + Turkce karsiliklari
"""
import csv, json, sys
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')

src = Path(__file__).parent / "bitki_ceviriler_tam.csv"
with open(src, 'r', encoding='utf-8-sig') as f:
    reader = csv.DictReader(f)
    species = []
    for row in reader:
        species.append({
            'id': int(row['Index']),
            'latin': row['Latince Ad'],
            'tr': row['Turkce Ad']
        })

print(f"Toplam: {len(species)}")
print(f"Ilk 3: {species[:3]}")

out = Path(__file__).parent / "species_data.js"
with open(out, 'w', encoding='utf-8') as f:
    f.write("/* ============================================================\n")
    f.write("   1.706 BITKI TURU — Latince + Turkce karsiliklari\n")
    f.write("   Kaynak: bitki_ceviriler.csv (proje veri seti)\n")
    f.write("   ============================================================ */\n\n")
    f.write(f"const SPECIES_TOTAL = {len(species)};\n\n")
    f.write("const SPECIES_LIST = ")
    json.dump(species, f, ensure_ascii=False, separators=(',', ':'))
    f.write(";\n")

print(f"Yazildi: {out}")
print(f"Boyut: {out.stat().st_size/1024:.1f} KB")
