# Platform and Media Server Changes

Updates to Dolby OptiView's Real-time Streaming Platform and Media Server.

## 2026-12-14

### Media Server

{/* 3.11.3 */}

#### Features

- Stream statistics for RTMP and SRT ingest feeds now include the number of I-frames, P-frames and B-frames received on each video layer, to support frame-type monitoring of contribution encoders. WebRTC feeds and audio tracks report no value for these counts.

## 2026-12-02

### Media Server

{/* 3.11.2 */}

#### Fixes

- General scalability, stability and reliability improvements.

## 2026-11-30

### Media Server

{/* 3.11.1 */}

#### Fixes

- Patched third-party tools to newly released versions.

## 2026-11-26

### Media Server

{/* 3.11.0 */}

#### Features

- Improved resilience during Redis failover.

#### Fixes

- Faster video-quality recovery after temporary network loss.
- General scalability, stability and reliability improvements.

## 2026-11-24

### Media Server

{/* 3.10.1 */}

#### Fixes

- Applied security updates to the media server images.

## 2026-11-18

### Media Server

{/* 3.10.0 */}

#### Features

- New subscriptions use publisher-measured bitrates and video dimensions to choose their initial video quality.
- Video layer information becomes available earlier and updates when publisher measurements change.

#### Fixes

- General scalability, stability and reliability improvements.

## 2026-11-04

### Media Server

{/* 3.9.0 */}

#### Fixes

- Fixed an issue where a broadcast could keep sending media to a viewer node that had shut down unexpectedly, which could cause packet loss for other viewers of the stream.
- Fixed an issue where a viewer connection that failed during setup could prevent a viewer node from shutting down cleanly.
- WebSocket signaling requests sent without an `Upgrade` header now get `426 Upgrade Required` instead of `400 Bad Request`.
- Performance improvements for media servers with many viewers.
- Applied operating system, Node.js and dependency security updates to the media server images.
- General stability and reliability improvements.

## 2026-10-27

### Media Server

{/* 3.8.0 */}

#### Features

- Improved Adaptive Bitrate (ABR) for WebRTC publishers that send keyframes only on request (browsers / Web SDK). ABR no longer waits for the next keyframe before probing for a higher layer, so viewers reach higher quality faster on streams with long keyframe intervals.

#### Fixes

- Fixed an issue where a viewer could stay on the previous simulcast layer after ABR selected a new one, when the keyframe request for the new layer was lost.
- Fixed an issue that could cause a media server to restart while streams were being stopped.
- General stability and reliability improvements.

## 2026-10-08

### Media Server

{/* 3.7.0 */}

#### Features

- Improved Adaptive Bitrate (ABR) for multiview playback. A view that is newly projected into a multiview layout now starts playing without being muted first, and ABR probing for higher layers now works when several video tracks share one connection.
- ABR now applies the `maxWidth`, `maxHeight` and maximum layer limits of a view in all cases: when it selects the first layer, when it probes for more bandwidth, and when the view is attached to a new source. ABR no longer probes for a layer that the view is not allowed to receive.
- ABR stops probing for more bandwidth when the view is already at the highest layer allowed by its maximum bitrate and other filters.

#### Fixes

- Fixed an issue where a viewer could receive no media for a source when a multiview projection referenced a layer (encoding id) that the source does not have.
- Fixed an issue where a layer that did not yet report a bitrate could be selected as the starting layer.
- Fixed an issue where multiview playback could stop sending video for a source after a temporary drop in bandwidth and not recover. When bandwidth is below the lowest layers, sources keep playing on their lowest layer instead of being muted, unless they exceed the view's maximum bitrate.
- Fixed an issue where ABR probing could not raise the bandwidth estimate when the gap between layers was more than 5 Mbps.
- General stability and reliability improvements.

## 2026-09-30

### Media Server

{/* 3.6.3 */}

#### Fixes

- Fixed an issue where AV1 broadcasts contributed over RTMP could not be played back in recent versions of Chrome. The viewer connected and received video, but no frames were decoded.
- Fixed an issue where AV1 broadcasts contributed over RTMP had no video when the encoder sent a codec configuration without a sequence header.

## 2026-09-07

### Media Server

{/* 3.6.0 */}

#### Features

- Improved Adaptive Bitrate (ABR) bandwidth allocation for multiview playback. The available bandwidth is now shared across views by priority: audio first, then layers pinned by the client, then the main view, and finally the remaining views, weighted by their size on screen. Views are no longer starved when the main view takes the full bandwidth budget.
- Non-main views in a multiview stream now start on their lowest layer instead of their highest layer, so the link is not overloaded when playback starts. ABR then ramps each view up as bandwidth allows.
- Added an option to keep forwarding layers pinned by the client even when the pinned layers together exceed the estimated bandwidth, instead of muting them. When a pinned layer is muted because of bandwidth, the viewer can now receive a `trackMuted` event that explains why.
- Added an opt-in fix for RTMP re-streams from WebRTC contribution. Some RTMP destinations, such as YouTube, showed glitches when the WebRTC source changed resolution during the broadcast. When enabled on the account, the media server now opens a new connection to the destination on a video configuration change, and hands over without a gap. Contact support to enable this option.
- Added per-track logging of the encoding to bitrate and resolution mapping to make multiview layer selection easier to diagnose.

#### Fixes

- Fixed an issue where an RTMP re-stream could stay in a "connected" state forever, without sending any media, if the destination accepted the connection but never answered the publish request. The re-stream now fails after 10 seconds, so it can be reported and restarted.
- Fixed an issue where ABR bandwidth estimation on Firefox counted bandwidth probes as packet loss, which could pin the estimate far below the available bandwidth and cause freezes in multiview playback.
- General stability and reliability improvements.

## 2026-08-17

### Media Server

{/* 3.5.1 */}

#### Features

- Improved RTMP diagnostics for RTMP contribution, RTMP pull, and RTMP re-streams, so intermittent connection issues can be investigated faster.

#### Fixes

- Fixed a bug where RTMP contribution could intermittently disconnect 30 seconds after the broadcast started, even though media was still being received.
- Fixed an issue where a viewer could connect to a live stream successfully but receive no media.
- Fixed a memory leak on RTMP contribution nodes, where connections that ended immediately after being accepted were not cleaned up.
- General stability and reliability improvements.

## 2026-08-13

### Media Server

{/* 3.5.0 */}

#### Features

- Added UTC timestamp insertion for H.264 broadcasts. When enabled, the platform stamps each video frame with the server's UTC receive time as frame metadata (an unregistered SEI message, in Unix-epoch milliseconds), so players and downstream tools can measure end-to-end latency, align multiple feeds, or correlate media with external events. It is available for RTMP, RTMPS, and SRT contribution, applies to both passthrough and transcoded layers, and does not re-encode passthrough video. Enable it on a publish token, or for an individual broadcast with the `enableUTCInsertion` publishing parameter. Frames that already carry an `onFi`/AMF sender timestamp are never overwritten, so this is intended for sources that do not already send timecodes.

#### Fixes

- Fixed an issue where a broadcast that stopped immediately after it started could continue to be reported as active, so the stream appeared to still be publishing after it had ended.
- Applied operating system and dependency security updates to the media server images.
- General stability and reliability improvements.

## 2026-07-16

### Media Server

{/* 3.4.3 */}

#### Fixes

- Improved RTMP re-stream reliability by handling output back-pressure to prevent stream corruption.
- Fixed audio distortion that could occur with loud audio sources during WebRTC playback.
- Fixed an issue where recordings of simulcast WebRTC streams could be missing video.
- Improved Adaptive Bitrate (ABR) resilience on links with high RTT variation, preventing unnecessary switches to lower-quality layers.
- Fixed an issue where abnormal viewer disconnections could prevent new viewers in a region from receiving media.
- Updated the SRT library to version 1.5.6 to address a security vulnerability.

## 2026-07-08

### Media Server

{/* 3.4.1 */}

#### Fixes

- Improved connection stability by preventing idle internal connections from timing out.

## 2026-07-03

### Media Server

{/* 3.4.0 */}

#### Features

- Added support for H265 (HEVC) video when [re-streaming](/millicast/distribution/re-streaming) over SRT.
- RTMP re-streams now automatically generate silent audio when the source stream has no audio track, improving compatibility with destinations that require an audio track.

#### Fixes

- Improved [re-stream](/millicast/distribution/re-streaming) error messages to make issues easier to diagnose.
- Fixed an issue where some media statistics were missing for re-streams.
- General stability and reliability improvements.

## 2026-06-22

### Media Server

{/* 3.3.4 */}

#### Fixes

- Fixed a bug where `maxBitrate` in the view request was ignored for non-legacy ABR strategies.

## 2026-05-28

### Media Server

{/* 3.3.1 */}

#### Features

- Improves the stability and consistency of the Adaptive Bitrate (ABR) layer selection for WebRTC and changes the default ABR strategy to "bandwidth" mode consistent with OptiView Player instead of the old legacy mode that is now deprecated and no longer available except through special request.
- Bandwidth strategy now starts on the highest quality layer instead of the lowest quality layer to remain consistent with the OptiView Player.

## 2025-09-09

### Media Server

{/* 3.1.2 */}

#### Features

Introducing Adaptive Bitrate (ABR) Strategies for WebRTC. This feature introduces the ability to choose on a viewer-by-viewer basis how aggressively to apply ABR switching when ABR streaming is used. It is inline with [OptiView Player's existing strategies](/theoplayer/getting-started/frameworks/react-native/abr/#abr-configuration).

For now, users must set this value when choosing playback to utilize the feature, in the future we will set `quality` to be the default.

The options are:

- `quality`: This strategy is more aggressive at up-switching and will try to maximize available bandwidth at any given moment. It tries to connect on the highest quality possible and stay there. Recommended for audiences with a network and where quality is most important.
- `bandwidth`: This strategy is in between `quality` and `performance` and isn't as aggressive as `quality`. It will more quickly switch down layers in cases of poor network and will attempt to switch back up more conservatively. It is recommended as a balance between `quality` and `performance`
- `performance`: This strategy will prioritize smooth playback over highest quality. It will start with the lower layer available and will switch up more slowly when network performance is consistent and stable.
- _null_: Omitting this value will preserve the legacy behavior of our ABR algorithm as it is today

As this is a new feature, we welcome customer feedback. For even more information, please see our [player documentation](/millicast/playback/players-sdks/web/player/#controlling-abr-strategies).

## 2025-08-04

### Media Server

{/* 3.1.0 */}

#### Features

- With [OBS 31.1](https://github.com/obsproject/obs-studio/releases/tag/31.1.2), you can now use [Enhanced Broadcasting](/millicast/software-encoders/obs/enhanced-broadcasting-multitrack-video/) to do all of the ABR generation at the edge. See the linked page for more details on how to work with eRTMP and OBS. In a future release look for full ladder control from the server-side. For more information, please reach out to your account representative
- There is a new beta feature to correct audio and video timestamps that are delayed or suddenly change in an incoming stream. As the feature is in beta, please contact your Dolby OptiView account representative to have this enabled for your account. The same feature can improve recording audio-video sync in packet-loss.
- The [Cloud Transcoder](/millicast/distribution/cloud-transcoder/) now supports fraction frame rates (`59.94` and `29.97`). These frame rates need to be enabled on your account so please contact your account representative to get started

#### Fixes

- In the enhanced RTMP workflow, there were some cases where ABR layers were not always viewable in neighboring regions. This is now fixed and all layers will be available in all regions with eRTMP

## 2025-06-23

### Media Server

{/* 3.0.2 */}

#### Features

- Re-stream has had an update which will allow you to add, enable, and disable re-streams for a running stream so that you can restart an individual re-stream without having to restart your entire contribution stream. See more in our [re-stream](/millicast/distribution/re-streaming) guide

#### Fixes

- Minor improvements such as RTT added for SRT connections in Live Monitor

## 2025-05-03

### Media Server

{/* 3.0.1 */}

#### Features

- Added `sourceId` and `simulcastId` metadata to the payload of [Feed Webhooks](/millicast/webhooks/feeds/)

#### Fixes

- Fixed packet loss metrics in the Live Monitor being incorrect when the first few packets were lost
- Improved A/V sync in recordings when there is packetloss on the ingest
- Fixed undercalculation of usage for WebRTC and RTMP ingests

## 2025-03-13

### Media Server

#### Features

- Introducing SRT output with the re-stream feature. Now you will have the ability to have Millicast be the SRT Caller (push) and send SRT out just like you can already with RTMP.
- Introducing Auto-Configuration for OBS Broadcaster. Now you can choose Dolby Millicast as a streaming provider in OBS and enable encoding Adaptive Bitrate (ABR) from OBS to achieve smooth playback on any device without incurring channel fees or using the Real-time Cloud Transcoder. Read more in our [OBS Enhanced Multitrack Video Guide](/millicast/broadcast/software-encoders/obs/obs-enhanced-broadcasting-multitrack-video.mdx).
- Introducing RTMP Enhanced V2 support! An encoder has always been able to send multiple video tracks over separate RTMP connections to deliver Adaptive Bitrate (ABR) to viewers, now this is possible with a single RTMP connection and multiple video tracks.
- Introducing IPV6 support for playback. For viewers on Internet Service Providers (ISPs) that only provide IPV6 addresses, we have introduced support for IPV6. This is currently opt-in, please contact your account manager if you would like to test this feature. This will be available more broadly in a future release.
- Added the ability to increase the minimum delay for RTMP publishing so that multiple video tracks can be manually timed for sync when an encoder delay exists between ABR layers. Refer to the `extraLatency` parameter in our [Publishing Parameters](/millicast/broadcast/publishing-parameters.md) section.
- Introducing High Availability Management. This feature allows for effective switching between primary and redundant stream(s) through reassignment of priority for specified streams. Stream priority can now be set on the Publish Token. Read more in the [High Availability Management](/millicast/broadcast/redundant-ingest/high-availability-management.md) guide.

## 2024-11-14

### Media Server

- Where incorrect (higher then expected) viewer counts were being reported a fix has been implemented to report the correct number of viewers
- For Metadata workflows with RTMP utilizing AMF OnFi messages for [inserting timestamps](/millicast/playback/frame-metadata.md#metadata-source-identification), to improve playback to a bug in Google Chrome, timestamps will only be reported on keyframes. The issue with Chrome has been patched and will resolve as users update their versions of Chrome. For more information on this bug, please refer to our [knowledge base article](https://support.dolby.io/hc/en-au/articles/11057317291663-Playback-Issues-with-SEI-Messages-in-H-264-Streaming).

## 2024-05-28

### Media Server

#### Features

- Introduced initial support for our "re-stream" capability. This is the ability to stream from Dolby to other platforms via RTMP. For more details, review our [documentation for Re-stream](/millicast/distribution/re-streaming.mdx). If you want to start using this feature, please [contact our sales team](https://optiview.dolby.com/contact/) .
- Updates to our Cloud Transcoder to pass RTMP AMF messages to every simulcast layer of the adaptive bitrate ladder.

#### Fixes

- Fix for an issue where in some cases with [Backup Publishing](/millicast/broadcast/redundant-ingest/index.mdx) audio did not fail over.
- Improvements to error messages with our [Live Clipping](/millicast/distribution/stream-recordings/live-clipping.mdx) feature.
- Improvements in certain cases when streaming with AV1.
- Fixed an issue where the plus character (+) in an SRT URL was not handled as whitespace correctly.
- Fix for certain media streams where the top layer desynchronized from the lower renditions when using Cloud Transcoder with "Passthrough" mode.

## 2024-04-11

### New Regional Clusters in Sao Paulo and Sydney

Deployed new regional clusters that can be [specified by a stream or an account](/millicast/api/cluster-get-clusters-info). This increases the global footprint of the service and reduces end-to-end latency in specific regions.

## 2024-03-14

### Media Server

#### Features

- Introduced support for obtaining an individual viewer's bandwidth consumption while using syndication. The feature introduces a new `customViewerData` parameter for creating a self-signed token. Customers who have this feature enabled can pass per-viewer metadata via a self-signed subscriber token on a per-viewer basis and then get individual viewer records back as a report via the [Advanced Analytics](/millicast/api/reporting/records-get-viewer-records/) API. If you want to start using this feature, please contact sales.

- Introduced server updates to support extracting RTMP Action Message Format (AMF) messages and passing them through to the client. Please contact your sales engineer for a demonstration.

- Improved SRT ingests to take advantage of the **Low latency RTMP** flag on a publishing token. When this flag is enabled for an SRT ingest, a buffer responsible for synchronizing audio and video is reduced to reduce end-to-end delay with SRT. This feature improves SRT latency, but in some cases where audio packets are not delivered close together, this flag may result in out-of-sync audio and video. We recommend disabling this flag in that case.

#### Fixes

Improved capture timestamps in certain ingest cases.

---

## 2024-01-22

### Media Server

#### Features

- Introduced a geo-cascading feature to improve the streaming experience for viewers around the world. The feature uses a network of clusters that are strategically placed in various geographical locations. This way, viewers can connect to clusters located closest to their location and experience reduced latency and improved reliability. For more information, see the [Geo-cascading](/millicast/distribution/multi-region-support/geo-cascading.mdx) guide.

- The platform supports publishing multiple redundant feeds into more than one region to improve the reliability of broadcasting. The platform now supports a **priority** publish parameter that lets you specify the priority of each feed. This way, in the case the primary feed disconnects, viewers will automatically receive the available feed with the highest priority. For more information, see the [Redundant Ingest](/millicast/broadcast/redundant-ingest/index.mdx) document.

- Introduced the **videoTargetBitrate** publish parameter for defining the target bitrate of the streamed video content when using SRT or RTMP. The parameter helps the service determine what layer to send to viewers while using [Simulcast](/millicast/distribution/using-webrtc-simulcast) to deliver a more consistent viewer experience. For more information, see the [publish parameters](/millicast/broadcast/index.mdx#publish-parameters) section of the [Broadcast](/millicast/broadcast/index.mdx) document.

---

## 2023-10-30

### Media Server

#### Features

- The server now supports the H.265 codec for Secure Reliable Transport (SRT) streaming and recording. Using the codec is available only in native applications, as web browsers do not yet support it for WebRTC.

- Support for [Enhanced RTMP](https://github.com/veovera/enhanced-rtmp) to allow using Real-Time Messaging Protocol (RTMP) with the H.265 and AV1 codec. This feature is available in [OBS](https://obsproject.com/blog/obs-studio-29-release-notes) as well. HDR support is not yet supported.

#### Fixes

Minor fixes and improvements for RTMP publishers.

## 2023-07-24

### Media Server

#### Features

- Added a new **low latency** mode to RTMP publishing, which is enabled by default on all new publishing tokens. This feature reduces RTMP latency by 200-400ms.
- Introduced significant improvements to connection rates and setup times.

#### Fixes

- Fixed an issue with the Videon Edgecaster which required a restart to stream with RTMP.
- Fixed an SRT A/V desync issue which was observed with several hardware encoders, such as Kiloview, LiveU, and PVI.
- Fixed an SRT recording issue where audio playback was impacted by significant audio drops with several hardware encoders such as Kiloview, LiveU, and PVI.
- Fixed a race condition that could lead to recording errors.

---

## 2023-03-29

### Support for Syndicated Content

The Dolby.io Real-time Streaming APIs now support the ability to track usage data across multiple streaming partners on a single stream by adding a `trackingId` parameter to an API-generated [Subscribe token](/millicast/streaming-dashboard/token-api.mdx) or [self-signed subscribe tokens](/millicast/streaming-dashboard/subscribe-tokens.mdx).

This "syndication" mechanism allows you to send the same stream to multiple cohorts of viewers whilst tying viewer data to a cohort via `trackingId`.

By querying your aggregated viewer data with the [Analytics API](/millicast/analytics/index.md) you can determine how much bandwidth was consumed, how many viewers were watching for which provider, and a few other statistics.

For more information, see the [Syndication](/millicast/distribution/syndication) article.

---

## 2022-12-04

### Support for SRT Ingest

Added support for ingesting SRT protocol. SRT has become the standard for replacing RTMP as a contribution protocol for broadcast workflows over IP.

For more information, see:

- The [SRT](/millicast/broadcast/srt.mdx) article
- The [OBS using SRT](/millicast/broadcast/software-encoders/obs/index.mdx) article

---

## 2022-10-31

### WHEP support for playback

Introduced support for WebRTC-HTTP Egress Protocol (WHEP) in Millicast to offer standardization of WebRTC playback. This allows streaming services, Content Delivery Networks (CDNs), and WebRTC Transmission Networks (WTNs) to use multiple vendors to support their WebRTC-based services. This specification is based on [this](https://www.ietf.org/archive/id/draft-murillo-whep-00.html) draft and will be updated to upcoming versions as soon as they are available. The WHEP endpoint is available [here](/millicast/api/director/whep-whep-subscribe).

### New Regional Cluster in Bangalore

Deployment of a new regional cluster that can be [specified by a stream or an account](/millicast/api/cluster-get-clusters-info). This increases the global footprint of the service and reduces end-to-end latency in specific regions.

---

## 2022-09-01

### Introduced VP9 Codec Support for 4:4:4 Chroma Subsampling

Introduced support for VP9 codec that provides better color fidelity with the support of more color formats for remote post-production workflows.

---

## 2022-06-30

### Web Viewer Multi-view Support

Introduced the Web Viewer multi-view support that allows customers to display multiple streams in a single viewer and interactively switch between them. The multi-view web viewer can be configured in the [Dolby.io dashboard](https://streaming.dolby.io/) with a no-code hosted player, removing the need to deploy multiple player instances to view multiple streams.

For more information, see:

- The [Building a WebRTC Live Stream Multiviewer App](https://optiview.dolby.com/resources/blog/streaming/building-a-webrtc-live-stream-multiviewer-app/) blog post

### New Regional Clusters in Amsterdam and Singapore

Deployed new regional clusters that can be [specified by a stream or an account](/millicast/api/cluster-get-clusters-info). This increases the global footprint of the service and reduces end-to-end latency in specific regions.

---

## 2022-06-01

### Support for RTMP MBR

Introduced the RTMP MBR support that allows customers to live stream multiple bitrates from professional RTMP encoders and deliver WebRTC Simulcast. For more information see, the [Simulcast](/millicast/distribution/using-webrtc-simulcast) document.
