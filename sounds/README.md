# Sound files

The app plays its own built-in tones. To use your own sounds instead, put audio files
(mp3, wav, ogg or m4a) in this folder and list them in `sounds.json`, with each sound's
name on the left and the file name on the right:

```json
{
  "right": "correct.mp3",
  "wrong": "wrong.mp3",
  "end": "lesson-complete.mp3"
}
```

Sound names: `right` (correct answer), `wrong` (wrong answer), `end` (lesson complete),
`tap` (any button), `on` (tick), `off` (untick), `open` (sheet or lesson opens),
`close` (sheet or lesson closes), `save` (saved), `error` (form error or failed save).

Any sound left out of `sounds.json` keeps its built-in tone. Only add files you have
the right to share: anything in this folder is public.
