# v2 (A1.1 → A2.2) — Список файлов и пакетная генерация MP3

## Что добавлено до уровня A2
- `data/dict_a2_extra.js` — **137 новых слов и грамматических форм** (`window.GEORGIAN_DICT_A2`), без дублей с `dict_words.js` (итого 555 + 137 = 692 единицы лексики в `WORD_DICT` / `DECODE_ALL_WORDS`).
- `data/course_path.js` — заполнены **Секции 1–5** (`A1.1 → A2.2`): **106 фраз (`s_001`–`s_106`)**, **31 задание Морфо-Лего (`m_001`–`m_031`)**, **8 узлов диалогов**; Секция 6 оставлена как каркас для B1.
- `data/course_dialogues.js` — **8 мини-диалогов TBLT** (`dlg_intro`, `dlg_pharmacy`, `dlg_cafe`, `dlg_market`, `dlg_taxi`, `dlg_flat`, `dlg_doctor`, `dlg_yesterday`).
- `audio_a2_manifest.json` — полный пакетный манифест для озвучки голосом `Kore` (`ka-GE`): **137 слов** (`audio/words/a2_*.mp3`) + **165 уникальных фраз и реплик** (`audio/sentences/s_*.mp3`, `dlg_*.mp3`).
- `js/core.js` — объединение `GEORGIAN_DICT_A2` с `WORD_DICT` и `DECODE_ALL_WORDS`, плюс индекс `WORD_SENTENCE_MAP` для кнопки **«В фразе»** в словаре.
- `js/path_ui.js` — кнопка **«↻ Повторить фразы и грамматику»** (FSRS по `tag:` / `word:`).
- `js/exercises_phrase.js` — бейдж источника озвучки (`MP3` / `пословная озвучка`) в `sentence_build` и `phrase_dictation`.
- `js/app.js` — кнопка **«В фразе»** на карточках словаря с inline-примером и озвучкой.

## Как сгенерировать все недостающие MP3 одним пакетом
Все нужные записи уже лежат в `v2/audio_a2_manifest.json`:
- Раздел `words` → сохранять в `v2/audio/words/<id>.mp3` (137 файлов).
- Раздел `sentences` → сохранять в `v2/audio/sentences/<id>.mp3` (165 файлов).

После генерации слов в `v2/data/dict_a2_extra.js` можно переключить `hasAudio: false` → `hasAudio: true`. Фразы из `audio/sentences/` подхватятся автоматически (без правки кода), и бейдж переключится с `пословная озвучка` на `MP3`.

```python
# Пример каркаса пакетного прохода (подставь свой TTS-клиент с голосом Kore / ka-GE)
import json, pathlib

manifest = json.loads(pathlib.Path("v2/audio_a2_manifest.json").read_text(encoding="utf-8"))
for item in manifest["words"] + manifest["sentences"]:
    out_path = pathlib.Path("v2") / item["file"]
    if out_path.exists():
        continue
    out_path.parent.mkdir(parents=True, exist_ok=True)
    # tts_generate(text=item["ka"], voice="Kore", lang="ka-GE", out=out_path)
```
