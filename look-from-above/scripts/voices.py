"""Regenerate the bundled Vietnamese clips on macOS with the Linh voice."""
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
import json
import wave

root = Path(__file__).resolve().parents[1]
voices = root / 'public' / 'voice'
voices.mkdir(parents=True, exist_ok=True)
lines = json.loads((root / 'src' / 'lines.json').read_text())
with TemporaryDirectory() as temp:
    clip = Path(temp) / 'line.wav'
    source = Path(temp) / 'joined.wav'
    for key, text in lines.items():
        starts = []
        with wave.open(str(source), 'wb') as output:
            output.setparams((1, 2, 22050, 0, 'NONE', ''))
            for sentence in text if isinstance(text, list) else [text]:
                starts.append(round(output.tell() / 22050, 3))
                run(['say', '-v', 'Linh', '-r', '160', '--data-format=LEI16',
                     '-o', clip, sentence], check=True)
                with wave.open(str(clip)) as part:
                    assert part.getparams()[:3] == (1, 2, 22050)
                    data = part.readframes(part.getnframes())
                    assert len(data) > 10000 and any(data)
                    output.writeframes(data)
                if key == 'story':
                    output.writeframes(bytes(11024))
            if key == 'story':
                starts.append(round(output.tell() / 22050, 3))
                (root / 'src' / 'story-times.json').write_text(json.dumps(starts) + '\n')
        run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '48000', source,
             voices / (key + '.m4a')], check=True)
