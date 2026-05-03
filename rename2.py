import os

replacements = {
    "Eqarat": "EqaratIQ",
    "eqarat": "eqaratiq",
    "EQARAT": "EQARATIQ",
    "> عقارات</a>": "> عقارات آي كيو</a>",
    "> عەقارات</a>": "> عەقارات ئای کیو</a>",
    "عقارات</div>": "عقارات آي كيو</div>",
    "عەقارات</div>": "عەقارات ئای کیو</div>",
    "<title>عقارات": "<title>عقارات آي كيو"
}

def walk_and_replace(directory):
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith(('.html', '.js', '.css')):
                filepath = os.path.join(root, file)
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                original = content
                for old, new in replacements.items():
                    content = content.replace(old, new)
                
                if content != original:
                    with open(filepath, 'w', encoding='utf-8') as f:
                        f.write(content)
                    print(f"Updated: {filepath}")

walk_and_replace(".")
print("Renaming to EqaratIQ complete.")
