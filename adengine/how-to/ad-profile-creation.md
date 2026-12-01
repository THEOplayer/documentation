---
sidebar_position: 0
---

# Ad Profiles

Before any ads can be processed by the OptiView Ad Engine, you must create one or more **ad profiles**. The purpose of an ad profile is to define the parameters of your encoding, such as resolution, bitrate, etc. This is also where you define the audio normalization you desire and any quality control checks that should be performed.

If you serve different bitrates in different regions, for example, you could create different ad profiles for each region. The goal is to match the ad to the content, so that you have the best possible experience.

### Simple Example

A profile is described by a JSON object. Let's look at a simple example that is defining an encoding ladder with 3 layers -- 2.5 Mbps, 1.2 Mbps, and 600 kbps. We are defining a framerate of 29.97 (more accurately represented as 30000/1001). If the source ad is not 29.97 fps, it will be converted to that framerate. Additionally, if the source ad is not 16x9, letter-boxing or pillar-boxing will be added to make sure that it fits the defined space.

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
      },
      {
        "width": 854,
        "height": 480,
        "bitrate_kb": 1200,
        "frame_rate": "30000/1001",
        "codec": "h264"
      },
      {
        "width": 640,
        "height": 360,
        "bitrate_kb": 600,
        "frame_rate": "30000/1001",
        "codec": "h264"
      }
    ],
    "audio": [
      {
        "codec": "aac",
        "bitrate_kb": 128,
        "channels": 2
      }
    ]
  }
}
```

### Submitting a Profile

You can submit your profile to the Ad Engine service through the API. You would POST to the following endpoint:

```
POST https://api.galaxy.dolbyrasp.com/ad-engine/profile?key=ad_profile_1
```

### Encoding Parameters

There are many encoding parameters that can be set for an output. We recommend that you use the **least** number of explicit parameters, and allow the Ad Engine to select the appropriate values. If you don't set a codec profile, the Ad Engine will set a profile that is appropriate for the dimensions and bitrate of your output. If you know the explicit settings you want, you can set a wide range of parameters, including:

- video properties - codec, bitrate, width, height, dar, etc.
- video codec parameters - profile, level, crf, bitrate_mode, etc.
- color properties - chroma_format, color_primaries, color_trc, color_matrix, etc.
- audio properties - codec, bitrate, etc.
- rate control properties - vbv_buffer_size_kb, vbv_init_occupancy_kb, etc.
- video filters - image overlay, video overlay, text overlay, color conversion, mapped crop, and de-interlace (see [Overlays](#overlays) for the image and video overlays)
- audio filters - normalize

For a complete list of all properties, please refer to the [Create Ad Profile](../reference/create-ad-profile.api.mdx) API reference.

### Overlays

Use an `image_overlay` or a `video_overlay` video filter to burn a logo, a bug or a short clip into the picture. Filters go in the `filters` array of a video rendition and are applied in order. Add the same filters to every rendition of your ladder.

This profile puts a logo in the top-left corner for the whole ad, and a short animated clip in the bottom-right corner from second 2 to second 5:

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
        "codec": "h264",
        "filters": [
          {
            "kind": "image_overlay",
            "payload": {
              "image_url": "https://my_server/overlays/logo.png",
              "x": 40,
              "y": 40,
              "opacity": 0.9
            }
          },
          {
            "kind": "video_overlay",
            "payload": {
              "video_url": "https://my_server/overlays/bug.mp4",
              "x": "W-w-60",
              "y": "H-h-60",
              "start_sec": 2,
              "duration_sec": 3
            }
          }
        ]
      }
    ],
    "audio": [
      {
        "codec": "aac",
        "bitrate_kb": 128,
        "channels": 2
      }
    ]
  }
}
```

Both filters take these settings in `payload`:

| Setting                                       | Description                                                                                                                                              |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `image_url` / `video_url`                     | The `http(s)` URL of the image or video. The Ad Engine fetches it when it encodes an ad, so it must stay reachable for as long as the profile is in use. |
| `x`, `y`                                      | Position of the overlay's top-left corner. Both default to 25.                                                                                           |
| `width`, `height`                             | Size of the overlay. Leave them out to use the default size, described below.                                                                            |
| `opacity`                                     | From 0 (transparent) to 1 (opaque). The default is 1.                                                                                                    |
| `start_sec`, `duration_sec`                   | When the overlay appears, and for how long, in seconds on the output timeline. Without them the overlay stays for the whole ad.                          |
| `fadein_duration_sec`, `fadeout_duration_sec` | Fade the overlay in from `start_sec`, and out before it ends.                                                                                            |

**Sizes and positions.** A plain number for `x`, `y`, `width` or `height` is in pixels of the output rendition, measured from the top-left corner. Without `width` and `height`, the overlay is sized as if its pixels belonged to the source frame, so it takes the same share of the picture on every rendition. On a 3840-pixel-wide source, a 200 x 100 logo comes out 66 x 32 pixels on a 1280-pixel-wide rendition and 33 x 17 on a 640-pixel-wide one. Set `width` and `height` as numbers when you want an exact size.

**Expressions.** To place an overlay relative to the frame, give `x` or `y` as a string. In `x` and `y`, `W` and `H` are the width and height of the source frame, and `w` and `h` are those of the overlay at its own size. The result is converted to output pixels in the same way as the default size. For example, `"W-w-60"` and `"H-h-60"` put the overlay in the bottom-right corner, and `"(W-w)/2"` and `"(H-h)/2"` center it. Because the margin is measured on the source frame, a 60 on a 3840-pixel source is 20 pixels on a 1280-pixel rendition.

A video overlay plays once, and disappears when the clip ends.

### HLS Segment Duration

If you leave out `segment_duration_sec`, the Ad Engine predicts a segment duration for you. You can bias that prediction with `segment_duration_preference` in the `container` object:

| Value      | Effect                                             |
| ---------- | -------------------------------------------------- |
| `balanced` | Keeps the predicted duration. This is the default. |
| `longer`   | Favors buffering efficiency.                       |
| `shorter`  | Favors seek and recovery responsiveness.           |

`segment_duration_preference` is ignored when you set `segment_duration_sec` explicitly, as the earlier example does. This profile lets the Ad Engine choose the segment duration, biased toward faster seeking:

```json
{
  "encode_profile": {
    "container": {
      "kind": "hls/fmp4",
      "segment_duration_preference": "shorter"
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
        "codec": "aac",
        "bitrate_kb": 128,
        "channels": 2
      }
    ]
  }
}
```

### Access from Players

Ad Engine calls are normally authenticated with the `x-rasp-auth-token` header. Some callers can't set custom headers — browser video elements and CDN origin fetches, for example — so a profile can carry its own access settings in an `access` object:

- `profile_auth_token` — a secret token specific to this profile. Callers pass it as the `profile_token` query parameter on the conform call instead of sending the `x-rasp-auth-token` header, so your master token is never embedded in URLs or server logs.
- `allow_public_proxy` — when `true`, the conform endpoint can be used in proxy mode through unauthenticated GET requests.

A profile can also set `cors_config` to control the CORS headers on its output. Set `enabled` to `false` to suppress CORS headers entirely, or list the allowed `origins`; if you omit `origins` while CORS is enabled, all origins are allowed.

### Listing, Editing, and Deleting Profiles

The API allows you to get a list of your profiles, edit a profile, and delete a profile. Please see the API Reference for details on how to perform these actions.
