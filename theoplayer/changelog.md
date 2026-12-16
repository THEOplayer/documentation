# Changelog

These are the release notes for THEOplayer 11.0.0 and higher. For older versions, see:

- [Version 10.x](https://optiview.dolby.com/docs/theoplayer/v10/changelog/)
- [Version 9.x](https://optiview.dolby.com/docs/theoplayer/v9/changelog/)
- [Version 8.x](https://optiview.dolby.com/docs/theoplayer/v8/changelog/)
- [Version 7.x](https://optiview.dolby.com/docs/theoplayer/v7/changelog/)
- [Version 5.x and 6.x](https://optiview.dolby.com/docs/theoplayer/v6/changelog/)
- [Version 2.x, 3.x and 4.x](https://optiview.dolby.com/docs/theoplayer/v4/changelog/)

## 🚀 11.18.0 (2026/12/15)

### Web

#### ✨ Features

- Added experimental `PlayerConfiguration.retainKeySystemOnSourceChange`. When enabled, DRM key sessions are kept for a short time after a source change, so a next source with a compatible DRM configuration and the same DRM initialization data can play without a new license request. For each key session that is used again, the player fires the new `contentprotectionreuse` event instead of `contentprotectionsuccess`.
- Added per-source HbbTV playback options via `TypedSource.hbbtv`.

#### ⚡ Improvements

- Improved the handling of OptiView Real-time Streaming (Millicast) streams whose source stops broadcasting: the player now dispatches a `waiting` event and lowers its `readyState`, and resumes playback by itself when the source starts broadcasting again.

#### 🐛 Issues

- Fixed an issue where changing the source during an AirPlay session ended the session and left the player black instead of loading the new source. The new source now plays on the AirPlay receiver, or locally when it cannot be played over AirPlay.
- Fixed an issue where DASH playback could fail on HbbTV 1.0 and 1.5 devices because the player used a video element instead of the A/V Control object. DASH playback through the HbbTV player is now also supported on YouView devices.
- Fixed an issue where the player sent a CMCD `bye` request at the end of a session to OptiView Live Streaming endpoints from other providers, whose CDNs do not support it.
- Fixed an issue where the `playing` event was dispatched twice when playing an OptiView Real-time Streaming (Millicast) stream.
- Fixed an issue where playback could stall on DASH streams with adaptation-set switching when the DRM key of a quality became output-restricted, for example after HDCP was lost. Such qualities are now skipped until the key is usable again.
- Fixed an issue where FairPlay-protected HLS videos played locally in Safari but stalled when streamed to a TV using AirPlay.
- Fixed an issue where the player stayed on its initial quality on DRM-protected HLS streams whose HE-AAC audio is declared as `mp4a.40.5` in the multivariant playlist.
- Fixed an issue where a KeyOS DRM configuration would ignore its `integrationParameters`, `queryParameters` and `clearkey` properties.
- Fixed an issue where some CMCD reports were not sent on smart TVs running Chromium 80 or older, such as Samsung Tizen 5.5 and 6.0 and LG webOS 5 and 6.
- Fixed an issue where PlayReady playback failed on Edge on Windows with "Error while applying license response" when the license server issued persistent licenses, for example with EZDRM. This also affected OptiView Live Streaming channels with PlayReady as the preferred key system.
- Fixed an issue where some Chromium-specific playback workarounds were not applied on Samsung Tizen 3.0 and higher.
- Fixed an issue where the player stored a user identifier in the browser's local storage even when neither OptiView Live Streaming nor CMCD reporting was used.

### Android

#### ✨ Features

- Added experimental `THEOplayerConfig.Builder.retainKeySystemOnSourceChange`. When enabled, DRM key sessions are kept for a short time after a source change, so a next source with a compatible DRM configuration and the same DRM initialization data can play without a new license request. For each key session that is used again, the player fires the new `contentprotectionreuse` event instead of `contentprotectionsuccess`.

#### ⚡ Improvements

- Replacing or clearing a callback with `player.cast.chromecast.setConnectionCallback()` now cancels any in-flight Chromecast connection callback and treats its result as `null`.

#### 🐛 Issues

- Fixed an issue where offline OptiView Live Streaming channels could trigger repeated discovery requests in quick succession. The player now spaces out retries and keeps checking for the channel to come back online.
- Fixed an issue where the player sent a CMCD `bye` request at the end of a session to OptiView Live Streaming endpoints from other providers, whose CDNs do not support it.
- Fixed an issue where all network requests could stall for up to 30 seconds after the player cancelled many requests in a short time, which could freeze playback of low-latency HLS streams.
- Fixed an issue where canceled HTTP requests could continue running after they were no longer needed.
- Fixed an issue where the player could incorrectly report that it was playing while paused on content without Google Dynamic Ad Insertion (DAI).

### iOS

#### ✨ Features

- Added experimental `THEOplayerConfigurationBuilder.retainKeySystemOnSourceChange`. When enabled, the same player can reuse a FairPlay key across online source changes without requesting another license.

#### 🐛 Issues

- Fixed an issue where the player sent a CMCD `bye` request at the end of a session to OptiView Live Streaming endpoints from other providers, whose CDNs do not support it.
- Fixed an issue where OptiView Ads resumed content too early after a break containing multiple ads.
- Fixed an issue where the player dispatched a `waiting` event but no `playing` event when a Google IMA ad continued playing after buffering.
- Fixed an issue where renewing the license of a cached stream with `CachingTaskLicense.renew` left the `CachingTask` in the `.loading` status (and `.idle` after an app restart) instead of `.done`, and did not report a failed renewal.

### tvOS

#### 🐛 Issues

- Fixed an issue where the player sent a CMCD `bye` request at the end of a session to OptiView Live Streaming endpoints from other providers, whose CDNs do not support it.
- Fixed an issue where the player dispatched a `waiting` event but no `playing` event when a Google IMA ad continued playing after buffering.
- Fixed an issue where a Google IMA ad would stay paused after the viewer closed the dialog opened from an ad icon.

### Roku

#### ✨ Features

- Added support for MediaKind VOD assets to the MediaKind connector. For a session with `live` set to `false`, the connector adds the MediaKind DRM configuration to MediaKind sources, merged with the source's `contentProtection`, and starts the MediaKind SSAI integration for sources with a `mediakind` ad description or SSAI configuration.
- Added `addInterceptor` and `removeInterceptor` to the OptiView Live Streaming API (`player.theolive`), so that several interceptors can rewrite the discovery response one after another, in the order they were added.

#### 🐛 Issues

- Fixed an issue where the player sent a CMCD `bye` request at the end of a session to OptiView Live Streaming endpoints from other providers, whose CDNs do not support it.
- Fixed an issue where MediaKind session beacons did not identify live playback. Beacons now send `type` (`live` or `vod`) and `live` instead of `isLive`.

#### 👎 Deprecations

- Deprecated `discoveryResponseInterceptor` on the OptiView Live Streaming API. Use `addInterceptor` instead. Setting `discoveryResponseInterceptor` replaces all interceptors, including the ones added with `addInterceptor`.

## 🚀 11.17.2 (2026/12/11)

### Roku

#### 🐛 Issues

- Fixed an issue where ad events could be dispatched incorrectly.

## 🚀 11.17.1 (2026/12/07)

### Web

#### ✨ Features

- Added `active` and `inactive` events to `player.millicast`, which are dispatched when a source of an OptiView Real-time Streaming (Millicast) stream starts or stops broadcasting.

#### 🐛 Issues

- Fixed an issue on iOS Safari where CMCD playback states and the session end were not reported when the page was hidden or closed, because the browser does not fire beforeunload there.

### Android

#### ✨ Features

- Added `active` and `inactive` events to the OptiView Real-time Streaming (Millicast) integration, which are dispatched through `player.millicast` when a source of an OptiView Real-time stream starts or stops broadcasting. The player now dispatches a `waiting` event when the sources of all enabled tracks have stopped broadcasting.

### iOS

#### ✨ Features

- Added the `ACTIVE` and `INACTIVE` events to `MillicastEventTypes`, which are dispatched by the OptiView Real-time Streaming (Millicast) integration when a source of an OptiView Real-time stream starts or stops broadcasting. The player now dispatches a `waiting` event when the source that is being played has stopped broadcasting, and a `playing` event when it resumes.

#### 🐛 Issues

- Fixed an issue where `ads.currentAdBreak` still returned the ending ad break during `AD_BREAK_END` events, for ad integrations registered with `registerServerSideIntegration` or `registerClientSideIntegration`.
- Fixed an issue where pausing an OptiView Real-time stream while playback was starting still dispatched a `playing` event before the `pause` event.
- Fixed an issue where the player could crash when it was destroyed, or when `ABRConfiguration.preferredMaximumResolution` was changed, after an OptiView Real-time stream was stopped.

## 🚀 11.17.0 (2026/12/01)

### Web

#### ✨ Features

- Added the `keySystem` property to the `contentprotectionsuccess` event and to `ContentProtectionError`, indicating which key system was used.

#### 🐛 Issues

- Fixed an issue where `player.errorObject` kept reporting the previous source's error after `player.stop()` or when setting a new Google DAI source, until the stream metadata was loaded.
- Fixed an issue where the player could keep switching back and forth between two qualities on HLS streams when the network speed was close to what the higher quality requires.
- Fixed an issue where clicking a CSAI IMA pre-roll ad would not open its click-through page when OptiView Ads was also configured on the source.
- Fixed an issue where a buffering spinner could stay visible after back-to-back OptiView Ads ad breaks with VAST ads.
- Fixed an issue where selecting an HLS quality with a missing or restricted DRM key could stall playback. The player now excludes those qualities and switches to an available quality when possible.
- Fixed an issue where PlayReady playback failed on Edge on Windows for streams with an on-demand PlayReady header.

### Android

#### ✨ Features

- Added the `keySystem` property to `ContentProtectionSuccessEvent` and `ContentProtectionException`, indicating which key system was used. Fatal DRM errors are now reported as a `ContentProtectionException`.

#### 🐛 Issues

- Fixed an issue where Google IMA ads after the first ad in an ad break could fail with a decoder initialization error on some devices.

### iOS

#### ✨ Features

- Added `TheoLiveSource(src:)` for creating an OptiView Live Streaming source from its distribution ID, in line with the Web and Android SDKs.

#### 🐛 Issues

- Fixed an issue where some requests could fail during OptiView Live Streaming playback of certain HLS streams.
- Fixed an issue where the `ended` event would not fire again after seeking back and reaching the end of a video.
- Fixed an issue where calling `play()` after a video ended would not restart playback from the beginning.
- Fixed an issue where the app's UI briefly froze each time a player was played or paused, causing a visible stutter, for example when swiping between videos in a feed.
- Fixed an issue where creating a player could block the main thread during audio session setup and trigger a system warning on iOS 27.
- Fixed an issue where OptiView Real-time Streaming (Millicast) video could freeze during playback.

#### 👎 Deprecations

- Deprecated `TheoLiveSource(channelId:)`, use `TheoLiveSource(src:)` instead.

### tvOS

#### 🐛 Issues

- Fixed an issue where OptiView Real-time Streaming (Millicast) video could freeze during playback.

### Roku

#### ⚡ Improvements

- Removed the use of the deprecated `InitClientCertificates()` function.

## 🚀 11.16.1 (2026/11/26)

### Web

#### 🐛 Issues

- Fixed an issue where OptiView Live playback could stop with error `THEO_LIVE_UNKNOWN_ERROR` (13000) while switching to a backup endpoint.
- Fixed an issue where Google IMA ads failed to load with a media timeout (error 402) when Google's `gpt_proxy.js` script was present on the page.

## 🚀 11.16.0 (2026/11/19)

### Web

#### ✨ Features

- Added feature modules: every player feature can now be imported individually.
  - `theoplayer/core` and `theoplayer/ui` provide the player without any
    feature modules, so apps can bundle only the features they use.
  - Each `theoplayer/<feature>` module registers one feature (for example
    `theoplayer/hls`, `theoplayer/dash`, `theoplayer/chromecast`,
    `theoplayer/ads`).
  - Importing `theoplayer` still enables all features of the package
    variant; `theoplayer/chromeless` enables all non-UI features.
  - See [our guide on feature modules](https://optiview.dolby.com/docs/theoplayer/getting-started/sdks/web/how-to-use-feature-modules/) for more information.

- Added `reportAdImpression()` and `reportAdClick()` to the controller of custom server-side and client-side ad integrations, to fire `adimpression` and `adclicked` events for their ads.
- Added `VendorCastErrorEvent` and an `error` event on `VendorCast`. `ChromecastErrorEvent` now extends `VendorCastErrorEvent`, and `ChromecastError` now extends `Error`.

#### 🐛 Issues

- Fixed an issue where `Ad.adSystem` was `undefined` for ads created through `ServerSideAdIntegrationController`, even when `adSystem` was provided.
- Fixed an issue where a multi-period DASH stream could stop loading and buffer indefinitely after seeking back into an earlier period.
- Fixed an issue where a Google IMA ad break skipped because of `playAdsAfterTime` would leave the content video hidden (black) until the next ad break, and the content would not start playing until `play()` was called again.
- Fixed an issue where FairPlay HLS streams in Chrome on iPhone and iPad running iOS/iPadOS 18 and later stopped with an output protection error while Screen Mirroring was active.

### Android

#### ✨ Features

- Added experimental `player.ads.registerClientSideIntegration()` to register a custom client-side ad integration.
- Added `reportAdImpression()` and `reportAdClick()` to the controller of custom server-side and client-side ad integrations, to dispatch an `AdImpressionEvent` or `AdClickedEvent` for their ads.
- Added `LinearAd.clickThrough`, which returns the website of the advertiser for linear ads of custom server-side and client-side ad integrations.
- Added `VendorCast`, the common casting API implemented by `Chromecast`, with `VendorCastEventTypes` for its `STATECHANGE` and `ERROR` events.

#### ⚡ Improvements

- `HlsPlaybackConfiguration.isChunklessPreparationAllowed` and `HlsPlaybackConfiguration.preacquireDrmFromSessionKeys` can now be overridden through the Discovery response of an OptiView Live stream. For example, chunkless preparation may need to be turned off if the stream carries ID3 metadata in an HLS audio rendition rather than in the variant streams.

#### 🐛 Issues

- Fixed an issue where, with multiple server-side ad integrations registered through `Ads.registerServerSideIntegration`, each integration's `setSource` received the original source instead of the source returned by the previous integration.
- Fixed an issue where OptiView Ads overlay images were stretched instead of keeping their aspect ratio.
- Fixed an issue where the Google IMA integration always enabled ad preloading since 10.2.0, ignoring `AdsRenderingSettings.enablePreloading`. Preloading now follows the Google IMA SDK default and can be enabled with `AdsRenderingSettings.setEnablePreloading(true)`.
- Fixed an issue where `Player.source` returned the source returned by a custom server-side ad integration's `setSource()`, instead of the source set by the application.

### iOS

#### 💥 Breaking Changes

- `Ads.registerServerSideIntegration` no longer replaces an integration that was registered earlier with the same `integrationId`. The new registration is ignored and an `AdsEventTypes.AD_ERROR` event is fired instead. The same happens for `none` and the identifiers of the built-in ad integrations (`AdIntegrationKind`).

#### ✨ Features

- Added the `keySystem` property to `ContentProtectionSuccessEvent` and `ContentProtectionError`, indicating which key system was used.
- Added `CustomAdIntegrationController` and `CustomAdIntegrationHandler`, which contain the API shared by all custom ad integrations. `ServerSideAdIntegrationController` and `ServerSideAdIntegrationHandler` now inherit from them.
- Added `endAdBreak(adBreak:)` to the controller of custom ad integrations. It ends the current ad break without removing it from the schedule.
- Added experimental `Ads.registerClientSideIntegration` to integrate a client-side ad provider. The integration receives its `CustomAdDescription`s from `Ads.schedule` and the source, can read and control the content through `AdContentPlayer`, and can show overlay ads in its `adContainer`.
- Added experimental `startLinearAdBreak`, `updateLinearAdBreak` and `endLinearAdBreak` to `ClientSideAdIntegrationController`, so a client-side ad integration can play linear ads with its own player while the THEOplayer API reports the ad.
- Added an experimental built-in `linearAdPlayer` to `ClientSideAdIntegrationController`, so a client-side ad integration can play MP4 or HLS linear ads, with optional preloading, without writing its own player.
- Added Picture-in-Picture support to the experimental built-in `linearAdPlayer` of `ClientSideAdIntegrationController`, so its linear ads show in native Picture-in-Picture.
- Added `reportAdImpression(ad:)` and `reportAdClick(ad:)` to `CustomAdIntegrationController`, so a custom ad integration can report an ad impression or click. The player then fires `AdsEventTypes.AD_IMPRESSION` or `AdsEventTypes.AD_CLICKED`.

#### 🐛 Issues

- Fixed an issue where OptiView Ads overlay images were stretched instead of keeping their aspect ratio.

### Roku

#### ✨ Features

- Added `programupdate` events for program end tags in MediaKind streams. When the current program ends, the event has no current program ID or title.
- Added support for asynchronous `theolive.discoveryResponseInterceptor` nodes. An interceptor that declares a `playerSupportsAsync` field can return `invalid` from `onDiscoveryResponse` and later write the rewritten response to its `discoveryResponse` field. The player sets `playerSupportsAsync` to `true` to signal that it can wait for the answer.
- Added support for calling `update()` to merge session metadata.

#### ⚡ Improvements

- Calling `configure()` with a different player now logs an error and leaves the connector unchanged; destroy the connector and create a new one to switch players.

#### 🐛 Issues

- Fixed an issue where the Mux connector kept the metadata of a previous session (such as `video_id`, `video_title` and `player_name`) when starting a new session on a reused connector.
- Fixed an issue where the app could crash when the source was cleared, or the player destroyed, while a client-side (VAST) pre-roll was still being set up. Clearing the source now also stops the pending ad break.
- Fixed an issue where the Mux connector could start a session before its content was ready.
- Fixed an issue where the Mux connector could fail to start for content set before configuration.
- Fixed an issue where the Mux connector could register duplicate listeners when configured repeatedly.
- Fixed an issue where the MediaKind connector would not report ads for an OptiView Live Streaming MediaKind endpoint that did not specify an ad system.
- Fixed an issue where the MediaKind connector dropped ads whose cue IDs did not match the ad break's ID, did not report ads when playback started in the middle of an ad break, and reported ad errors when the same ad cues were delivered more than once.

## 🚀 11.15.1 (2026/11/10)

### Web

#### 🐛 Issues

- Fixed an issue where CMCD data was missing from preload hint requests of OptiView Live Streaming low-latency HLS streams.

### Android

#### 🐛 Issues

- Fixed an issue where the player did not switch back to a higher quality after a temporary bandwidth drop on low-latency HLS streams with preload hints, such as OptiView Live Streaming.

### iOS

#### 🐛 Issues

- Fixed an issue where CMCD data was missing from partial segment requests of OptiView Live Streaming low-latency HLS streams.

## 🚀 11.15.0 (2026/11/04)

### General

#### ⚡ Improvements

- Renamed the CMCD Dolby audio capability key to `com.dolby.optiview-cap_dac` and reported its values as tokens.

### Web

#### ✨ Features

- Added the `ad`, `message` and `errorCode` properties to the `aderror` event, exposing information about the erroring ad, when available.
- Added support for PATHWAY-CLONES in MPEG-DASH Content Steering.
- Added experimental `player.ads.registerClientSideIntegration()` to register a
custom client-side ad integration.
  - The integration schedules ads from a custom `AdDescription` (through the
    source description or `player.ads.schedule()`) and reports its ads and
    ad breaks.
  - The integration can also transform the source description in
    `setSource()`, in the same way as a custom server-side ad integration.
  - It plays linear ads either itself or through the player's built-in
    linear ad player.
  - An ad description whose `integration` is neither built in nor registered
    now fires an `aderror` event instead of being ignored.

- Added `content` to the controller of custom server-side ad integrations (`player.ads.registerServerSideIntegration()`). It exposes the content's playback state and events, such as `currentTime`, `paused`, `readyState` and `error`. Integrations should use it instead of the top-level `ChromelessPlayer` API, whose state may be different when client-side ads are also in use.
- Added `endAdBreak()` to the controller of custom server-side ad integrations. It ends the current ad break without removing it from the schedule.

#### ⚡ Improvements

- Improved the startup time of DRM-protected HLS streams with `EXT-X-SESSION-KEY` in the multivariant playlist: as is already done for DASH, the key system is set up and the license is requested while the media playlists are still loading.

#### 🐛 Issues

- Fixed an issue where no OptiView Ads ad break would play when an ID3 or EMSG signalled ad break started during the `initializationDelay`, as the Google DAI ad handler was never configured with the `networkCode` and `customAssetKey`.
- The native picture-in-picture window now stays open when the player source changes to another source that is played the same way (for example from one HLS stream to another), and closes when the player stops or fails, on every browser with the standard picture-in-picture API (Safari, Chrome, Edge).
- Fixed an issue where adding query parameters to a URL (for example LL-HLS delivery directives) re-encoded the existing query parameters, which could break signed CDN tokens.
- Fixed AirPlay not starting for OptiView Live Streaming (THEOlive) channels that offer both HESP and HLS.
- Fixed an issue where Google IMA client-side ads were not requested on Tizen, webOS and Vizio, and where Google DAI streams did not play on Vizio.
- Fixed an issue where the player could not be created on LG webOS and Samsung Tizen when Google's DAI SDK for CTV (dai_ctv.js) was loaded without its platform library. The player now logs a warning and falls back to ima3_dai.js when it is loaded.
- Fixed an issue where the player did not switch back to a higher quality after a temporary bandwidth drop on low-latency HLS streams with preload hints, such as OptiView Live Streaming.
- Fixed an issue where the latency manager could stop adjusting the latency of an LL-HLS stream for the rest of the session after the player jumped back to the live edge during a stall.
- Fixed an issue where an OptiView Live Streaming source with a backup sometimes kept showing a frozen picture instead of switching to the backup when its main stream stopped.
- Fixed an issue where the player could keep seeking to the live point many times per second when a live HLS stream stopped updating.
- Fixed an issue where `player.errorObject` and `player.error` kept reporting a previous Google DAI stream error after a new source was set.
- Fixed a breaking change introduced in 11.14.0 where OptiView Real-time Streaming (Millicast) sources no longer subscribed to the `viewercount` and `vad` broadcast events by default. When `connectOptions.events` (or `TheoLiveSource.webrtc.events`) is not set, all events are subscribed again. To opt out of the optional events, set `connectOptions: { events: [] }`; the player always keeps the events it needs (`active`, `inactive`, `stopped`, `layers`, `migrate`).
- Fixed an issue where the content resumed at the wrong position after a multi-ad OptiView Ads break played in iOS Safari native fullscreen with content replacement.

### Android

#### ✨ Features

- Added support for Google DAI pause ads, which can be enabled with `GoogleImaConfiguration.enablePauseAds` and delayed with `GoogleImaConfiguration.pauseAdDelayMs`.
- Added `SourceLatencyConfiguration`, which takes precedence over `TypedSource.latencyConfiguration` if specified. Unlike `LatencyConfiguration`, its `targetOffset`, `minimumOffset`, `maximumOffset` and `forceSeekOffset` are optional.
- Added `events` to `WebRTCOptions` and support for `Option.events` on `MillicastSource`, to choose which OptiView Real-time Streaming (Millicast) events the player subscribes to, for example to opt out of `viewercount`.

#### ⚡ Improvements

- OptiView Live HLS streams now adjust the playback rate between  `0.92` and `1.08` to stay at their target latency, like HESP streams.
- Reduced the initial latency of OptiView Live Streaming HLS streams: playback now starts exactly at the target live offset instead of up to a segment further behind the live edge. Other low-latency HLS sources can opt in with `HlsPlaybackConfiguration.preciseLiveStart`.

#### 🐛 Issues

- Fixed DRM-protected sources failing to play when casting from Android to the CAF receiver.

### iOS

#### 💥 Breaking Changes

- 11.15.0 is the last version of the OptiView Player iOS SDK and its integrations that is published to the CocoaPods public spec repo (trunk). Newer versions will only be published to our self-hosted spec repo at https://github.com/THEOplayer/cocoapods-specs.
    - If you install the SDK with CocoaPods, add `source 'https://github.com/THEOplayer/cocoapods-specs'` to your `Podfile` to keep receiving updates. See [Using the OptiView Player CocoaPods spec repo](https://optiview.dolby.com/docs/theoplayer/getting-started/sdks/ios/cocoapods-spec-repo/) for the required `Podfile` changes.
    - As announced in 11.0.0, this change follows [the planned read-only change to the CocoaPods public spec repo](https://blog.cocoapods.org/CocoaPods-Specs-Repo/).
    - Swift Package Manager users are not affected.

#### ✨ Features

- Added `events` to `WebrtcOptions` and support for `MCClientOptions.events` on `MillicastSource`, to choose which OptiView Real-time Streaming (Millicast) events the player subscribes to, for example to opt out of `viewercount`.
- Added the `ads` property to the OptiView Live Streaming (THEOlive) `DistributionAPI`, which provides the OptiView Ads manifest URL (`adsManifestUrl`).

#### ⚡ Improvements

- Casting DRM-protected OptiView Live channels to a Chromecast CAF receiver forwards the Widevine service certificate supplied by discovery, avoiding an extra certificate request.

#### 🐛 Issues

- Fixed `SourceAbrConfiguration.maxBitrate` not being applied to HLS sources.
- Fixed an issue where the player could crash when it was released while the app was in the background, in apps without an app delegate window such as SwiftUI apps.
- Fixed an issue where OptiView Live Streaming (THEOlive) HLS playback could stay frozen without recovering, either right after startup or after the active endpoint stopped serving.
- Fixed an issue where the `theoLive.authToken` was only sent as an `Authorization` header to OptiView Live Streaming hosts, so manifest and segment requests to third-party CDNs were missing it. The header is now sent on all manifest and segment requests, and no longer on channel discovery requests.

### Chromecast CAF

#### ⚡ Improvements

- Chromecast CAF Shaka playback uses a supplied Widevine service certificate to avoid an extra certificate request when available.

### Roku

#### ⚡ Improvements

- Expose the selected OptiView Live Streaming endpoint's optional ad system in endpointloaded events.

#### 🐛 Issues

- Fixed an issue where the MediaKind connector would send session beacons while an OptiView Live Streaming source was playing a non-MediaKind endpoint.

## 🚀 11.14.1 (2026/10/28)

### Web

#### 🐛 Issues

- Fixed an issue where FairPlay-protected HLS streams in Safari 18 and later stopped with an HDCP output protection error, for example while screen mirroring an iPhone or iPad.

### Android

#### ⚡ Improvements

- Improved the start-up time of OptiView Live Streaming (THEOlive) HLS streams by preparing playback directly from the multivariant playlist. Other HLS sources can opt in with `HlsPlaybackConfiguration.isChunklessPreparationAllowed`.
- Added `HlsPlaybackConfiguration.preacquireDrmFromSessionKeys` to start the DRM license request from the `EXT-X-SESSION-KEY` tags in the multivariant playlist, which can reduce startup time of protected HLS streams. This is always enabled for OptiView Live Streaming.

## 🚀 11.14.0 (2026/10/20)

### Web

#### ✨ Features

- Added experimental `player.recreateMediaSource()` to rebuild the media pipeline in place, for example after an external ad engine used the decoder on VIZIO.
- Added the `adSystem` property to the OptiView Live Streaming (THEOlive) `Endpoint` API.

#### ⚡ Improvements

- Improved the transitions of OptiView Ads between back-to-back ad breaks with different layouts, such as from a double box to an L-shape.
- Improved the startup time of OptiView Live Streaming DRM streams on Tizen by preferring PlayReady over Widevine when `contentProtection.preferredKeySystems` is not set.
- Improved the performance of the extraction of embedded CEA-608/708 closed captions in HLS and DASH streams.
- HLS variant streams that declare `CLOSED-CAPTIONS=NONE` are no longer scanned for embedded CEA-608/708 closed captions.
- Improved the startup time of DRM-protected HLS streams whose `EXT-X-KEY` or `EXT-X-SESSION-KEY` tags carry the PSSH in a base64 `data:` URI, which is now decoded directly instead of being requested over `fetch` or `XMLHttpRequest`.
- Improved CMCD reporting for Dolby Atmos.
- Made the list of subscribed OptiView Real-time Streaming (Millicast) broadcast events configurable through `connectOptions.events` (and `TheoLiveSource.webrtc.events` for OptiView Live Streaming WebRTC sources). The player always subscribes to the events it needs (`active`, `inactive`, `stopped`, `layers`, `migrate`). Optional events such as `viewercount` and `vad` are no longer subscribed by default; add them from the application when needed, e.g. `connectOptions: { events: ['viewercount'] }`.

#### 🐛 Issues

- Fixed an issue where the player could collapse to a height of 0 when playing an OptiView Ads source. If the size of the player is not determined by its parent element (for example, when only its width is set), the player now sizes to the intrinsic size of the video that is currently playing, either the content or the ad.
- Fixed an issue where TTML `begin` and `end` time expressions on an element inside a timed parent container (e.g. a `<p>` inside a `<div begin=...>`) were resolved as absolute media times instead of relative to the parent's begin, as required by the TTML specification. Fractional offset-time expressions such as `2.5s` are now also resolved exactly instead of being truncated to whole units.
- Fixed an issue where, after a Google IMA mid-roll, the content resumed at the wrong position, equal to the last ad's duration, on iOS Safari with `allowNativeFullscreen` enabled.
- Fixed an issue where the content kept playing after a blocking ad error when `blockContentIfAdError` is enabled.
- Fixed an issue where `fatalError()` on custom server-side ad integrations would not stop playback.
- Fixed an issue where CEA-608 caption rows could overlap, for example on a small player with a large `textTrackStyle.marginBottom` or on a player wider than 16:9. Captions now move only as far as needed to stay clear of the margins, and the text only gets smaller when the rows would otherwise overlap or not fit between the margins.
- Fixed an issue where seeking to the live point of an LL-HLS stream could cause the latency manager to stop adjusting the latency.

#### ⚠ Known Limitations

- When the size of the player is not determined by its parent element, the player keeps the intrinsic size of the content during OptiView Ads ad breaks that are played through Google IMA (VAST ads), rather than sizing to the ad.

### Android

#### ✨ Features

- Added support for OptiView Live Streaming (THEOlive) distributions protected with Castlabs DRMtoday Widevine.
- Added `src` and `srcType` properties to the OptiView Live Streaming (THEOlive) `Endpoint` API.
- Added `Player.errorObject`, which returns the last error that occurred for the current source as a `THEOplayerException`.

#### ⚡ Improvements

- Improved CMCD reporting for Dolby Atmos.
- Enable adjusting playback rate for low-latency HLS streams provided through OptiView Live sources.

#### 🐛 Issues

- Fixed an issue where casting a DRM-protected source to the OptiView Streaming (THEOplayer) CAF Chromecast receiver failed. The source's DRM configuration is now also sent under the `contentProtection` key, alongside `drm`.
- Fixed an issue where switching rendering targets during playback could cause a decoding error.
- Fixed a `ClassCastException` when creating a `THEOplayerView` in Android Studio's layout editor or a Compose preview.
- Fixed an issue where `TextTrackCue.content` was malformed due to `endTime` being `Double.POSITIVE_INFINITY` for ID3 cues.

### iOS

#### ✨ Features

- Added support for OptiView Live Streaming (THEOlive) distributions protected with Castlabs DRMtoday FairPlay.
- Added `src`, `srcType`, `provider` and `adSystem` properties to the OptiView Live Streaming (THEOlive) `EndpointAPI`.
- Added `errorObject` instance property to `THEOplayer`, which returns the player error for the current source as a `THEOError`.

#### ⚡ Improvements

- Exposed the getter for `SourceLatencyConfiguration.targetOffset`.
- Errors caused by Apple's frameworks now keep Apple's original error as their `cause`, in a `GenericSwiftError`, and their message includes Apple's error domain, code and description. `GenericSwiftError.name` is now `Swift error`.
- The error `AVPlayerItem failed to play to end time.` now includes Apple's error in its message, and keeps Apple's error as its `cause`.
- A failed DRM key request is now always reported as a `ContentProtectionError`, together with a `ContentProtectionErrorEvent`. When a custom DRM integration reports an error for a certificate or license response, the error includes that response's URL, HTTP status, status text and body.
- The error `Something went wrong while trying to play the content.` now includes Apple's error in its message, and keeps Apple's error as its `cause`.
- Improved CMCD reporting for Dolby Atmos.
- The OptiView Player iOS and tvOS SDKs and their integrations are now built with Xcode 26.6 (Swift 6.3) instead of Xcode 26.3 (Swift 6.2.3). This is a build tool update only: the public API, SDK behavior and the minimum supported iOS and tvOS version (15.0) are unchanged. This change is backward compatible with apps built with Xcode 26.3.
- The stall error (`Stalled for more than 10 seconds with N errors.`) now includes the newest fatal error from Apple's error log in its message, and keeps that error as its `cause`.
- Network errors (6000) now include the URL and HTTP status of the request that failed, and Apple's error in their message, and keep Apple's error as their `cause`.
- Errors now use the most precise error code for Apple's error, instead of 5003 for most failures: a playlist that can't be parsed or isn't HLS gives 4002 (`MANIFEST_PARSE_ERROR`), a timeout gives 6001 (`NETWORK_TIMEOUT`), an HTTP or other connection error gives 6000 (`NETWORK_ERROR`), broken media data gives 5002 (`MEDIA_DECODE_ERROR`), an unsupported format gives 5000 (`MEDIA_NOT_SUPPORTED`), and a media services reset or running out of memory gives 5005 (`MEDIA_INTERNAL_ERROR`). Every 6000 error is now a `NetworkError`.
- DRM errors now use the code of the step that failed instead of 7000: 7005 for the certificate, 7004 for the content ID or the license request, 7007 for getting the license, and 7008 when the license isn't accepted. The message says which step failed, for example `Content key error: Failed to get the license.`
- `ErrorEvent.error`, `ErrorEvent.errorObject.message` and `THEOplayer.error` now contain the same, more detailed message.

#### 🐛 Issues

- Fixed a runtime warning on iOS 27 related to the orientation API.
- Fixed casting DRM-protected OptiView Live Streaming (THEOlive) channels to Chromecast CAF receiver from iOS.
- Fixed an issue where one failure could send two or more fatal `ErrorEvent`s. Only the first fatal error for a source is sent now. A network error the player recovers from no longer sets `THEOplayer.error`.
- Fixed an issue where the `ErrorEvent` for a source that failed to load had no `errorObject`. It now has one, with Apple's error as its `cause`.
- Fixed an issue where a failed FairPlay key request was reported as error 7000 without the reason. The error now includes Apple's or the DRM integration's error in its message, and keeps that error as its `cause`.
- Fixed an issue where the FairPlay certificate and license requests made by the SDK accepted a response with HTTP status 400 or higher. The request now fails right away, and the `ContentProtectionError` includes the URL, HTTP status and response.
- Fixed an issue where a playback error on the Chromecast receiver was reported with the unclear message `CC died` and without an error object. It is now reported as error 5001 (`MEDIA_LOAD_ERROR`) with a message that describes the problem, and the Cast details (idle reason and media session ID) are available in the error object's `cause`.

#### 👎 Deprecations

- `ErrorEvent.error` is deprecated, use `ErrorEvent.errorObject.message` instead.
- `ErrorEvent.errorObject` will become non-optional in a future major release.
- `THEOplayer.error` is deprecated, use `THEOplayer.errorObject?.message` instead.

### Chromecast CAF

#### ⚡ Improvements

- Improved CMCD reporting for Dolby Atmos.

### Roku

#### ✨ Features

- The MediaKind connector's session beacon error event now includes all available response details.
- Added support for program end tags for MediaKind streams, filling in previously missing program information for the previous program.

#### ⚡ Improvements

- Improved CMCD reporting for Dolby Atmos.

## 🚀 11.13.0 (2026/10/07)

### Web

#### ✨ Features

- Added `ABRConfiguration.preferredMaximumResolution`, which allows to dynamically cap the resolution selected for OptiView Real-time streams.
- Added support for using `SourceAbrConfiguration.restrictToPlayerSize` with OptiView Real-time streams.

#### ⚡ Improvements

- The player now always wraps its media elements in container elements inside the player element, instead of only for OptiView Ads sources.
  - The `theo-ads-sgai-container`, `theo-ads-sgai-content-player` and `theo-ads-sgai-ad-player` classes are still applied while an OptiView Ads source is active.
  - When using `ChromelessPlayer`, CSS or scripts that expect the `<video>` element to be a direct child of the player element (for example `.my-player > video`) should use a descendant selector instead.
- Added the `theoLive.discoveryUrl` and `theoLive.discoveryUrls` player configuration options to the public API, to override the discovery URLs that are tried before the built-in OptiView Live Streaming discovery URLs. See [our guide on discovery URLs](https://optiview.dolby.com/docs/theoplayer/how-to-guides/web/theolive/discovery-urls/) for more information.
- OptiView Live Streaming (THEOlive) channels are now discovered through the V2 discovery API first, with automatic fallback to the legacy API for channels not yet available on V2 (one extra request before playback starts). Set `theoLive.discoveryUrl` to pin the discovery API and skip the fallback. See [our guide on discovery URLs](https://optiview.dolby.com/docs/theoplayer/how-to-guides/web/theolive/discovery-urls/) for more information.
- `THEOplayer.features` now lists the features that are actually loaded, in a fixed order.

#### 🐛 Issues

- Fixed an issue where transient network errors on OptiView Live media requests were retried for less than a second before falling back to HLS. Such requests are now retried for about five seconds, and the failure count starts over after each successful request.
- Fixed `currentProgramDateTime` advancing too quickly or exposing ad timestamps during OptiView Ads interstitials. When the ad break does not replace content, `currentProgramDateTime` is `undefined` during the ad break.
- Fixed an issue where a Widevine license request rejected by EZDRM because the browser's CDM is revoked was reported as a generic `CONTENT_PROTECTION_LICENSE_ERROR` (7007). It is now reported as `CONTENT_PROTECTION_DEVICE_REVOKED` (7013), with the CDM version and EZDRM's reason in the error message and the EZDRM response body in `error.response`.
- Fixed an issue where seeking past multiple individually scheduled Google IMA VAST ad breaks would play all of them back-to-back. Only the first seeked-over ad break is played now, restoring the expected behavior from before version 11.9.0.
- Fixed an issue where a Google IMA VAST post-roll could play in the background, detached from the player controls, after seeking past multiple ad breaks of which the last one was a non-linear VAST ad.
- Fixed an issue where delayed OptiView Ads watermark responses could leave overlapping image overlays visible after seeking.
- Fixed an issue where a low-latency HLS stream stayed behind the live edge after playback was paused and resumed outside of the player, for example when the browser tab of a muted stream had been in the background, or from the picture-in-picture window.
- Fixed an issue where frozen OptiView Live playback could unnecessarily switch to HLS instead of first attempting to recover with a seek to live. Streams that stop receiving data now switch to another endpoint sooner.
- Fixed an issue where OptiView Ads would not play any ad break after the first one when ad breaks are signalled through ID3 or EMSG cues.

### Android

#### ✨ Features

- Added `InterceptableHTTPResponse.observeBody()` and `.observeChunk()` methods to inspect the HTTP response body without modifying it.
- Added `ChunkInterceptor.onEnd()`, which will be called after the last chunk of the HTTP response body has been received.

#### ⚡ Improvements

- OptiView Live Streaming (THEOlive) channels are now discovered through the V2 discovery API first, with automatic fallback to the legacy API for channels not yet available on V2 (one extra request before playback starts). Set `THEOLiveConfig.discoveryUrl` to pin the discovery API and skip the fallback. See [our guide on discovery URLs](https://optiview.dolby.com/docs/theoplayer/how-to-guides/android/theolive/discovery-urls/) for more information.
- The CMCD video codec now reports the codec that is actually decoded when a Dolby Vision stream falls back to its base layer.
- The Widevine service certificate provided by OptiView Live channel discovery will now be used when starting playback, saving the certificate request. An empty certificate from discovery no longer overrides one configured on the source.
- When provided, `KeySystemConfiguration.certificate` will now be applied as the Widevine service certificate for DRM playback.

#### 🐛 Issues

- Fixed an issue where the OptiView Ads integration did not dispatch `adimpression`, `adclicked` and `adtapped` events, and `adloaded` for VAST ads.
- Fixed an issue where a Widevine license request rejected by EZDRM because the device's CDM is revoked was reported as a generic `CONTENT_PROTECTION_LICENSE_ERROR` (7007). It is now reported as `CONTENT_PROTECTION_DEVICE_REVOKED` (7013), with the CDM version and EZDRM's reason in the error message and the license server's URL, status and response body on the `ContentProtectionException`.
- Fixed an issue where CMCD data was missing from HLS media segment requests when CMCD was reported through request headers, leaving those requests without session information.
- Fixed an issue where the player-level CMCD configuration was not forwarded to the Chromecast receiver when casting.
- Fixed an issue where TTML subtitles in fragmented MP4 (`stpp`) HLS streams were not rendered.
- Fixed the Learn more button not appearing during OptiView Ads VAST ads.

### iOS

#### ⚡ Improvements

- OptiView Live Streaming (THEOlive) channels are now discovered through the V2 discovery API first, with automatic fallback to the legacy API for channels not yet available on V2 (one extra request before playback starts). Set `THEOliveConfiguration.discoveryUrl` to pin the discovery API and skip the fallback. See [our guide on discovery URLs](https://optiview.dolby.com/docs/theoplayer/how-to-guides/ios/theolive/discovery-urls/) for more information.
- OptiView Live Streaming (THEOlive) sources now use the FairPlay certificate returned by the discovery response instead of downloading it from the certificate URL. Added `certificate` to `KeySystemConfiguration` and `FairPlayDRMConfiguration` to provide the FairPlay certificate directly; when it is missing or empty, the certificate URL is still used. A non-empty certificate is used as-is, also with a custom `ContentProtectionIntegration`: its `onCertificateRequest` and `onCertificateResponse` handlers are then not called. A certificate from the discovery response takes precedence over one configured on the source.

#### 🐛 Issues

- Fixed an issue where the OptiView Live HESP fallback cooldown was not started, resulting in the player recovering on HESP instead of HLS.
- Fixed an issue in OptiView Live Streaming (THEOlive) where HLS playback would stay stalled, instead of falling back to another endpoint after 15 seconds without progress.
- Fixed an issue where setting a new HLS source containing an IMA preroll, while in PiP presentation mode, would close PiP.
- Fixed an issue where the source-level CMCD configuration was forwarded to the Chromecast receiver under a key the THEOplayer receivers do not recognise, so casting never reported CMCD for the source.

### Chromecast CAF

#### ✨ Features

- Added CMCD (Common Media Client Data) event-mode reporting to the Chromecast CAF receiver. When the sender's player or source configuration contains a `cmcd` configuration, the receiver reports its own CMCD session (platform `theoplayer-caf`), including the Dolby Vision and Dolby Atmos capability and active codec fields.

### Roku

#### ✨ Features

- Added the x-tv3-user-engagement-data header to all MediaKind client beacons, including Base64-encoded session identifiers and the current playing, paused, or buffering state.
- Added program boundary events for MediaKind streams.
- Added support for Castlabs DRMtoday Widevine configuration (merchant/userId/sessionId), including on OptiView Live sources.

#### 🐛 Issues

- Added X-LocationDetails to MediaKind DRM and beacon requests when client location details are configured, together with an MKUtils helper for encoding location details.
- Fixed issue where stall detection could fire during OptiView live fallback if endpoint selection took a long while.
- Fixed an issue where a Widevine service certificate configured in `contentProtection.widevine.certificate` (or delivered by OptiView Live discovery) made playback fail with a `setServiceCertificate` DRM error. The certificate is now handed to the Roku CDM as a hex string; base64 and hex certificates are both accepted.

## 🚀 11.12.1 (2026/09/25)

### Android

#### 🐛 Issues

- Fixed an application crash when starting playback of an OptiView Ads-enabled source.

## 🚀 11.12.0 (2026/09/22)

### Web

#### ✨ Features

- Added support for restricting OptiView Real-time Streaming playback to specific accounts through `millicast://<streamAccountId>` source domain entries and implicitly allowed OptiView delivery domains.

#### ⚡ Improvements

- The Widevine service certificate and the FairPlay certificate provided by OptiView Live channel discovery are now used when starting playback, saving the certificate request. An empty certificate from discovery no longer overrides one configured on the source.
- Improved the transition into an OptiView Ads double box ad break that directly follows another ad break, and out of one that ends right after it began.

#### 🐛 Issues

- Fixed an issue where Google DAI streams could fail to play or report server-side ad beacons when cast to Chromecast.
- Fixed ABR not switching down to a lower quality when a segment download timed out while a response interceptor was registered, which could cause playback to stall while retrying the same quality and segment indefinitely.
- Fixed an issue on iOS Safari where the native `ended` event of a Google IMA ad played in the shared video element was reported as the content's `ended` event.
- Fixed an issue where the `textTrackStyle` margins were ignored for CEA-608 captions.
- Fixed an issue where an endpoint in an OptiView Live stream that fails the player's license check could prevent the player from falling back to a different endpoint.
- Fixed `player.autoplay = true` when the page is in the background. The player now waits until the page is brought to the foreground before attempting autoplay.
- Fixed an issue where a "Cannot read properties from undefined" error was thrown when attempting to play an OptiView Real-time stream when this feature isn't enabled in the player's license. The player now correctly reports a `LICENSE_INVALID_SOURCE` error instead.
- Fixed an issue where Dolby Vision (HEVC) content did not play on Edge for Windows when `preferredKeySystems` was omitted.
- Fixed an issue where the player would fire an early `playing` event with `PlayingEvent.currentTime = Infinity` when seeking to live on a paused HLS livestream. The `playing` event now fires after the seek completes, with the resolved `currentTime`.
- Fixed an issue where an OptiView Ads double box ad break would get stuck when closely followed by an L-shape ad break.

#### 👎 Deprecations

- Deprecated `allowMixedContent` on the `PlayerConfiguration` API. Use `network.allowMixedContent` instead.

### Android

#### ✨ Features

- Added support for restricting OptiView Real-time Streaming playback to specific accounts through `millicast://<streamAccountId>` source domain entries and implicitly allowed OptiView delivery domains.

#### 🐛 Issues

- Fixed an issue where the CMCD-States payload could grow without bound when an OptiView Live channel was repeatedly falling back, causing CDN log parsing to fail. At most 20 states are now shipped per request (the oldest are dropped and the number of dropped states is reported), and reason and error strings are limited to 128 characters.
- Fixed an issue where TTML subtitle cues without their own begin attribute inside a timed `<div>` were not shown.
- Fixed an issue where ABR could select the lowest quality at startup of a DASH or HLS stream on a fast network or with a saved bandwidth estimate, when the initial request stayed open for more than 100 ms.

### iOS

#### ✨ Features

- Added support for restricting OptiView Real-time Streaming playback to specific accounts through `millicast://<streamAccountId>` source domain entries and implicitly allowed OptiView delivery domains.

#### 🐛 Issues

- Fixed an issue where Picture-in-Picture would exit after an OptiView Ads double-box ad break that was presented inside the Picture-in-Picture window.
- Fixed missing or duplicate play events when explicitly starting or resuming Google IMA advertisements, and incorrect paused state while a pre-roll is pending.
- Fixed an issue in OptiView Ads where ad audio and UI would show over the content during an `LSHAPE_CONTENT` ad break.
- Fixed an issue in OptiView Ads where an ad break starting within 5 seconds after a double-box ad break would end prematurely.
- Fixed a rare crash when destroying the player while an OptiView Ads ad break was shown in picture-in-picture.

### Roku

#### ✨ Features

- The MediaKind connector can now send the X-TV3-Forwarded header on license and beacon requests.
- CMCD states now report what triggered them: a customer API call, a player-internal decision or a media element event.

#### 🐛 Issues

- Fixed an issue with the MediaKind Connector config where `debug` was not actually optional. Also added support for the `cdns` property to be the `cdns` object from the MediaKind roll call response. Also defaulted `enableCSB` to true.

## 🚀 11.11.0 (2026/09/10)

### General

#### ✨ Features

- Added the `THEO_LIVE_DISCOVERY_ERROR` (13004) error code, which is reported when an OptiView Live channel could not be played because the discovery request failed or returned an invalid response.

### Web

#### ✨ Features

- Added Google IMA SDK for webOS and Tizen to enable beacons and UI for serverside ads on LG and Samsung TVs.
- Added CMCD v2 buffer starvation reporting (`bs`, `bsa`, `bsd`), media start delay (`msd`) and media resume delay (`com.dolby.optiview-mrd`) to make tracking rebuffering easier.

#### 🐛 Issues

- Fixed an issue where playback would fail when the selected DRM key system (e.g. Widevine) failed after selection, instead of falling back to an alternative configured key system (e.g. PlayReady).
- Fixed an issue where latency management stayed disabled for low-latency HLS streams without an explicit `latencyConfiguration` on the source, such as the LL-HLS playback of an OptiView Live channel, causing playback to never catch up with the live edge.
- Fixed an issue where playback of a low-latency HLS stream could fail with an 'attempted to download an incomplete segment' error.
- Fixed an issue where the player would keep targeting the primary channel's latency after switching to the backup channel.
- Fixed an issue where an HLS stream with a Dolby Vision enhancement layer failed to play on webOS devices without Dolby Vision support, instead of falling back to its base layer.
- Fixed an issue where the CMCD session ID (sid) was not regenerated when a new source was set, so separate playback sessions were reported as one. A new session ID is now generated each time a source is set and stays stable for that source, including OptiView Live endpoint switches, fallbacks and OptiView Ads interstitials.
- Fixed an issue where an unnecessary FairPlay license request was sent on every quality switch when playing HESP content on Safari.
- Report fatal player errors to CMCD before the first media request.

### Android

#### 💥 Breaking Changes

- The Google IMA and Google DAI integrations now require `minSdk` 24 or higher, because the Google IMA SDK 3.40.0 dependency requires it. The core THEOplayer SDK still supports `minSdk` 23. Applications that use the Google IMA or Google DAI integration must raise their `minSdk` to 24.

#### 🐛 Issues

- Fixed a stray `pause` event being dispatched when switching between two back-to-back OptiView ad breaks.
- Fixed unbounded memory growth during OptiView Live Streaming playback when the network delivers data faster than the player consumes it, which could cause `OutOfMemoryError` crashes.
- Fixed a NullPointerException that could occur when Google IMA delivered a null AdMediaInfo to the ad player.
- Fixed an issue where the player would keep targeting the primary channel's latency after switching to the backup channel.
- Fixed an issue where Google DAI live streams could fail to start with a `MANIFEST_LOAD_ERROR` after a 15 second timeout, caused by a bug in Google IMA SDK 3.39.0. The Google IMA SDK dependency was updated to 3.40.0, which requires `minSdk` 24 or higher for applications that use the Google IMA or Google DAI integration.
- The `MANIFEST_LOAD_ERROR` that is dispatched when a Google DAI stream request fails now contains the original Google IMA `AdError` as its cause.
- Report fatal player errors through CMCD when they occur before the first media request.
- Fixed missing CMCD headers and playback state reporting on HLS segment requests for OptiView Live streams since 11.8.0.

### iOS

#### 🐛 Issues

- Fixed an issue where the CMCD channel name (`theo-cn`) reported the raw distribution ID. It is now only reported once the human-readable name is known, and is left unset until then rather than falling back to the ID.
- Fixed an issue where the player would keep targeting the primary channel's latency after switching to the backup channel.
- Fixed an issue where a seek that was cancelled by AVFoundation left the player stuck in the seeking state, so `player.seeking` stayed `true` and no `seeking` or `seeked` events were dispatched for any later seek. A seek issued before a player item exists now invokes its completion handler with an error instead of never calling back.
- Fixed an issue where the CMCD-States header could grow past CDN log limits: state reason and error strings are now capped at 128 characters, and when more than 20 states are pending the oldest are dropped and their count is reported on the first shipped state.
- Report fatal player errors through CMCD when they occur before the first media request.

### tvOS

#### 🐛 Issues

- Fixed an issue where a seek that was cancelled by AVFoundation left the player stuck in the seeking state, so `player.seeking` stayed `true` and no `seeking` or `seeked` events were dispatched for any later seek. A seek issued before a player item exists now invokes its completion handler with an error instead of never calling back.
- Fixed an issue where the CMCD-States header could grow past CDN log limits: state reason and error strings are now capped at 128 characters, and when more than 20 states are pending the oldest are dropped and their count is reported on the first shipped state.

### Chromecast

#### 🐛 Issues

- Fixed an issue where sources with erroring IMAGE-STREAM URLs would fail to play on Chromecast receiver apps.

### Roku

#### ✨ Features

- Added CMCD reporting of whether the device can present Dolby Vision and decode Dolby Digital Plus (EC-3), and of the video and audio codecs which are actually being decoded.

#### ⚡ Improvements

- Added the reason a playback state was entered to the reported CMCD state, so a session that restarted because an OptiView Live channel fell back to another stream can now be told apart from one that started normally, matching the other platforms.

#### 🐛 Issues

- Fixed an issue where a fatal error could be reported in the CMCD data without its error code or message, leaving the failure unclassifiable.
- Fixed an issue where adding an unsupported integration reported an unrelated error code and no error message.
- Fixed an issue where an HLS stream mixing Dolby Vision and SDR variants could fail to play on devices whose display output is SDR.
- Report fatal player errors through CMCD before the first media request.

## 🚀 11.10.2 (2026/09/03)

### Web

#### 🐛 Issues

- Fixed an issue where an unnecessary FairPlay license request was sent on every quality switch when playing HESP content on Safari.
- Fixed an issue where an OptiView Live stream could get stuck while starting up, showing a black screen for 15 seconds before falling back to its HLS stream.
- Fixed an issue where an OptiView Live stream continued without audio after it fell back to its HLS stream.

## 🚀 11.10.1 (2026/08/28)

### Web

#### 🐛 Issues

- Fixed an issue with OptiView Ads where only the first ad of an ad pod would play when the player was in native fullscreen or native picture-in-picture on iOS Safari.

## 🚀 11.10.0 (2026/08/27)

### Web

#### ✨ Features

- Added a 'c2pametadata' player event exposing raw C2PA metadata from ISOBMFF 'uuid' boxes in HLS and DASH streams, enabled through the 'c2paMetadata' source property.
- Added support for configuring `google.ima.AdsRenderingSettings.useStyledNonLinearAds` and `useStyledLinearAds` via `player.ads.googleIma.useStyledNonLinearAds` and `player.ads.googleIma.useStyledLinearAds`. When left `undefined`, the Google IMA SDK default is used.

#### 🐛 Issues

- Fixed an issue for DASH streams with no `SegmentTimeline` where the manifest would sometimes fail to load if the `Period` duration was an exact multiple of the segment duration.
- Fixed an issue where a scheduled Google IMA VAST ad would be requested twice, causing the ad server to return an empty VAST response (IMA error 303) for the second ad break.
- Fixed an issue where the content would briefly appear and play between consecutive Google IMA ad breaks scheduled at the same time offset.

### Android

#### 🐛 Issues

- Fixed an issue where removing a caching task before its initialization completed, for example right after the cache reported INITIALISED, would mark the task as EVICTED but leave the cached Media3 files and download entry on the device.
- Fixed an issue where an expired caching task would not clean up its offline DRM license data, and where removing a caching task could remove offline DRM sessions still used by another task caching the same content.
- Fixed an issue where playback of a fully cached source could select a rendition that was not cached, causing a source error or endless waiting during offline playback.

### iOS

#### ⚡ Improvements

- Improved error reporting specifically when playback fails to play to end time. In this case the `ErrorEvent` will ensure to contain an `errorObject`.

#### 🐛 Issues

- Fixed an issue where `bytesCached` and `bytes` properties would return 0 for cached sources pre 10.12.0
- Fixed an issue where the player would not exit `lShape` layout when an ad error was thrown. Note: the issue was observed specifically for `LSHAPE_CONTENT` and not `LSHAPE_AD`.
- Fixed an issue where the player would pause without dispatching a `PauseEvent` when pressing on "Learn more" during an ad break. This would result in unexpected state management when designing a player controls UI.

### Roku

#### ✨ Features

- Updated the AEP SDK to 1.3.1. This adds in the ability to set user consent for data collection and also the ability to set custom identities.

#### 🐛 Issues

- Fixed an issue where OptiView Live analytics reported uninterrupted playback sessions as never having started. The playing state is now reported throughout a session instead of only when playback changes state, matching the other platforms.
- Fixed an issue where the CMCD measured throughput was reported as zero before any throughput had actually been measured. The field is now omitted until a real measurement is available, matching the other platforms.
- Made live stall errors not report as fatal for Mux analytics. Also fixed an issue where a live stall would be incorrectly reported on a repeated timestamp.
- Fixed an issue where fatal playback errors were reported to OptiView analytics without an error code or message.
- Fixed issue where CMCD event mode would not activate for Google IMA SSAI streams.

## 🚀 11.9.1 (2026/08/22)

### Web

#### ⚡ Improvements

- Improved the content protection error when the CDM reports an output protection (HDCP) violation: instead of error 7012 with the generic 'Unknown CDM error' message, the player now reports error 7011 (CONTENT_PROTECTION_OUTPUT_RESTRICTED) explaining that the required HDCP level cannot be guaranteed, e.g. because AirPlay screen mirroring, screen recording, screen sharing or a non-HDCP display is active. The error now also exposes the CDM's `systemCode`.

#### 🐛 Issues

- Fixed an issue where playback with Google IMA could stall indefinitely when a VMAP ad break resolved to an empty VAST response (VAST error 303). The player now dispatches a non-fatal `aderror` event and resumes content playback.
- Fixed an issue where playback of PlayReady-protected Dolby Vision content could fail on Microsoft Edge on Windows.
- Fixed an issue where a content protection error on a OptiView channel triggered several endpoint fallback attempts before surfacing a generic error. Content protection errors are now treated as non-recoverable and are surfaced immediately.

## 🚀 11.9.0 (2026/08/12)

### Web

#### ✨ Features

- Added support to the OptiView Ads break manifest for `double`, `lshape_ad`, `lshape_content` and `overlay` formats as well as device type support.
- Added the `adclicked` event, for the `csai`and `google-ima` CSAI ads  integrations, for Google DAI ads (SSAI) and OptiView Ads (SGAI). It  is dispatched when the user clicks on an ad clickthrough element.
- Added `network.useStreamingFetch` to the `PlayerConfiguration` API to explicitly disable consuming fetch responses as streams on devices with a broken streaming fetch implementation.
- Added CMCD reporting of whether the platform can decode Dolby Vision and Dolby Digital Plus (EC-3), and of the video and audio codecs which are actually being decoded.

#### ⚡ Improvements

- Ads preloading for Google IMA now works consistently for both VMAP ad schedules and individually scheduled VAST ads. When preloading is enabled (using `AdsConfiguration.preload`), VAST midrolls are fetched 8 seconds before their scheduled start time.

#### 🐛 Issues

- Fixed an issue where completed SGAI interstitials could be re-added and emit repeated interstitial events on live streams.
- Fixed an issue where PlayReady HLS key formats specified as a `urn:uuid:` were not recognized.
- Fixed an issue where playback would fail for Google DAI sources because CMCD headers on manifest requests would trigger CORS errors. CMCD now operates in event mode only for Google DAI sources.
- Fixed an issue where an ad scheduled after a non-linear Google IMA ad would never start, because Google IMA does not fire any events after LOADED when a non-linear ad is the last ad of its ads manager.
- Fixed an issue where the player could get stuck when starting playback of a new source with a Google IMA pre-roll ad, if the previous source also had a Google IMA pre-roll ad.
- Fixed an issue where a Google IMA pre-roll ad of a new source could start loading and playing immediately after changing the source, even when autoplay was disabled and the player was paused.

### Android

#### ✨ Features

- Added support to the OptiView Ads break manifest for `double`, `lshape_ad`, `lshape_content` and `overlay` formats as well as device type support.
- Added CMCD reporting of whether the device can decode Dolby Vision and Dolby Digital Plus (EC-3), and of the codecs of the video and audio formats fed to the decoders.
- Added `TheoLive.switchToHesp()`, which allows switching an OptiView Live stream back to HESP playback after it has fallen back to another format.
- Added `Player.getCurrentSource()`, which returns the `TypedSource` that is  currently being played. The source is the same as expected in  the existing `CurrentSourceChangeEvent`.

#### 🐛 Issues

- Fixed an issue where the `overrideLayout` property would incorrectly override the `lshape_content` layout of an OptiView Ads ad break.
- Fixed an issue where OptiView Ads PTS breaks might not play.
- Fixed an issue where the first playback of a DRM-protected stream could fail on a device that had not played DRM-protected content before, and would keep failing when retried.

### iOS

#### ✨ Features

- Added support to the OptiView Ads break manifest for `double`, `lshape_ad`, `lshape_content` and `overlay` formats as well as device type support.
- Added `currentBandwidthEstimate` to the player's `metrics` API, reporting the estimated available bandwidth in bits per second for HESP streams.
- Added Dolby Vision and EC-3 capability reporting (`com.dolby.optiview-cap-dvc`, `com.dolby.optiview-cap-ec3`) to the CMCD session data, and active video and audio codec reporting (`com.dolby.optiview-vc`, `com.dolby.optiview-ac`) to the CMCD status data.

#### 🐛 Issues

- Fixed an issue where the player would exit fullscreen presentation mode when setting a new source.
- Fixed an issue where OptiView Ads PTS breaks might not be played.
- Fixed an issue that caused OptiView Ads to end abruptly.
- Fixed an issue where skipping OptiView Ads would cause playback failure.
- Fixed an issue where seeking into a range of an interstitial would cause playback failure.
- Fixed an issue where legacy `CachingTask`s encoded without `bytes` and `bytesCached` properties would fail to restore.

### tvOS

#### ✨ Features

- Added display criteria matching: when enabled through the new `THEOplayer.manageContentMatching` property (disabled by default), and while in fullscreen presentation mode, the player matches the display mode (frame rate and dynamic range) of the TV with the content before playback starts.
- The player will now set its preferred video format when a new source is loading. This allows tvOS to change the format on the fly when a user enables content matching in "Settings" > "Video and Audio" > "Match Content".
- Added Dolby Vision and EC-3 capability reporting (`com.dolby.optiview-cap-dvc`, `com.dolby.optiview-cap-ec3`) to the CMCD session data, and active video and audio codec reporting (`com.dolby.optiview-vc`, `com.dolby.optiview-ac`) to the CMCD status data.

#### 🐛 Issues

- Fixed an issue where the player would exit fullscreen presentation mode when setting a new source.

### Roku

#### 🐛 Issues

- Fixed an issue where the CMCD-States payload could grow unbounded during repeated playback errors. The payload now contains at most the 20 newest states, and CMCD values are serialized strictly according to the CMCD specification (CTA-5004), matching the other platforms.
- Fixed issue where streams would fail to start playback on less powerful devices.

## 🚀 11.8.1 (2026/08/05)

### Android

#### ✨ Features

- Added `DRMConfiguration.preferredKeySystems` to control the key system selection order.
- Added `SourceAbrConfiguration.preferredVideoCodecs` and `SourceAbrConfiguration.preferredAudioCodecs` to prefer specific codecs (e.g. Dolby Vision) during track selection.

#### ⚡ Improvements

- Content protection errors now name the selected key system, and a clear error is reported when none of the configured key systems are supported by the device instead of failing with an unrelated Widevine error.
- The player now prefers Dolby Vision and HEVC variants over other codecs by default on streams with a mixed-codec ladder, when the platform supports them. Set `SourceAbrConfiguration.preferredVideoCodecs` to an empty list to disable this preference.
- Playback errors during OptiView Live Streaming playback now report their own error code instead of `THEO_LIVE_UNKNOWN_ERROR`, so content protection failures can be told apart from stalls and manifest errors.
- Added the `CONTENT_PROTECTION_PROVISIONING_ERROR` and `CONTENT_PROTECTION_DEVICE_REVOKED` error codes. A Widevine provisioning failure and a revoked device are now reported with their own code instead of the generic `CONTENT_PROTECTION_ERROR`.
- Added the `MEDIA_INTERNAL_ERROR` error code. An unexpected internal failure is now reported with its own code instead of `MEDIA_DECODE_ERROR`.

#### 🐛 Issues

- Fixed an issue where playback of a DRM-protected stream with a mixed-codec ladder (e.g. HEVC and AVC) could fail on devices that lack a secure decoder for one of the codecs. The player now excludes formats that require an unavailable secure decoder from track selection, so playback continues on a supported codec.
- Fixed an issue where the first playback of a DRM-protected stream could fail on a device that had not played DRM-protected content before, and would keep failing when retried.
- Fixed an issue where a playback error could be reported with an unrelated error code, hiding what actually went wrong.
- Fixed an issue where variant streams that the device cannot decode could be selected for playback, for example when `VideoTrack.targetQualities` includes a quality with an unsupported codec. This also applies to qualities that exceed the advertised decoder capabilities, which are now only used when no other quality is supported.
- Fixed an issue where playback failed with a fatal `Decoder failed` error when a decoder could not handle the selected variant stream despite claiming support for it. The player now excludes the failing codec from track selection, so playback continues on another codec when the stream provides one.

## 🚀 11.8.0 (2026/07/31)

### Web

#### 💥 Breaking Changes

- Removed the deprecated Service Worker-based playback pipeline for HESP sources on iOS Safari. HESP playback on iOS Safari now requires the `ManagedMediaSource` API, which is available on iOS 17.1 and higher. On older iOS versions, OptiView Live Streaming (THEOlive) sources fall back to their HLS endpoint instead. The `theoplayer.sw.js` file is still shipped as an intentionally empty file so that existing build pipelines keep working, and it is safe to stop serving it.

#### ✨ Features

- Added `PlayerConfiguration.overrideAutoplayCapability` to override the player's automatic detection of the platform's autoplay capabilities. This is an advanced API that can be used on platforms where the auto-detection is known to be slow or to fail, such as lower-end smart TVs and set-top boxes.
- Added the `title` property to the `Ad` interface for the `csai` integration. The title is parsed from the VAST `<AdTitle>` element.
- Added support for `loadVideoTimeout` and `bitrate` in the `csai` ad configuration.

#### ⚡ Improvements

- Improved transitions between Google IMA ads when scheduling multiple VAST ads back-to-back using `player.ads.schedule()`.
- The player now prefers Dolby Vision and HEVC variant streams over other codecs during the initial variant stream selection for HLS streams when the platform supports them. Set `SourceAbrConfiguration.preferredVideoCodecs` to an empty list to disable this preference.

#### 🐛 Issues

- Fixed an issue where the live stream latency (`ltc`) in CMCD reports could sometimes contain an incorrect or impossibly large value. The field is now omitted when no valid latency measurement is available.
- Fixed several CMCD reporting issues: VOD sessions now correctly report stream type as `st=v`, the startup flag (`su`) is no longer incorrectly reported as `false`, and bitrate fields are no longer reported when no valid value is available.
- Fixed an issue where requesting picture-in-picture could hang indefinitely on iOS/iPadOS Safari 26+ when another player was already in picture-in-picture, causing the player state to become incorrect.
- Fixed an issue where the `adTagParameters` from the ad source configuration were not reported in the CMCD interstitial events for OptiView Ads ad breaks.
- Fixed an issue where the OptiView Ads DOUBLE/L-shape layout animation would still activate even when both the backdrop and the ad failed to load during preloading (e.g. due to a DNS blocker). The player now correctly skips the layout transition when a preload error has already been reported.
- Fixed an issue where the player did not always correctly switch back to the content after playing a Google IMA ad on iOS Safari with `allowNativeFullscreen` enabled.
- Fixed an issue for OptiView Live Streaming (THEOlive) where HESP endpoints would be attempted on platforms that cannot play HESP, such as iOS Safari without `ManagedMediaSource` support, resulting in a delayed fallback to HLS.
- Fixed an issue where captions could be rendered twice while in native picture-in-picture on Chromium-based browsers.
- Fixed an issue where playback of a DRM-protected HLS stream with a mixed-codec ladder (e.g. HEVC and AVC) failed on platforms that support only some of those codecs for encrypted playback.
- Fixed an issue where CEA-608 closed captions were not shown when playing an HLS stream with HEVC video.
- Fixed an issue where the player would not select a variant stream whose codecs are supported by the browser when using a DRM pipeline, even though those codecs worked in a clear pipeline. This enables Dolby Vision with PlayReady to play on Windows Edge, which otherwise does not support clear Dolby Vision.
- Fixed an issue where `DRMConfiguration.preferredKeySystems` entries using key system aliases such as `widevine` or `playready` were not honored for HLS streams. Previously only full key system URNs were matched.

### Android

#### ✨ Features

- OptiView Ads can now be used with any valid player license, and no longer needs to be enabled specifically for your license.

#### 🐛 Issues

- Fixed an issue where the `adTagParameters` from the ad source configuration were not reported in the CMCD interstitial events for OptiView Ads ad breaks.
- Fixed an issue where playback might stall on low-performance devices after a reboot.
- Fixed an issue where loading an OptiView Live V3 distribution without a CMCD configuration would cause a crash.

### iOS

#### ✨ Features

- OptiView Ads can now be used with any valid player license, and no longer needs to be enabled specifically for your license.

#### 🐛 Issues

- Fixed several CMCD reporting issues: the live stream latency (`ltc`) could sometimes be reported as an impossibly large value, unmeasured fields such as `ltc`, `bl` and `mtp` were incorrectly reported as zero rather than being omitted, and the buffer length reported in CMCD states was always zero.
- Fixed an issue where the `AD_BREAK_END` event was sometimes not dispatched.
- Fixed an issue where the `adTagParameters` from the ad source configuration were not reported in the CMCD interstitial events for OptiView Ads ad breaks.
- Fixed a bug on iOS 15 where playback could stall indefinitely after returning from an IMA ad.
- Fixed an issue where recovering an OptiView Live stream after a failover or restart could fail to reload the stream.

### Roku

#### ✨ Features

- Added the ability to set the ad system and provider from OptiView Live.

#### 🐛 Issues

- Fixed an issue where OptiView Live streams wouldn't autoplay after failing over to a new endpoint.
- Fixed an issue where the player would sometimes not start playing when repeatedly changing sources and calling `play()`.

## 🚀 11.7.0 (2026/07/15)

### Web

#### ✨ Features

- Added support for the HLS `SUPPLEMENTAL-CODECS` attribute.

#### 🐛 Issues

- Fixed an issue where an HESP stream playing in iOS web views could appear frozen while the current time kept progressing. The player now detects this and recovers.
- Fixed an issue where seeking immediately to the middle of an MPEG-DASH stream and then later seeking back to the start of the stream could stall the player indefinitely.
- Fixed an issue where the distributed `.js` files were referencing internal `.js.map` files through a `//# sourceMappingURL` comment, which could raise warnings when bundling with e.g. webpack. These comments have been removed.
- Fixed an issue where the `id` property of a `csai` ad contained the VAST creative ID instead. `Ad.id` now returns the ad's ID, while `Ad.creativeId` returns the creative's ID.
- Fixed an issue where a PTS break would sometimes not be played when using the OptiView Ads manifest.
- Fixed a regression that could break playback on legacy engines (such as Tizen 2.4) when using certain polyfills that define a `Symbol.iterator` getter on non-iterable objects.
- Fixed an issue where the video track would report no active quality when playing an HLS stream that duplicates its variant streams across multiple audio codec groups, such as OptiView Live streams with both a Dolby and an AAC ladder. Qualities that only reference variant streams with unsupported codecs are now marked as unavailable.
- Fixed an issue where ABR would switch to a variant stream with incompatible codecs when the network bandwidth was insufficient for all variant streams, causing an unnecessary playback interruption, e.g. leaving the Dolby Vision ladder of an HLS stream instead of selecting its lowest Dolby Vision variant stream.

### Android

#### 🐛 Issues

- Fixed an issue where the OptiView Ads manifest could fail to load.
- Fixed an issue where the `InterstitialEndEvent` was not dispatched in OptiView Ads.

### iOS

#### ✨ Features

- Added support for the `contentprotectionerror` event, which is dispatched when the DRM flow fails.

#### 🐛 Issues

- Fixed an issue where the clickthrough info could not be updated through an `SSAIIntegration`.
- Fixed an issue where the `readyState` would revert from `HAVE_ENOUGH_DATA` to `HAVE_CURRENT_DATA` when playing an MP4 stream with sideloaded VTT text tracks.

### Roku

#### 🐛 Issues

- Fixed an issue where internal observers were not removed properly when the player was destroyed, which could cause a crash when rapidly creating and destroying the player.

## 🚀 11.6.1 (2026/07/07)

### Android

#### 🐛 Issues

- Fixed an issue where a caching task would download all qualities instead of only the selected ones when the source had sideloaded text tracks.

### iOS

#### 🐛 Issues

- Fix a bug on iOS 18 where playback could stall indefinitely after returning from an IMA ad.

## 🚀 11.6.0 (2026/07/03)

### General

#### ✨ Features

- Added `externalId` to OptiView Live distribution metadata exposed by the `distributionloaded` event.

### Web

#### 🐛 Issues

- Fixed an issue where an OptiView Live stream was incorrectly flagged as offline during slow startup.
- Fixed an issue where ID3 text tracks did not initially have a `TextTrack.type` set when playing inside a `WKWebView` on iOS.
- Fixed an issue where the player would error on some specific HLS streams with TTML subtitles.
- Fixed an issue where the player would create gaps in the buffer around discontinuities in certain HLS streams, which could result in undesirable gap jumps or short freezes during playback.
- Fixed an issue where the player sometimes would play only audio after a stall when playing an HESP stream.
- Fixed an issue where the device motion controls were not working in VR on mobile Chrome browsers.
- Fixed an issue where the device motion orientation in VR was inverted on mobile Chrome browsers.
- Fixed an issue where VR videos were being rendered upside down on iPad Safari.

### Android

#### ✨ Features

- CMCD ad event reporting is now supported for all ad integrations (and no longer limited to just OptiView Ads).

#### ⚡ Improvements

- Added optional provider information to OptiView Live endpoints.

#### 🐛 Issues

- Fixed an issue where an OptiView Ads overlay stays onscreen indefinitely after it has expired.
- Fixed an issue where Double Box and L-shape layouts were incorrectly shown in Picture-in-Picture mode with OptiView Ads.
- Fixed an issue where the player would crash if OptiView Ads playback was started while in Picture-in-Picture mode.
- Fixed an issue where the ads UI could get stuck after playing two consecutive ad breaks with OptiView Ads.

### iOS

#### ✨ Features

- Added support for customData on the  Ad and AdBreak protocols.

#### 🐛 Issues

- Fixed an issue where the duration of OptiView Break Manifest Ads were not respected.
- Fixed an issue where changing or clearing `player.source` while playing an HESP stream could cause the app to crash due to an internal race condition.
- Fixed an issue where transitioning between IMA prerolls would cause the PiP window to close.
- Fixed an issue where sources with multiple IMA prerolls would load trailing prerolls after the main content.
- Fixed an issue where setting a source with an IMA ad while another source with an ad is playing would cause a crash.
- Fixed an issue where scheduling IMA ads causes a momentary black screen in main content.
- Fixed an issue where ads from different systems would overlap with OptiView Ads.
- Fixed an issue in OptiView Ads where the layout would switch to single momentarily in between companion ads.
- Fixed an issue where during ad playback in PiP, the original player view continues to playback main content.
- Fixed an issue where double box and L-shape ads don't show in PiP.
- Fixed an issue where Ads would remain in double box layout after finishing.

### Roku

#### ✨ Features

- Added client-side ad beaconing for MediaKind SSAI streams.
- Added session beacons for the MediaKind connector.

#### ⚡ Improvements

- Removed automatic use of `START=Live` for live MediaKind streams. The client now can specify the live stream URL params.

#### 🐛 Issues

- Fixed an issue where during fallback on an OptiView Live stream the wrong endpoint was selected.

## 🚀 11.5.3 (2026/08/13)

### iOS

#### 🐛 Issues

- Fixed an issue where `bytesCached` and `bytes` properties would return 0 for cached sources pre 10.12.0.

## 🚀 11.5.2 (2026/08/10)

### iOS

#### 🐛 Issues

- Fixed an issue where legacy `CachingTask`s encoded without `bytes` and `bytesCached` properties would fail to restore.

## 🚀 11.5.1 (2026/07/03)

### iOS

#### 🐛 Issues

- Fixed an issue when playing cached sources where the player could switch to audio/video renditions that were not cached.

## 🚀 11.5.0 (2026/06/16)

### General

#### ⚡ Improvements

- Changed the CMCD event report MIME type to `application/cmcd` per the CTA-5004-B specification.

### Web

#### ✨ Features

- Added support for OptiView Discovery V3 distributions.
- Added support for `ignoreEmbeddedTextTrackTypes` for HESP streams.

#### ⚡ Improvements

- Improved ABR performance on HESP streams, which should result in fewer stalling and increased stable playback at higher quality.

#### 🐛 Issues

- Fixed an issue where calling `player.destroy()` while playing an ad would throw an uncaught `TypeError`.
- Fixed an issue where [ID3 metadata carried inside CMAF](https://aomediacodec.github.io/id3-emsg/) would end up in separate ID3 text tracks if the `scheme_id_uri` or `value` of the encapsulating `emsg` boxes were different. All ID3 cues will now always end up in a single ID3 text track, and the `value` of the `emsg` is ignored. This matches the existing behavior on Android and iOS.
- Fixed an issue where an HESP stream failed to load on an iOS WebView.
- Fixed an issue where `emsg` cues were never removed while playing an HESP stream.
- Fixed a regression where the "exit fullscreen" button was no longer visible when the player encounters a fatal error while playing in fullscreen mode using the legacy UI.
- Fixed an issue where the `encrypted` event was not properly dispatched when playing a DRM-protected stream.
- Fixed an issue where the player stalls for a while when switching back from ad to content with an OptiView Ads stream.

#### 👎 Deprecations

- `player.theoLive.badNetworkMode` is no longer supported. The player's ABR has been improved to quickly switch to a lower quality when the network conditions worsen, even when playing at very low latency. This API is now a no-op, and will be removed in the next major version.

### Android

#### ✨ Features

- Added `Abr.preferredMaximumResolution` to cap the maximum video resolution selected at runtime. Also `player.abr.abrStrategy` is now used for OptiView Real-time Streaming playback when `MillicastSource.connectOptions` is not set. 
- Added `hlsDateRange` property to `THEOplayerConfig` to enable HLS date range parsing at the player level.

#### ⚡ Improvements

- Updated the Millicast SDK to version 2.6.0 which adds `maxWidth` and `maxHeight` constraints to viewer layer selection, allowing resolution-based filtering without selecting a specific simulcast layer.
- `THEOplayerConfig` now fully supports using Kotlin property syntax.

#### 🐛 Issues

- Fixed an issue where an ad with Double Box layout shifted the content and ad players outside the video frame.
- Fixed an issue when `CastStrategy.AUTO` had no effect on startup and a Cast device was not re-connected due to regression in Cast SDK. Cast Framework has been downgraded to the latest stable version `21.5.0`.
- Fixed an issue where a `NullPointerException` could be thrown if the player enters  picture-in-picture mode when its `THEOplayerView` is not properly attached to a parent `Activity`.
- Fixed a crash when `setSource` was called on a destroyed player.

### iOS

#### 💥 Breaking Changes

- For non OptiView Live sources, a `CMCDConfiguration` or `CMCDSourceConfiguration` is now expected to enable CMCD reporting.

#### ✨ Features

- Added support for OptiView Discovery V3 distributions.
- Introduce configuring ABR strategy and maximum resolution for OptiView Real-time sources.

#### 🐛 Issues

- Fixed an issue where the startTimes of DateRangeCues are incorrect if the player applies a seek while the cues are being processed.
- Fixed an issue in OptiView Ads where no `AD_BREAK_END` error was dispatched after an interstitial error.
- Fixed an EXC_BREAKPOINT crash in CMCDState.Builder.build() caused by NaN or infinite values in CMCD measurements during DVR seek operations.
- Fixed an issue where CMCD would be active even when not configured.
- Fixed an issue where daterange cues with identical startTimes were not processed correctly.
- Fixed an issue where OptiView Live specific CMCD status would not be reported.

### Roku

#### ✨ Features

- Added basic support for CMCD event mode reporting of DRM and ad events.
- Added in support for custom SSAI integrations and SSAI ad descriptions that use ad tag parameters.
- Added support for OptiView Live discovery v3 distributions.
- Added MediaKind connector with support for playback of DRM streams.
- Added the Capabilities API to the SDK for help getting device capabilities.

#### 🐛 Issues

- Fixed an issue with tag remover's handling of URIs that started with "data:".

## 🚀 11.4.2 (2026/11/26)

### Android

#### 🐛 Issues

- Fixed an issue where Google IMA ads after the first ad in an ad break could fail with a decoder initialization error on some devices.

## 🚀 11.4.1 (2026/11/10)

### Android

#### 🐛 Issues

- Fixed an issue where the Google IMA integration always enabled ad preloading since 10.2.0, ignoring `AdsRenderingSettings.enablePreloading`. Preloading now follows the Google IMA SDK default and can be enabled with `AdsRenderingSettings.setEnablePreloading(true)`.

## 🚀 11.4.0 (2026/06/03)

### Web

#### ✨ Features

- Added basic support for CMCD event mode reporting of DRM and ad events.
- Added `Quality.enabled` to enable or disable a quality. When a quality is disabled, it will be ignored during ABR selection or when setting `MediaTrack.targetQuality`.
- Added support for `breakManifestUrl` for OptiView Ads streams.

#### 🐛 Issues

- Fixed an issue with OptiView Ads where setting overlay positions (top/bottom/left/right) to 0 was not supported.
- Fixed an issue where the player could crash on Sky Glass/Puck when `autoplay` is set to `true`.
- Fixed an issue where using WebXR on iOS Safari was preventing VR video from being rendered inline.
- Fixed an issue where clicking the "LIVE" button on an HLS live stream would sometimes seek to the start of the DVR window instead of the live edge when using native HLS playback on macOS/iOS Safari.
- Fixed an issue on the FireTV AFTM model where playback stalls were made worse by trying to recover too fast.
- Fixed an issue where HESP streams with PlayReady DRM would repeatedly stall while playing in Edge on Windows.
- Fixed an issue where VAST ads containing both an ad pod and an ad buffet failed to play through the Google IMA integration.

#### ⚠ Known Limitations

- When starting a Chromecast session while playing a Google IMA ad break with multiple ads, the Chromecast receiver may start playing from the first ad in the ad break even if it was already played before.

### Android

#### ✨ Features

- Added basic support for CMCD event mode reporting of DRM and ad events.
- Added support for OptiView Discovery V3 distributions.
- Added support for Break Manifest in OptiView Ads.
- Added `CustomAdDescription`, allowing custom ad integrations to create custom ad descriptions that can be passed through `SourceDescription.ads`.

#### 🐛 Issues

- Fixed an issue when the player suddenly switched to the highest possible quality right after a stall while playing an HESP stream.
- Fixed an issue when player crashed if there was a cache download background task and the system required to stop it.

### iOS

#### ✨ Features

- Enabled OptiView Ads overlays to be signaled through SSE.
- Added basic support for CMCD event mode reporting of DRM and ad events.

#### ⚡ Improvements

- Improved OptiView Live Streaming (THEOlive) endpoint fallback selection logic.
- Improved fallback recovery speed for OptiView Live Streaming (THEOlive) on iOS 26.

#### 🐛 Issues

- Fixed an issue where IMA ad errors caused content playback to fail completely.
- Fixed an issue in the IMA integration where pausing ad playback did not work when scheduled via `requestAds`.
- Fixed an issue where no `error` event was sent during playback on iOS 26 with a bad network connection.
- Fixed an issue in OptiView Ads where dismissing the player would cause a crash.

### Chromecast CAF

#### 🐛 Issues

- Fixed an issue with OptiView Ads where setting overlay positions (top/bottom/left/right) to 0 was not supported.

### Roku

#### ✨ Features

- Added `currentsourcechange` event when the currently playing stream changes.
- Added ability to call `setContentId`, `setContentLength`, and `setContentGenre` on RAF via methods of the same names on `player.ads.rafProxy`. Also added the `setRafMetadata` method to `player.ads.dai` for setting the same data during DAI playback.

#### 🐛 Issues

- Fixed the order of events on startup so they emit at the correct times.

## 🚀 11.3.0 (2026/05/18)

### Web

#### ✨ Features

- Added support for OptiView Live streams with JWT token security on iOS Safari. Note that this requires a long-lived token that remains valid for the entire playback session. For short-lived tokens, we recommend [using a service worker](https://optiview.dolby.com/docs/theoplayer/how-to-guides/web/theolive/token-based-security/#short-lived-tokens-using-service-worker).
- Added support for DRM-protected OptiView Live streams with JWT token security on macOS Safari. Note that this requires a long-lived token that remains valid for the entire playback session.

#### 🐛 Issues

- Fixed an issue where date range cues were not correctly created when playing an HLS media playlist (without multi-variant playlist) on iOS Safari.
- Fixed an issue where the player would still switch to an ad layout when seeking into the ad while the ad is not available for an OptiView Ads stream.

### Android

#### ⚡ Improvements

- Modify the Millicast SDK dependency in the OptiView Real-time Streaming integration to start accepting patch version updates (2.5.x)

#### 🐛 Issues

- Fixed an issue where `TextTrackStyle.setFont()` did not override the font family defined in the subtitle within the stream.

### iOS

#### ⚡ Improvements

- Modify the Millicast SDK dependency in `THEOplayerMillicastIntegration` to allow patch version updates (2.5.x).

### Roku

#### 🐛 Issues

- Added `adexitrequested` event to Ads API to allow applications to handle back button presses during clientside ad playback.

## 🚀 11.2.0 (2026/05/07)

### Web

#### ✨ Features

- Exposed `traffickingParametersString` for ads in `google-dai` sources.
- Added support for `#EXT-X-KEY` tags for PlayReady with CENC encryption for HLS streams.
- Added support for `replaceContent` for OptiView Ads streams.

#### 🐛 Issues

- Fixed an issue where the player would not have the correct `seekable`, `buffered` and `duration` during ad playback in a VOD OptiView Ads stream.
- Fixed an issue where the player would stutter when playing a muxed HLS stream on MacOS Safari unmuted.
- Fixed an issue where switching to an OptiView Live stream with JWT token security enabled while casting to Chromecast did not correctly pass along the JWT token to the receiver.
- Fixed an issue where the playhead would snap back during scrubbing on mobile browsers.

### Android

#### 💥 Breaking Changes

- Ads insertion metadata request will now be postponed from `setSource` call till the `play` call happens as the default `PreloadType` is `NONE`. Changing `PreloadType` to `AUTO` or `METADATA` brings the old behaviour back: `setSource` will fetch ads insertion metadata.

#### ✨ Features

- Added support for loading Google DAI metadata in a lazy manner. Use `PreloadType.NONE` to delay loading metadata until `Player.play()` is called. If `PreloadType` is `AUTO` or `METADATA` the behaviour stays unchanged: the load request will be executed as soon as `setSource` is called.

#### 🐛 Issues

- Fixed an issue where the `PLAYING` event was fired again after the end of an ad break when using OptiView Ads.

### iOS

#### ⚡ Improvements

- Updated the minimum required Google IMA SDK version to 3.31 to include the latest improvements.

#### 🐛 Issues

- Fixed an issue where subtitles were not correctly positioned when changing the player `aspectRatio` property.
- Fixed an issue where no duration change event was dispatched before an HLS live source ended.
- Fixed an issue where the player does not retain picture-in-picture mode when main content is resumed after an ad playback.
- Fixed an issue where non-fatal coreMediaError surfaced as fatal errors.

### tvOS

#### ⚡ Improvements

- Updated the minimum required Google IMA SDK version to 4.16 to include the latest improvements.

### Chromecast CAF

#### ✨ Features

- Added support for playing Axinom DRM streams on Chromecast.

#### ⚡ Improvements

- Updated all CAF Chromecast applications to use Shaka 4.15.36 by default to enable HLS-CMAF streams and improve OptiView Live playback. Also introduced an MPL-only CAF Chromecast application that does not use Shaka.

#### 🐛 Issues

- Fixed an issue with OptiView Live streams reloading after being cast.
- Fixed an issue with keyOS DRM streams where the `customdata` property was lost when casting to the Chromecast CAF app.

### Roku

#### ✨ Features

- Added in support for DRM on OptiView Live streams. Also added new configuration options for content protection.

#### 🐛 Issues

- Fixed an issue with no playback when switching between two SSAI streams.
- Fixed an issue where the Adobe analytics task node was not being properly cleaned up when the connector is destroyed. Added a param to the connector's `destroy` method to force the Adobe analytics task node to be destroyed when the connector is destroyed.

## 🚀 11.1.0 (2026/04/28)

### Web

#### ✨ Features

- Added `Player.version` as an alias for the global `THEOplayer.version`.

#### 🐛 Issues

- Fixed an issue where `player.hesp.latencies` would return `undefined` for some OptiView Live streams.
- Fixed an issue where `preferredKeySystems` was ignored when using the `keyos` pre-integration.
- Fixed an issue where the player would error or stall when playing an HLS MPEG-TS stream with a small audio-only segment before a discontinuity.
- Fixed an issue where an incorrect segment URL was being requested in a DASH live stream when the player receives an MPD update that re-adds a previously removed segment in a `<SegmentTimeline>`.

### Android

#### 🐛 Issues

- Fixed an issue where the `durationchange` event was not fired before the `ended` event when an HLS live stream ends with `#EXT-X-ENDLIST`.
- Fixed an issue where switching between two DRM-enabled HESP OptiView Live streams with identical DRM configurations could crash the player.
- Fixed an issue where Cast state events are not fired if `CastStrategy.MANUAL` is used. The issue resulted in Cast button not being shown.

### iOS

#### 💥 Breaking Changes

- As announced in the [11.0.0 release changelog](#-1100-20260416), THEOplayer iOS SDK and its integrations will now be built with Xcode 26 instead of Xcode 16.

#### 🐛 Issues

- Fixed an issue where the aspect ratio was not properly updated while playing an OptiView Real-time stream.
- Fixed an issue where `THEOliveAPI.latencies` would return `nil` for some OptiView Live streams.
- Fixed an issue where OptiView Ads triggered through ID3 would fail to load correctly.
- Fixed an issue where MP3 sources with the `audio/mpeg` mimetype were not recognized correctly.

### Chromecast CAF

#### ✨ Features

- Added `Player.version` as an alias for the global `THEOplayer.version`.

### Roku

#### 🐛 Issues

- Fixed an issue where using an array of URLs as `source.sources` would cause an error.
- Fixed an issue where the license expired text would show momentarily while renewing a license.
- Fixed issue where VMAP ads would not play.
- Made stall detection logic less prone to false positives.

## 🚀 11.0.0 (2026/04/16)

We are happy to announce the eleventh major version of THEOplayer, releasing all the improvements and developments our team has achieved since version 10.0.

THEOplayer 11.0 includes **some breaking changes per SDK**. Please review them carefully in the respective changelog for your SDK.

- The iOS SDK now supports iOS 15 and tvOS 15 and higher, dropping support for iOS/tvOS 13 and 14.
- On Android, the Google IMA integration has been updated to support version 3.39.0 of the Google IMA SDK.
  This requires core library desugaring to be enabled in your app.

For more info on navigating our breaking changes, take a look at our migration guides for [Web](https://optiview.dolby.com/docs/theoplayer/getting-started/sdks/web/migrating-to-theoplayer-11/), [Android](https://optiview.dolby.com/docs/theoplayer/getting-started/sdks/android/migrating-to-theoplayer-11/), [iOS](https://optiview.dolby.com/docs/theoplayer/getting-started/sdks/ios/migrating-to-theoplayer-11/) and [React Native](https://optiview.dolby.com/docs/theoplayer/getting-started/frameworks/react-native/migrating-to-react-native-theoplayer-11/).

### Web

#### 💥 Breaking Changes

- Removed `player.theoLive.preloadPublications`.

### Android

#### 💥 Breaking Changes

- All methods on `Player` and `THEOplayerView` must only be called from the main thread and are annotated with `@MainThread`. Calling these methods from a different thread will throw an `IllegalStateException`.
- The Google IMA SDK integration now requires [core library desugaring](https://developer.android.com/studio/write/java8-support#library-desugaring) to be enabled. See [our updated guide for Google IMA](https://optiview.dolby.com/docs/theoplayer/how-to-guides/android/ads/google-ima/#updating-the-google-ima-sdk) for instructions.
- Removed `TheoLive.preloadChannels`.
- Changed `MediaTailorAdAvail.id` to return a `String` instead of an `Int`, to align with `AdBreak.id`.
- Removed `TheoAdsErrorEvent`, use `AdErrorEvent` instead.
- Removed `TheoAdsEventTypes.THEOADS_ERROR`, use `AdsEventTypes.AD_ERROR` instead.

#### ✨ Features

- Added `AdBreak.id`, to replace the (now deprecated) `AdBreak.idAsString` property.

#### ⚡ Improvements

- Updated Google IMA SDK to version 3.39.0.

#### 🐛 Issues

- Fixed `Event`, `EventListener` and `EventDispatcher` to not use raw types in their generic type parameters.
- Fixed a `NullPointerException` fired by the IMA SDK on ad request.

#### 👎 Deprecations

- Deprecated `AdBreak.idAsString`, use `AdBreak.id` instead.

### iOS

#### 💥 Breaking Changes

- The minimum supported iOS/tvOS version is now 15.0, dropping support for iOS/tvOS 13 and 14.
    - This update aligns with current Xcode tooling requirements and enables us to maintain a high standard of performance, security, and long-term support for the SDK. All devices that support iOS/tvOS 13 and 14 are capable of upgrading to iOS/tvOS 15 or later, meaning no active hardware is excluded by this change. Additionally, based on our internal analytics, fewer than 1% of end users remain on versions below iOS/tvOS 15, and those users are predominantly on older SDK versions. This change allows us to focus development efforts on modern platform capabilities while minimizing impact to production environments.
- THEOplayer iOS SDK and its integrations will be built with Xcode 26 instead of Xcode 16 in an upcoming minor 11.x version.
    - This aligns with [Apple's announcement](https://developer.apple.com/news/?id=ueeok6yw) that apps must be built with the iOS 26 & tvOS 26 SDKs starting April 28, 2026.
    - Please note that this is only an announcement, but not an immediate change for THEOplayer SDK. Please check upcoming release changelogs for more information.
- Removed deprecated `ManifestInterceptor` and `DeveloperSettings` APIs in favor of `NetworkAPI`.
- Renamed `playerMetrics` API to `metrics`.
- Changed `Ad.adBreak` type to be optional.
- Removed deprecated `MediaTrack.activeQualityBandwidth` property in favor of `MediaTrack.activeQuality.bandwidth`.
- Removed deprecated `SourceDescription.enableStreamingDVR` property.
- Errors in `CachingTaskErrorStateChangeEvent` now dispatch cache related error codes instead of `NETWORK_ERROR` code. For more details, check the `cause` property of the error.
- Removed `THEOliveAPI.preloadPublications`.

#### ✨ Features

- Starting with 11.0.0, the THEOplayer iOS SDK will be released in a public self-hosted spec repo.
    - To get the SDK from our hosted repo, simply add `source 'https://github.com/THEOplayer/cocoapods-specs'` to your `Podfile`.
    - This decision comes as a solution to [the planned read-only change to the CocoaPods public spec repo at the end of 2026](https://blog.cocoapods.org/CocoaPods-Specs-Repo/).
    - For now, we will keep publishing to both sources, but we highly recommended switching to THEOplayer's spec repo.
      Starting with 12.0.0 later this year, we plan to stop publishing to the CocoaPods public spec repo.

#### 👎 Deprecations

- Deprecated the old Chromecast pipeline in favor of the new experimental pipeline.
    - The new Chromecast pipeline introduced in version 10.6.0 offers new features and improved performance. Over time and with more positive feedback, we are heading towards switching to the new pipeline by default.
    - The old pipeline is still enabled by default. However, we highly recommend customers switch to the new pipeline by setting `enableExperimentalPipeline` to `true` in `CastConfiguration`.
    - Starting with 12.0.0 later this year, we plan to retire the `enableExperimentalPipeline` property together with the old pipeline, making the new pipeline the default for all customers.
- Changed the return types of `player.cast` and `player.cast.airplay` to be non-optional.

### Roku

#### 💥 Breaking Changes

- Removed deprecated `bitratechange` event.
