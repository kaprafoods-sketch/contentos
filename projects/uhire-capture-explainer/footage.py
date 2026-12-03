"""Cuts the footage segments used in the video out of the screen recording.
Each segment is cropped to the page area (no tab strip, URL bar, menu bar or dock), scaled to 2200 px wide,
and written as JPG frames at 30 fps to assets/clips/<name>/0001.jpg ...
Usage: python3 footage.py "<recording.mov>" """
import subprocess, sys, os
SRC = sys.argv[1]
H = 1584
SEG = {  # name: (start s, end s, crop top px in the 2880 x 1800 recording)
    'P1': (2.6, 9.6, 216), 'P2': (12.0, 19.2, 172), 'R1': (19.8, 26.6, 172), 'R2': (58.4, 62.0, 172),
    'R3': (76.2, 82.4, 172), 'C1': (42.2, 56.6, 172), 'V1': (106.6, 111.4, 172), 'SV': (68.8, 74.4, 172),
    'K1': (77.4, 82.9, 172),
}
for n, (a, b, top) in SEG.items():
    os.makedirs(f'assets/clips/{n}', exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-t', str(b - a), '-i', SRC,
                    '-vf', f'fps=30,crop=2880:{H}:0:{top},scale=2200:-2', '-q:v', '3', f'assets/clips/{n}/%04d.jpg'], check=True)
    print(n, len(os.listdir(f'assets/clips/{n}')), 'frames')
