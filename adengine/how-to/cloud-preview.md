---
sidebar_position: 8
---

# Cloud Preview

There is typically a significant difference between high-quality media masters and content intended for streaming. Media masters are not only extremely high bitrate, but are often stored in formats (for example, QuickTime ProRes) that are not streamable.

The OptiView Ad Engine can be used to generate **cloud-based previews** of these media assets, enabling immediate playback without the need to generate or store intermediate proxy files. Previews are created **just in time**, meaning you only pay for the portions of content you actually view. This is particularly valuable in quality-control (QC) workflows, where reviewers may only need to examine small sections of a longer asset.

Cloud Preview output is compatible with any HLS-capable player. In addition, Dolby provides built-in support for the following multi-track players:

- **Codemill Accurate Player** — https://www.codemill.com
- **Omakase Player** — https://player.byomakase.org

---

## Supported Endpoints

The Cloud Preview API exposes four endpoints:

- `https://api.galaxy.dolbyrasp.com/cloud-preview/hls`
- `https://api.galaxy.dolbyrasp.com/cloud-preview/codemill`
- `https://api.galaxy.dolbyrasp.com/cloud-preview/omakase`
- `https://api.galaxy.dolbyrasp.com/cloud-preview/file`

In the body of your request, you submit a JSON payload that specifies the desired output.

- The **HLS** endpoint returns a standard M3U8 playlist that can be played in any web-based HLS player.
- The **Codemill** endpoint returns a JSON template that can be used to launch the Codemill Accurate Player.
- The **Omakase** endpoint returns a JSON template that can be used to launch the Omakase Player.
- The **Virtual File** endpoint generates a virtual container file, MOV or MP4, for playback with byte-range streaming. The container is selected by `encode_profile.container.kind`, which is required.

Dolby provides hosted versions of the Codemill and Omakase players for testing and evaluation.

---

## Media Timeline

The Codemill and Omakase players provide a synchronized media timeline that aligns video, audio, and subtitle playback. The Ad Engine generates all supporting assets required for this experience, including thumbnails, waveforms, and HLS media.

The timeline allows users to scrub through content efficiently, validating video quality and verifying audio and subtitle synchronization.

![Codemill Preview](../assets/img/codemill_preview.png)

---

## Implicit and Explicit Configuration

The Ad Engine Cloud Preview supports two configuration styles: **explicit** and **implicit**.

### Explicit Configuration

With an explicit configuration, you know your source files and want to specify exactly how they should be interpreted. For example, if you have a master WAV file containing six mono audio tracks, that audio could represent either a 5.1 surround mix or three stereo language tracks. With explicit configuration, you define precisely how each track should be handled.

Explicit configuration assumes detailed knowledge of the source. If the requested output cannot be created from the provided inputs, the request will fail. For example, if you specify an output that requires audio tracks but the source contains no audio, an error will be returned.

The basic structure of an explicitly configured JSON payload is:

```json
{
  "urls": [],
  "map": {},
  "outputs": [
    {
      "encode_profile": {}
    }
  ],
  "options": {}
}
```

- **urls**: The source content to preview, including video, audio, subtitles, metadata, and related assets.
- **map**: How the source content should be interpreted (for example, which tracks map to which outputs).
- **outputs**: The outputs to be created (for example, SDR and HDR outputs, multiple languages, or multiple bitrates).
- **encode_profile**: The encoding parameters applied to each output.
- **options**: Additional settings that control preview behavior (for example, timecode handling or waveform generation).

### Implicit Configuration

With an implicit configuration, the Ad Engine infers mappings and outputs based on the supplied assets and output templates. You define templates with selection criteria, and the Ad Engine determines which templates apply to the provided sources.

This approach is useful when you want a single API call to work across a wide variety of inputs without knowing the source structure in advance. Selectors behave like conditional rules: if the source matches the selector criteria, the corresponding output is created.

In an implicit configuration, you do not need to know how many audio tracks a source contains, or whether certain components are present at all. The output is generated dynamically based on the templates.

The basic structure of an implicitly configured JSON payload is:

```json
{
  "urls": [],
  "output_templates": [
    {
      "selectors": [],
      "encode_profile": {}
    }
  ],
  "options": {}
}
```

- **urls**: The source content to preview.
- **output_templates**: Templates that describe potential outputs.
- **selectors**: Criteria that determine when a template should be applied.
- **encode_profile**: Encoding parameters for each template.
- **options**: Additional preview behavior settings.

---

## Explicit Configuration Example

```json
{
  "urls": [
    {
      "url": "https://my_bucket/my_folder/ProRes_Master_Video.mov",
      "id": "v0"
    },
    {
      "url": "https://my_bucket/my_folder/DoVi_metadata.xml",
      "id": "m0"
    },
    {
      "url": "https://my_bucket/my_folder/English_stereo.wav",
      "id": "a0"
    },
    {
      "url": "https://my_bucket/my_folder/French_stereo.mov",
      "id": "a1"
    },
    {
      "url": "https://my_bucket/my_folder/English_subtitles.stl",
      "id": "s0"
    }
  ],
  "map": {
    "video": [
      {
        "url_id": "v0",
        "track_idx": 0,
        "dolby_vision_metadata_url_id": "m0"
      }
    ],
    "audio": [
      {
        "url_id": "a0",
        "track_idx": 0
      },
      {
        "url_id": "a1",
        "track_idx": 0
      }
    ],
    "subtitle": [
      {
        "url_id": "s0",
        "track_idx": 0
      }
    ]
  },
  "outputs": [
    {
      "name": "SDR",
      "encode_profile": {
        "container": {
          "kind": "hls/fmp4"
        },
        "video": {
          "height": 720,
          "width": 1280,
          "bitrate_mode": "crf",
          "crf": 19,
          "max_bitrate_kb": 8000,
          "codec": "h264",
          "range": "sdr",
          "preset": "veryfast",
          "track_selector": {
            "track_idx": 0
          }
        },
        "audio": [
          {
            "program_name": "english",
            "language": "eng",
            "codec": "aac",
            "bitrate_kb": 128,
            "channels": 2,
            "track_selector": {
              "track_idx": 0
            }
          },
          {
            "program_name": "french",
            "language": "fre",
            "codec": "aac",
            "bitrate_kb": 128,
            "channels": 2,
            "track_selector": {
              "track_idx": 1
            }
          }
        ],
        "subtitle": [
          {
            "program_name": "subtitle_english",
            "codec": "webvtt",
            "track_selector": {
              "track_idx": 0
            }
          }
        ]
      }
    }
  ],
  "options": {
    "use_source_start_time_code": true,
    "show_dolby_vision_metadata_markers": true
  }
}
```

In this example, the source URL array includes a video file, two audio files, a subtitle file, and a Dolby Vision metadata file. The `map` section specifies how these sources should be interpreted. For example, the audio configuration defines two output tracks—one English and one French. The `outputs` section then defines how those inputs are encoded into a streamable preview.

Each video, audio, and subtitle track in `outputs` names its source with a `track_selector`, which is required in explicit mode. Here `track_idx` is a position in the matching `map` array: the English output selects `map.audio[0]` and the French output selects `map.audio[1]`. See [Selecting Source Tracks](#selecting-source-tracks) below.

---

## Selecting Source Tracks

In explicit mode, every video, audio, and subtitle track you define in `outputs` must say which source it comes from. You do this with a `track_selector`, using one of two fields:

| Field       | Type    | Selects the source by                                                                        |
| ----------- | ------- | -------------------------------------------------------------------------------------------- |
| `track_idx` | integer | Position in the request's `map.video`, `map.audio`, or `map.subtitle` array, counting from 0 |
| `track_id`  | string  | The `id` of a `map` entry                                                                    |

A `track_selector` must contain either `track_idx` or `track_id`. An empty `track_selector` is rejected, and if you send both, `track_id` takes precedence. Use an integer for `track_idx` and a string for `track_id` — other types are unsupported, even where they happen to be accepted today.

### Two different indexes

The most common mistake is to confuse two fields that are both named `track_idx`:

- **In `map`**, `track_idx` is the track's position **inside the source file**.
- **In a `track_selector`**, `track_idx` is a position **in the `map` array**.

They usually differ. In the example below, the source file holds two audio tracks and the commentary is the second one, so its `map` entry says `"track_idx": 1`. That entry is the first one in `map.audio`, though, so an output selecting it by position would use `"track_idx": 0`:

```json
{
  "urls": [{ "url": "https://my_bucket/my_folder/feature.mov", "id": "src1" }],
  "map": {
    "video": [{ "id": "picture", "url_id": "src1", "track_idx": 0 }],
    "audio": [{ "id": "commentary_en", "url_id": "src1", "track_idx": 1 }]
  },
  "outputs": [
    {
      "name": "commentary_preview",
      "encode_profile": {
        "container": { "kind": "hls/fmp4" },
        "video": {
          "codec": "h264",
          "height": 720,
          "track_selector": { "track_id": "picture" }
        },
        "audio": [
          {
            "codec": "aac",
            "channels": 2,
            "bitrate_kb": 128,
            "track_selector": { "track_id": "commentary_en" }
          }
        ]
      }
    }
  ]
}
```

Selecting by `track_id` sidesteps the confusion entirely, which is why we recommend it for any request with more than one track. It is also more readable, and it keeps working if you reorder the `map` entries. Give every `map` entry an `id` that is unique across the whole `map`, not just within one media type.

### When `track_selector` is required

| Request                                                                                    | `track_selector`                                                              |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| Explicit mode (the request has `map` and `outputs`): each video, audio, and subtitle track | **Required**                                                                  |
| Explicit mode, thumbnail outputs                                                           | **Required**, at the `encode_profile` level, to select the video frame source |
| Implicit mode (the request has `output_templates`)                                         | Optional; defaults to track 0 of each media type                              |
| Other endpoints that use an encode profile                                                 | Optional; defaults to track 0                                                 |

### Errors

These are the `400` responses a `track_selector` problem produces, and what to change:

| Message                                                                                           | Cause                                                   | Fix                                                                      |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------ |
| `outputs[i].encode_profile.audio[j] is missing required field "track_selector" in explicit mode.` | A track in an explicit request has no `track_selector`. | Add one to every video, audio, and subtitle track.                       |
| `outputs[i].encode_profile.audio[j].track_selector must contain "track_idx" or "track_id".`       | The `track_selector` is empty, or has neither field.    | Set `track_idx` or `track_id`.                                           |
| `Cannot resolve track_id "…" in audio encode_profile. No matching id found in map.`               | No `map` entry has that `id`.                           | Check the spelling, and that the `map` entry for that track has an `id`. |

The messages name `audio` here; the same messages are returned for `video` and `subtitle` tracks.

---

## Subtitle Formats

The `codec` of a subtitle track sets the format the Ad Engine delivers it in. The Cloud Preview `codemill`, `file` and `mov` endpoints deliver the subtitle in that format: unchanged if the source is already in it, converted otherwise. The `hls` and `omakase` endpoints always deliver WebVTT. If you leave out `codec`, `codemill` keeps its defaults.

For TTML output (`"codec": "ttml"`), `format_options` has two settings:

| Setting            | Description                                                                                                                                                                           |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `font_scale`       | Scales every font size in the document by this factor. A `tts:fontSize` of `16` becomes `24` with a `font_scale` of `1.5`. The default is 1.                                          |
| `overflow_visible` | Sets `tts:overflow="visible"` on every `<region>`, so text that wraps beyond its region is drawn instead of clipped. A document without regions is unchanged. The default is `false`. |

Both settings are rejected for any other codec. This request converts an SRT file to TTML with larger text and no clipping:

```json
{
  "urls": [{ "url": "https://my_bucket/my_folder/English_subtitles.srt", "id": "s0" }],
  "map": {
    "subtitle": [{ "url_id": "s0", "track_idx": 0 }]
  },
  "outputs": [
    {
      "name": "english",
      "encode_profile": {
        "subtitle": [
          {
            "program_name": "english",
            "codec": "ttml",
            "format_options": {
              "font_scale": 1.5,
              "overflow_visible": true
            },
            "track_selector": {
              "track_idx": 0
            }
          }
        ]
      }
    }
  ]
}
```

Send it to `POST /cloud-preview/file`, which returns the URL of the delivered subtitle file in `url`.

---

## Complex Audio Mapping

The `map` section can also be used for more complex audio scenarios. For example, consider a case where you have three audio sources: one surround file containing six mono tracks and two additional stereo files. If the desired output consists of one surround track and two stereo tracks, the mapping must explicitly define how individual mono channels are combined.

```json
"map": {
  "video": [
    {
      "url_id": "v0",
      "track_idx": 0,
      "dolby_vision_metadata_url_id": "m0"
    }
  ],
  "audio": [
    {
      "id": "english_surround",
      "channels": [
        {
          "url_id": "a0",
          "track_idx": 0,
          "channel": 0
        },
        {
          "url_id": "a0",
          "track_idx": 1,
          "channel": 0
        },
        {
          "url_id": "a0",
          "track_idx": 2,
          "channel": 0
        },
        {
          "url_id": "a0",
          "track_idx": 3,
          "channel": 0
        },
        {
          "url_id": "a0",
          "track_idx": 4,
          "channel": 0
        },
        {
          "url_id": "a0",
          "track_idx": 5,
          "channel": 0
        }
      ]
    },
    {
      "url_id": "a1",
      "track_idx": 0
    },
    {
      "url_id": "a2",
      "track_idx": 0
    }
  ],
  "subtitle": [
    {
      "url_id": "s0",
      "track_idx": 0
    },
    {
      "url_id": "s1",
      "track_idx": 0
    }
  ]
}
```

---

## Previewing Part of an Asset

You don't have to preview a whole asset. Give a track a `timeline` to list the segments of the source you want, and the Ad Engine extracts them, in order, and joins them into a single preview. Each segment is a `start_sec` position in the source and a `duration_sec` length, both in seconds. The preview is as long as the segments add up to: a segment that runs past the end of the source is cut short.

The `timeline` goes on the `map` entry of each track. This request previews the first 30 seconds of a feature and a 30-second section starting ten minutes in, so the preview is 60 seconds long:

```json
{
  "urls": [{ "url": "https://my_bucket/my_folder/feature.mov", "id": "v0" }],
  "map": {
    "video": [
      {
        "url_id": "v0",
        "track_idx": 0,
        "timeline": [
          { "start_sec": 0, "duration_sec": 30 },
          { "start_sec": 600, "duration_sec": 30 }
        ]
      }
    ],
    "audio": [
      {
        "url_id": "v0",
        "track_idx": 0,
        "timeline": [
          { "start_sec": 0, "duration_sec": 30 },
          { "start_sec": 600, "duration_sec": 30 }
        ]
      }
    ]
  },
  "outputs": [
    {
      "name": "preview",
      "encode_profile": {
        "container": {
          "kind": "hls/fmp4"
        },
        "video": {
          "height": 360,
          "bitrate_mode": "vbr",
          "bitrate_kb": 800,
          "max_bitrate_kb": 1200,
          "codec": "h264",
          "preset": "veryfast",
          "track_selector": {
            "track_idx": 0
          }
        },
        "audio": [
          {
            "program_name": "english",
            "codec": "aac",
            "bitrate_kb": 128,
            "channels": 2,
            "track_selector": {
              "track_idx": 0
            }
          }
        ]
      }
    }
  ]
}
```

A track without a `timeline` plays the whole source, so give the video and the audio tracks the same `timeline`. If only the video has one, the preview has 60 seconds of video and the full length of the audio. The same goes for subtitle tracks.

Because each track has its own `timeline`, the audio does not have to be cut at the same points as the video. That makes J cuts, where the next scene's audio starts before its picture, and L cuts, where the previous scene's audio carries on over the next picture, possible. Keep the audio and video totals equal, or one track ends before the other. In this J cut, the video cuts to the second scene at 10 seconds, and its audio starts 2 seconds earlier:

```json
"map": {
  "video": [
    {
      "url_id": "v0",
      "track_idx": 0,
      "timeline": [
        { "start_sec": 0, "duration_sec": 10 },
        { "start_sec": 60, "duration_sec": 10 }
      ]
    }
  ],
  "audio": [
    {
      "url_id": "v0",
      "track_idx": 0,
      "timeline": [
        { "start_sec": 0, "duration_sec": 8 },
        { "start_sec": 58, "duration_sec": 12 }
      ]
    }
  ]
}
```

For an L cut, make the first audio segment longer than the first video segment, and the second one shorter by the same amount.

An older form puts one `timeline` on `map` itself, listing the segments for every track at once. It still works, but a `timeline` on each track lets the tracks differ, and is the only form that can pick a clip from another source.

### Transitions

To blend two segments instead of cutting between them, put a `transition` item between them in the `timeline`. A `crossfade` mixes the end of the first segment into the start of the second. A `fade_black` fades the first segment to black and the second up from it, and works on video only:

```json
{
  "urls": [{ "url": "https://my_bucket/my_folder/feature.mov", "id": "v0" }],
  "map": {
    "video": [
      {
        "url_id": "v0",
        "track_idx": 0,
        "timeline": [
          { "start_sec": 0, "duration_sec": 30 },
          { "transition": { "type": "crossfade", "duration_sec": 1 } },
          { "start_sec": 600, "duration_sec": 30 }
        ]
      }
    ],
    "audio": [
      {
        "url_id": "v0",
        "track_idx": 0,
        "timeline": [
          { "start_sec": 0, "duration_sec": 30 },
          { "transition": { "type": "crossfade", "duration_sec": 1 } },
          { "start_sec": 600, "duration_sec": 30 }
        ]
      }
    ]
  },
  "outputs": [
    {
      "name": "preview",
      "encode_profile": {
        "container": {
          "kind": "hls/fmp4"
        },
        "video": {
          "height": 360,
          "bitrate_mode": "vbr",
          "bitrate_kb": 800,
          "max_bitrate_kb": 1200,
          "codec": "h264",
          "preset": "veryfast",
          "track_selector": {
            "track_idx": 0
          }
        },
        "audio": [
          {
            "program_name": "english",
            "codec": "aac",
            "bitrate_kb": 128,
            "channels": 2,
            "track_selector": {
              "track_idx": 0
            }
          }
        ]
      }
    }
  ]
}
```

A transition has these settings:

| Setting        | Description                                                                                                                      |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `type`         | `crossfade` (the default) or `fade_black`. Use `crossfade` on audio: `fade_black` on an audio timeline is rejected with a `400`. |
| `duration_sec` | The length of the transition, up to 5 seconds. Required.                                                                         |
| `curve`        | `qsin` (the default) or `tri`. Sets how the audio level changes during a crossfade.                                              |

A transition does not change the length of the preview: it overlaps the end of one segment with the start of the next, using source material just outside the segments you listed, so the preview above is still 60 seconds long. A transition must sit between two segments, so it cannot be the first or last item in a `timeline`.

### Inserting Clips from Another Source

A segment can come from a different source. Give it a `url_id` and a `track_idx`, and set `inserted` to `true` for media that is not part of the content, such as a bumper. Filters that follow the content, such as `mapped_crop`, are not applied to an inserted clip. Here a 10-second bumper plays between the two segments, so the preview is 70 seconds long:

```json
{
  "urls": [
    { "url": "https://my_bucket/my_folder/feature.mov", "id": "v0" },
    { "url": "https://my_bucket/my_folder/bumper.mov", "id": "b0" }
  ],
  "map": {
    "video": [
      {
        "url_id": "v0",
        "track_idx": 0,
        "timeline": [
          { "start_sec": 0, "duration_sec": 30 },
          { "url_id": "b0", "track_idx": 0, "start_sec": 0, "duration_sec": 10, "inserted": true },
          { "start_sec": 600, "duration_sec": 30 }
        ]
      }
    ],
    "audio": [
      {
        "url_id": "v0",
        "track_idx": 0,
        "timeline": [
          { "start_sec": 0, "duration_sec": 30 },
          { "url_id": "b0", "track_idx": 0, "start_sec": 0, "duration_sec": 10, "inserted": true },
          { "start_sec": 600, "duration_sec": 30 }
        ]
      }
    ]
  },
  "outputs": [
    {
      "name": "preview",
      "encode_profile": {
        "container": {
          "kind": "hls/fmp4"
        },
        "video": {
          "height": 360,
          "bitrate_mode": "vbr",
          "bitrate_kb": 800,
          "max_bitrate_kb": 1200,
          "codec": "h264",
          "preset": "veryfast",
          "track_selector": {
            "track_idx": 0
          }
        },
        "audio": [
          {
            "program_name": "english",
            "codec": "aac",
            "bitrate_kb": 128,
            "channels": 2,
            "track_selector": {
              "track_idx": 0
            }
          }
        ]
      }
    }
  ]
}
```

A `url_id` needs a `track_idx` next to it. A transition cannot sit next to an inserted clip: inserted clips are joined by hard cuts.

---

## Implicit Configuration Example

In this example, the source assets may include any combination of video, audio, and subtitle files. If the source video is HDR, the templates instruct the system to generate both SDR and Dolby Vision outputs. Audio templates handle mono, stereo, and surround variants, and all subtitle formats are converted to WebVTT. This approach allows Cloud Preview to be used without prior knowledge of the source asset structure. But, if the source was a .wav file with 6 mono tracks, it would always be displayed and played as 6 discrete tracks. In the implicit configuration, you don't have a mechanism to remap discrete tracks into channels - for that you have to use the explicit configuration.

```json
{
  "urls": [
    {
      "url": "https://my_bucket/my_folder/my_video.mov"
    },
    {
      "url": "https://my_bucket/my_folder/English_stereo.wav"
    },
    {
      "url": "https://my_bucket/my_folder/English_subtitles.stl"
    }
  ],
  "output_templates": [
    {
      "type": "video",
      "name": "sdr",
      "selectors": [
        {
          "range": "sdr"
        },
        {
          "range": "dolby_vision_5"
        },
        {
          "range": "hdr10"
        }
      ],
      "encode_profile": {
        "container": {
          "kind": "hls/fmp4"
        },
        "video": {
          "height": 720,
          "width": 1280,
          "bitrate_mode": "crf",
          "crf": 19,
          "max_bitrate_kb": 8000,
          "codec": "h264",
          "range": "sdr",
          "preset": "veryfast"
        }
      }
    },
    {
      "type": "video",
      "name": "hdr",
      "selectors": [
        {
          "range": "dolby_vision_5"
        },
        {
          "range": "hdr10"
        }
      ],
      "encode_profile": {
        "container": {
          "kind": "hls/fmp4"
        },
        "video": {
          "height": 720,
          "width": 1280,
          "bitrate_mode": "crf",
          "crf": 19,
          "max_bitrate_kb": 8000,
          "codec": "h265",
          "range": "dolby_vision_5",
          "preset": "veryfast"
        }
      }
    },
    {
      "type": "audio",
      "selectors": [
        {
          "channels": 1
        }
      ],
      "encode_profile": {
        "container": {
          "kind": "hls/fmp4"
        },
        "audio": [
          {
            "codec": "aac",
            "bitrate_kb": 96,
            "channels": 1
          }
        ]
      }
    },
    {
      "type": "audio",
      "selectors": [
        {
          "channels": 2
        }
      ],
      "encode_profile": {
        "container": {
          "kind": "hls/fmp4"
        },
        "audio": [
          {
            "codec": "aac",
            "bitrate_kb": 128,
            "channels": 2
          }
        ]
      }
    },
    {
      "type": "audio",
      "selectors": [
        {
          "channels": 6
        }
      ],
      "encode_profile": {
        "container": {
          "kind": "hls/fmp4"
        },
        "audio": [
          {
            "codec": "aac",
            "bitrate_kb": 256,
            "channels": 6
          }
        ]
      }
    },
    {
      "type": "subtitle",
      "selectors": [
        {
          "codec_name": "*"
        }
      ],
      "encode_profile": {
        "subtitle": [
          {
            "codec": "webvtt"
          }
        ]
      }
    }
  ],
  "options": {
    "use_source_start_time_code": true
  }
}
```

---

## Options

The `options` object controls how a preview is built and delivered, in both explicit and implicit requests. Option names must be spelled exactly: an unrecognized option is ignored rather than rejected, so a misspelled one has no effect and produces no error.

| Option                               | Type    | Description                                                                                                                                                                                                                                                                    |
| ------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `use_source_start_time_code`         | boolean | Use the start timecode embedded in the source.                                                                                                                                                                                                                                 |
| `show_dolby_vision_metadata_markers` | boolean | Show Dolby Vision metadata markers in the player.                                                                                                                                                                                                                              |
| `render_thumbnails`                  | boolean | Generate the thumbnails shown on the player timeline.                                                                                                                                                                                                                          |
| `render_waveforms`                   | boolean | Generate the audio waveforms shown on the player timeline.                                                                                                                                                                                                                     |
| `deep_validation`                    | boolean | Validate media thoroughly. Set to `false` to use basic validation instead.                                                                                                                                                                                                     |
| `expiration`                         | string  | When the preview expires, in ISO 8601 format.                                                                                                                                                                                                                                  |
| `cdn_prefetch`                       | object  | CDN warming, so that playback startup and near-future seeks are more likely to be served from the edge cache. It is on by default; set `enabled` to `false` to opt out. If CDN warming is unavailable for your galaxy, the request is ignored and playback continues normally. |
| `media_authentication`               | object  | Authentication the player uses when it requests media and templates. Set `kind` to `token` or `jwt`, then supply `token` or `jwt` to match. Within `jwt`, `org_claim` and `org_value` must be set together.                                                                    |
| `template_authentication_token`      | string  | A token included in the player's requests for the template.                                                                                                                                                                                                                    |
| `layout_mode`                        | string  | Virtual File only. How the file is sized: `padded` estimates (fastest, largest file), `measured` transcodes the first segment for a tighter estimate, and `exact` transcodes every segment for precise sizes (slowest, smallest file).                                         |
| `interleaved`                        | boolean | Virtual File only. Interleave video and audio data in each segment.                                                                                                                                                                                                            |
| `prefetch_audio`                     | string  | Virtual File only. Audio prefetch mode: `none`, `async`, or `sync`.                                                                                                                                                                                                            |

For the fields inside `media_authentication`, see the API reference for the endpoint you are calling — for example, [Cloud Preview - HLS](../reference/cloud-preview-hls.api.mdx).
