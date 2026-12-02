---
sidebar_position: 10
sidebar_label: Image
---

# Image Generation

The **Image API** provides a simple way to extract a single image frame from a media asset stored in the cloud. It is commonly used to generate images without downloading or transcoding the full media file.

The image is captured at a specific position in the source video and returned in a standard image format.

## Use Cases

The Image API is typically used to:

- Generate thumbnail images for media assets
- Create preview frames for asset browsers or dashboards
- Perform quick visual verification of content
- Support quality control and asset review workflows
- Extract still frames without creating intermediate proxies

This endpoint is optimized for **fast, lightweight, on-demand image extraction**.

## Image API

The Image API is accessed using an HTTP GET request with query parameters.

```
GET https://api.galaxy.dolbyrasp.com/image?url=https://my_bucket/my_folder/my_file.mxf&format=png&height=280
```

### Required Query Parameters

- **url**  
  The URL of the media file to extract the image from.

### Optional Query Parameters

- **format**  
  The image format to return.  
  Supported values: `jpeg`, `png`  
  Default: `jpeg`

- **width**  
  The desired width of the image in pixels.  
  Range: `16–3840`  
  If not specified, it is taken from the source frame, or from the cropped region when `crop` is given. If only width is specified, height is calculated from the aspect ratio.

- **height**  
  The desired height of the image in pixels.  
  Range: `16–2160`  
  If not specified, it is taken from the source frame, or from the cropped region when `crop` is given. If only height is specified, width is calculated from the aspect ratio.

- **offset_percent**  
  The percentage offset into the video where the image should be captured.  
  Range: `0–100`  
  Default: `10`

- **crop**  
  The region of the source frame to keep, as `x,y,width,height` fractions of the frame from `0` to `1`, where `x,y` is the top-left corner. If omitted, the whole frame is used. See [Cropping](#cropping).

- **dolby_vision_metadata_url**  
  The URL of a Dolby Vision metadata XML file to associate with the source video.

- **credentials_key**  
  The key of stored credentials to use when accessing the media URL.

### Cropping

The cropped region fills the output image entirely, so cropping is how you produce an image with an aspect ratio the source doesn't have — a square thumbnail from a 16x9 source, for example — without distorting it. This keeps the center 56.25% of a 16x9 frame's width, which is a square:

```
GET https://api.galaxy.dolbyrasp.com/image?url=https://my_bucket/my_folder/my_file.mov&crop=0.21875,0,0.5625,1&width=400
```

You can omit both `width` and `height`, in which case both come from the cropped region, or give just one and let the other follow the crop's aspect ratio. If you give both, their aspect ratio must match the cropped region's, or the request is rejected.

### Using Credentials

Typically, cloud content is not publicly accessible. If the provided `url` is an encrypted link, encode it with `encodeURIComponent()` before placing it in the GET call. Use `encodeURIComponent()` rather than `encodeURI()`: an encrypted link carries its own query string, and `encodeURI()` leaves its `&` and `=` characters unescaped, so they would be read as parameters of the Image API call instead of as part of your URL. If you have registered cloud credentials with the Dolby OptiView Engine, you can reference those credentials in the call.

```
GET https://api.galaxy.dolbyrasp.com/image?url=s3://my_bucket/my_folder/my_file.mxf&format=png&height=280&credentials_key=my_s3_creds
```

## Response

The response is a binary image returned directly in the requested format.

- `Content-Type: image/jpeg` or `image/png`
- The response body contains the image data

This endpoint does not return JSON metadata; the response payload is the image itself.

## Notes

- The Image API is read-only and does not modify the source asset.
- The exact frame captured depends on source encoding and GOP structure.
- Width and height constraints are validated by the service.
