"""Build the complete, offline game and a static web copy using Python 3."""
from html import escape
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "dist"
TITLE = "No One Knows · Echoes of Fog Harbor"
SUMMARY = ("Your mother vanished seven years ago. Tonight she called on a disconnected line. "
           "Work the switchboard and decide who hears the tapes. A free browser mystery in eight languages.")
SITE = "https://echoes-of-fog-harbor.aa1098823896.chatgpt.site"

def main():
    subprocess.run([sys.executable, "-B", str(ROOT / "工具/build_echo.py"), "--deliver"],
                   cwd=ROOT, check=True)
    page = (ROOT / "交付/无人知晓·雾港回声.html").read_text(encoding="utf-8")
    notices = (ROOT / "LICENSE").read_text(encoding="utf-8").strip()
    assert "--" not in notices
    head = [
        '<meta name="description" content="' + escape(SUMMARY) + '">',
        '<meta property="og:type" content="website">',
        '<meta property="og:title" content="' + escape(TITLE) + '">',
        '<meta property="og:description" content="' + escape(SUMMARY) + '">',
        '<meta property="og:image" content="' + SITE + '/cover.png">',
        '<meta property="og:image:alt" content="A red payphone on the Fog Harbor waterfront at sunset.">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<meta name="theme-color" content="#110e1d">',
        '<!--\n' + notices + '\nFont licenses are embedded below. Soundtrack licensed separately.\n-->'
    ]
    assert page.count("</head>") == 1
    page = page.replace("</head>", "\n".join(head) + "\n</head>")
    OUT.mkdir(exist_ok=True)
    (OUT / "index.html").write_bytes(page.encode("utf-8"))
    shutil.copyfile(ROOT / "docs/cover.png", OUT / "cover.png")
    print("Ready: dist/index.html")

if __name__ == "__main__":
    main()
