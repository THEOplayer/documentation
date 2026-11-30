---
sidebar_position: 1
---

# Ad Conformance

The OptiView Ad Engine can just-in-time convert your ad from a master format into your streaming delivery format. Ads are often sourced from master media files such as high bitrate MP4 or MOV files. Sometimes the master media files is referenced in a VAST (Video Ad Serving Template) file. Or, the ad may actually already be in an HLS format, but you need to convert it to a different bitrate ladder. On the delivery side, you may want to create a single MP4 file or a multi-bitrate HLS file. You may want to create an HLS, but have that HLS be referenced in a VAST file. All of these different types of conformance can be executed by the OptiView Ad Engine:

- Media → MP4
- Media → HLS
- Media → VAST
- VAST → HLS
- VAST → VAST

Which conversion the Ad Engine performs depends on: (1) the specified ad profile and (2) the parameters of the Ad Engine call. For example, if your `ad_profile_1` is creating an HLS, and you want the result returned to you in a VAST file, it would look like:

`https://api.galaxy.dolbyrasp.com/ad-engine/conform?profile=ad_profile_1&url=https://ad_server.com/ad123.mp4&output_format=vast`

### Media → MP4

The output format of your media is defined by the Ad Profile. If you set the profile to encode to an MP4, then you will get a single MP4 output rather than an HLS multi-layer output. Let's say that you have created the ad profile named `mp4_ad_profile` shown below:

```json
{
  "encode_profile": {
    "container": {
      "kind": "mp4"
    },
    "video": [
      {
        "width": 1280,
        "height": 720,
        "bitrate_kb": 2500,
        "codec": "h264",
        "frame_rate": "30000/1001"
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

You could conform your original ad into that MP4 format with the following:

`https://api.galaxy.dolbyrasp.com/ad-engine/conform?profile=mp4_ad_profile&url=https://my_location/my_source.mp4&output_format=media`

### Media → HLS

If your ad profile encodes to HLS, the Ad Engine produces a multi-bitrate HLS output instead of a single file. You could conform your original ad into the HLS `ad_profile_1` format with the following:

`https://api.galaxy.dolbyrasp.com/ad-engine/conform?profile=ad_profile_1&url=https://my_location/my_ad.mp4&output_format=media`

The source does not have to be a master file. If you have an ad that is already in HLS but in the wrong format — for example, delivered at a bitrate ladder that does not match your content — the Ad Engine can convert it to a different set of bitrates. It uses the highest bitrate rendition in the source HLS as the master for the new output, so the output cannot exceed the quality of that rendition: a source whose top rendition is 540p will not produce a 4K output that looks perfect.

### Media → VAST

If you want an HLS output that is referenced by a VAST XML file, then you need to specify that the `output_format=vast`.

`https://api.galaxy.dolbyrasp.com/ad-engine/conform?profile=ad_profile_1&url=https://my_location/my_ad.mp4&output_format=vast`

### VAST → HLS

If your input is a VAST file that points to a media file, the Ad Engine will automatically use the media that is referenced.

`https://api.galaxy.dolbyrasp.com/ad-engine/conform?profile=ad_profile_1&url=https://my_location/my_vast.xml&output_format=media`

### VAST → VAST

If your input is a VAST file that points to a media file, and you want your output to be a VAST file that points to an HLS, you would set the `output_format=vast`.

`https://api.galaxy.dolbyrasp.com/ad-engine/conform?profile=ad_profile_1&url=https://my_location/my_vast.xml&output_format=vast`

### VAST Files with Several Ads

A VAST file can hold an Ad Pod: several `<Ad>` elements, each with a `sequence` attribute. The Ad Engine conforms every ad in the pod, in sequence order, and joins them into one output. A VAST file without an Ad Pod conforms its first stand-alone ad. The call is the same as for a single ad:

`https://api.galaxy.dolbyrasp.com/ad-engine/conform?profile=ad_profile_1&url=https://my_location/my_pod.xml&output_format=media`

To see what happened to each ad, ask for `output_format=json`. The response names the output and describes the pod in `meta.pod`:

```json
{
  "url": "https://api.galaxy.dolbyrasp.com/asset/c1b3.../playlist.m3u8",
  "meta": {
    "pod": {
      "requested_ad_count": 2,
      "ad_count": 2,
      "substituted_count": 0,
      "skipped_count": 0,
      "duration": 45.417,
      "ads": [
        { "sequence": 1, "ad_id": "ad1", "status": "conformed", "declared_duration": 15, "duration": 15.416667 },
        { "sequence": 2, "ad_id": "ad2", "status": "conformed", "declared_duration": 30, "duration": 30.0 }
      ]
    }
  }
}
```

`declared_duration` is the duration the VAST file states and `duration` is the length of the conformed ad. Each ad has a `status` of `conformed`, `substituted` or `skipped`. With `output_format=vast`, the output VAST file marks each ad with an `<Extension type="dolby-ad-engine-outcome">` that carries the same `status`, together with `entryIndex`, `sequence` and `sourceAdId`.

### When an Ad in a VAST File Cannot Be Conformed

An ad can fail because it has no linear creative, a wrapper cannot be resolved, its media file cannot be found, or it fails quality control. Use `on_ad_failure` to choose what happens:

| Value        | Effect                                                                                                        |
| ------------ | ------------------------------------------------------------------------------------------------------------- |
| `substitute` | The default. Replace the ad with an unused stand-alone ad from the same VAST file. If there is none, skip it. |
| `skip`       | Leave the ad out without substituting.                                                                        |
| `fail`       | Fail the whole request, for callers that have their own fallback.                                             |

`on_ad_failure` applies to ads in a VAST file. A media file that fails always fails the request. This call skips a missing ad and returns the rest of the pod:

`https://api.galaxy.dolbyrasp.com/ad-engine/conform?profile=ad_profile_1&url=https://my_location/my_pod_with_missing_ad.xml&on_ad_failure=skip&output_format=json`

In the `meta.pod` of the response, the skipped ad has `"status": "skipped"`, the `reason` it failed, and a `vast_error_code`, and `skipped_count` is 1:

```json
{
  "sequence": 1,
  "ad_id": "ad1",
  "status": "skipped",
  "reason": "URL access error: Unexpected HTTP response status=404",
  "vast_error_code": 405,
  "declared_duration": 15
}
```

With `fail`, the call returns `422` and the message names the ad that could not be conformed.

### How the Ad Engine Recognises VAST

By default (`input_format=auto`) the Ad Engine treats a `url` whose path ends in `.xml` as VAST, and one that ends in a known media extension, such as `.mp4`, `.mov`, `.mxf`, `.ts` or `.m3u8`, as media. The query string is ignored. For any other URL, such as an ad server endpoint, it reads the first kilobyte: an XML content type, or a body that starts with `<?xml` or `<VAST`, means VAST, and anything else is media.

Set `input_format` to `vast` or `media` to skip the detection. Remember to encode a `url` that has a query string of its own:

`https://api.galaxy.dolbyrasp.com/ad-engine/conform?profile=ad_profile_1&url=https%3A%2F%2Fad_server.com%2Fvast%3Fplacement%3Dpreroll&input_format=vast&output_format=media`
