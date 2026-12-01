---
sidebar_position: 5
---

# Up-Converting Ads to Dolby Vision and Atmos

The vast majority of ads are produced in SDR (Standard Dynamic Range) video and stereo audio. Many premium VOD and live assets are delivered, however, in Dolby Vision and Atmos. Dolby Vision is the leading HDR (High Dynamic Range) format and Dolby Atmos is the leading object-oriented audio format. You can optimize the viewing experience for your customers by up-converting the ad video and audio to match the primary content. Converting the ad video to Dolby Vision gives the ad more color depth and makes it look stunning. And most importantly, viewers are not switching back and forth between HDR primary content and SDR ads.

On the audio front, if you have primary content in Dolby Atmos and ads in stereo, there can be switching problems in some devices as they change audio modes. By converting the ad content on-the-fly to Dolby Atmos, you can ensure smooth playback without audio format switching.

As an example, the following ad profile takes SDR/stereo ads and creates a Dolby Vision/Atmos output.

```json
{
  "encode_profile": {
    "container": {
      "kind": "hls/fmp4",
      "segment_duration_sec": 2
    },
    "video": [
      {
        "width": 1280,
        "height": 720,
        "bitrate_kb": 2500,
        "frame_rate": "30000/1001",
        "codec": "h265",
        "range": "dolby_vision_5",
        "sdr_enhancement": {
          "mode": "lut_med"
        }
      },
      {
        "width": 854,
        "height": 480,
        "bitrate_kb": 1200,
        "frame_rate": "30000/1001",
        "codec": "h265",
        "range": "dolby_vision_5",
        "sdr_enhancement": {
          "mode": "lut_med"
        }
      },
      {
        "width": 640,
        "height": 360,
        "bitrate_kb": 600,
        "frame_rate": "30000/1001",
        "codec": "h265",
        "range": "dolby_vision_5",
        "sdr_enhancement": {
          "mode": "lut_med"
        }
      }
    ],
    "audio": [
      {
        "codec": "ddp_joc",
        "bitrate_kb": 384,
        "channels": 10
      }
    ]
  }
}
```

Ad profiles can include both enhanced and regular outputs. The available color ranges are:

| Color Range        |          Output          |
| ------------------ | :----------------------: |
| `sdr`              |  Standard Dynamic Range  |
| `dolby_vision_5`   |  Dolby Vision Profile 5  |
| `dolby_vision_8.1` | Dolby Vision Profile 8.1 |
| `dolby_vision_8.4` | Dolby Vision Profile 8.4 |
| `hdr10`            |          HDR10           |
| `hlg`              |  HLG (Hybrid Log-Gamma)  |

If you don't set a range, the output is `sdr` — except when the source is HLG, in which case it passes through as `hlg`. Setting `hlg` on a source that is not HLG re-tags the output as HLG without converting it, so use `hlg` only for sources that are already HLG.

The SDR enhancement is controlled by the `mode` parameter, which accepts `simple`, `lut_low`, `lut_med`, and `lut_high`. The `lut_` values set the strength of the conversion Look-Up Table (LUT). The default is `lut_med`.

## Dolby Audio Codecs

The Dolby Atmos encoding uses the Dolby Digital Plus JOC (Joint Object Coding) codec, `ddp_joc`. When up-converting to Atmos, `ddp_joc_upmix_mode` sets the type of up-mixing; its only value is `upmix`.

Each Dolby codec accepts only specific combinations of channels and bitrate:

| Codec                          | `codec` value | Channels      | Bitrate (kb/s)                                                                                                              |
| ------------------------------ | ------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Dolby Digital Plus             | `eac3`        | 1, 2, 6, or 8 | 32, 56, 64, 96, 128, 192, 224, 256, 384, 448, 640, or 768                                                                   |
| Dolby Digital Plus JOC (Atmos) | `ddp_joc`     | 10, 12, or 16 | 384, 448, 640, or 768                                                                                                       |
| Dolby AC-4                     | `ac4`         | 2, 6, or 10   | 48, 64, 96, 128, 144, 192, 256, 288, 320, 384, 448, 512, 768, or 1024 — at least 96 for 6 channels, and at least 192 for 10 |

For all three codecs, `sample_rate` must be 48000 if you set it.

### AC-4 Settings

AC-4 has its own parameters, which are only allowed when `codec` is `ac4`:

| Parameter                  | Values                                                                           | Notes                                                                                                                                                                                                                                       |
| -------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ac4_encoding_mode`        | `emission`, `primary_distribution`, `emission_ds`                                | `primary_distribution` requires `channels` and `bitrate_kb`, with a bitrate of 192, 256, or 320 for 2 channels; 512 for 6 channels; or 512, 768, or 1024 for 10 channels.                                                                   |
| `ac4_frame_rate`           | `23.98`, `24`, `25`, `29.97`, `30`, `47.95`, `48`, `50`, `59.94`, `60`, `native` | Derived from the video frame rate if omitted. The double-speed rates (47.95, 48, 50, 59.94, 60) are normalized to their base rate. With `primary_distribution` or `emission_ds`, only `25`, `29.97`, `50`, `59.94`, or `native` is allowed. |
| `ac4_num_ds_presentations` | integer, 1 or more                                                               | The number of additional dialogue separation presentations. Required when `ac4_encoding_mode` is `emission_ds`.                                                                                                                             |
| `ac4_de_max_gain`          | `0`, `3`, `6`, `9`                                                               | Maximum dialogue enhancement gain, in dB. The default is `9`.                                                                                                                                                                               |

This profile encodes 5.1 AC-4 audio for primary distribution:

```json
{
  "encode_profile": {
    "container": {
      "kind": "hls/fmp4",
      "segment_duration_sec": 2
    },
    "video": [
      {
        "width": 1280,
        "height": 720,
        "bitrate_kb": 2500,
        "frame_rate": "30000/1001",
        "codec": "h264"
      }
    ],
    "audio": [
      {
        "codec": "ac4",
        "channels": 6,
        "bitrate_kb": 512,
        "ac4_encoding_mode": "primary_distribution",
        "ac4_frame_rate": "29.97"
      }
    ]
  }
}
```

Please see the [Create Ad Profile](../reference/create-ad-profile.api.mdx) API reference for the complete list of available encoding parameters.
