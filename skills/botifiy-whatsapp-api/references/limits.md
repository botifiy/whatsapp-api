# Limits

Source: https://botifiy.com/whatsapp-api/docs/limits

There's no limit on the number of messages and no monthly cap. Automatic protection against abuse can answer `429` with `retryAfterSeconds`: wait that long, then retry. Normal use doesn't come near it. The limits below are the functional ones: media sizes, field lengths, and wait times.

## Every send endpoint

The request waits up to 20 seconds for WhatsApp to confirm the message, then answers 202 with the messageId if it is still processing. Set your HTTP client timeout to at least 35 seconds, or send `wait=false` (or `Prefer: respond-async`) to get 202 immediately and follow the `message.status` webhook.

- `replyToMessageId`: Optional Botifiy messageId to quote. Must belong to the current customer, instance, and conversation.
- `expiresInSeconds`: Optional delivery deadline in seconds (60–86,400). If WhatsApp cannot send the message in time it fails with MESSAGE_EXPIRED instead of being sent late. Default: 15 minutes.
- `wait`: Optional. false returns 202 right after the message is queued instead of waiting for WhatsApp; follow the message.status webhook for sent, delivered, read, or failed. Same as the Prefer: respond-async header.

## Connect Instance

`POST /instances/{instanceId}/connect` (https://botifiy.com/whatsapp-api/docs/reference/connectInstance)

When waitForQr is true, the API waits up to 15 seconds. If the QR is not ready yet, the response stays pending and realtime updates continue.


## Update Presence

`POST /instances/{instanceId}/presence` (https://botifiy.com/whatsapp-api/docs/reference/updatePresence)

Use either durationSeconds or durationMs, never both. If neither is sent, the duration defaults to 10 seconds.

- `remoteJid`: WhatsApp JID or phone number including country code.
- `presence`: composing, recording, or paused.
- `durationSeconds`: Optional; 1–10 seconds, including decimal values.
- `durationMs`: Optional alternative; 1,000–10,000 ms.

## Contact Message

`POST /instances/{instanceId}/messages/contact` (https://botifiy.com/whatsapp-api/docs/reference/sendContactMessage)

- `contacts`: 1–10 unique contact cards.
- `contacts[].displayName`: 1–100 characters.
- `contacts[].phoneNumber`: 7–15 digits including country code; unique in this request.

## Location Message

`POST /instances/{instanceId}/messages/location` (https://botifiy.com/whatsapp-api/docs/reference/sendLocationMessage)

- `locationUrl`: Optional supported Google Maps, Apple Maps, or OpenStreetMap URL; required when coordinates are omitted.
- `latitude`: Finite decimal number from -90 through 90; required with longitude when locationUrl is omitted.
- `longitude`: Finite decimal number from -180 through 180; required with latitude when locationUrl is omitted.
- `name`: Optional place name; at most 100 characters.
- `address`: Optional address; at most 500 characters.

## Media Message

`POST /instances/{instanceId}/messages/media` (https://botifiy.com/whatsapp-api/docs/reference/sendMediaMessage)

Image MIME types: image/jpeg (.jpg, .jpeg), image/png (.png), image/webp (.webp). Max size: 10 MB.

Video MIME types: video/mp4 (.mp4), video/3gpp (.3gp), video/quicktime (.mov). Max size: 25 MB.


## Image Message

`POST /instances/{instanceId}/messages/image` (https://botifiy.com/whatsapp-api/docs/reference/sendImageMessage)

Supported MIME types: image/jpeg (.jpg, .jpeg), image/png (.png), image/webp (.webp).

Maximum image size: 10 MB.


## Video Message

`POST /instances/{instanceId}/messages/video` (https://botifiy.com/whatsapp-api/docs/reference/sendVideoMessage)

Supported MIME types: video/mp4 (.mp4), video/3gpp (.3gp), video/quicktime (.mov).

Maximum video size: 25 MB.


## Document Message

`POST /instances/{instanceId}/messages/document` (https://botifiy.com/whatsapp-api/docs/reference/sendDocumentMessage)

Supported MIME types: application/pdf (.pdf), application/msword (.doc), application/vnd.openxmlformats-officedocument.wordprocessingml.document (.docx).

Spreadsheet MIME types: application/vnd.ms-excel (.xls), application/vnd.openxmlformats-officedocument.spreadsheetml.sheet (.xlsx), text/csv (.csv).

Text MIME type: text/plain (.txt). Maximum document size: 20 MB.


## Audio Message

`POST /instances/{instanceId}/messages/audio` (https://botifiy.com/whatsapp-api/docs/reference/sendAudioMessage)

Supported MIME types: audio/ogg (.ogg), audio/mpeg (.mp3, .mpeg), audio/mp3 (.mp3).

Maximum audio size: 10 MB.


## Voice Message

`POST /instances/{instanceId}/messages/voice` (https://botifiy.com/whatsapp-api/docs/reference/sendVoiceMessage)

Supported MIME types: audio/ogg (.ogg), audio/mpeg (.mp3, .mpeg), audio/mp3 (.mp3).


## Sticker Message

`POST /instances/{instanceId}/messages/sticker` (https://botifiy.com/whatsapp-api/docs/reference/sendStickerMessage)

Supported MIME type: image/webp (.webp) only.

Stickers must already be WebP files. PNG/JPG to WebP conversion is not enabled. Maximum sticker size: 1 MB.


## Poll Message

`POST /instances/{instanceId}/messages/poll` (https://botifiy.com/whatsapp-api/docs/reference/sendPollMessage)

- `name`: 1–255 characters.
- `values`: 2–12 unique options.
- `values[]`: Each option: 1–100 characters.
- `selectableCount`: Integer from 0 to the option count; default 1.
- `toAnnouncementGroup`: Boolean; default false.

## List Message

`POST /instances/{instanceId}/messages/list` (https://botifiy.com/whatsapp-api/docs/reference/sendListMessage)

A list message can contain one or more sections with up to 10 options in total. Each option requires a unique ID and title.

- `title`: 1–60 characters.
- `description`: 1–1,024 characters.
- `buttonText`: 1–20 characters.
- `footerText`: Optional; up to 60 characters.
- `sections`: 1–10 sections.
- `sections[].title`: Optional; up to 24 characters.
- `sections[].rows`: At least 1 per section; 10 rows total.
- `sections[].rows[].id`: 1–200 characters; unique across the list.
- `sections[].rows[].title`: 1–24 characters.
- `sections[].rows[].description`: Optional; up to 72 characters.

## Interactive Buttons

`POST /instances/{instanceId}/messages/interactive-buttons` (https://botifiy.com/whatsapp-api/docs/reference/sendInteractiveButtonsMessage)

Image MIME types: image/jpeg, image/png, image/webp. Maximum image size: 10 MB.

Video MIME types: video/mp4, video/3gpp, video/quicktime. Maximum video size: 25 MB.

- `bodyText`: 1–1,024 characters.
- `title`: Optional; up to 60 characters.
- `footerText`: Optional; up to 60 characters.
- `compatibilityMode`: web_safe or native_flow_advanced.
- `mediaType`: Optional: image or video.
- `media`: Optional HTTP(S) URL or Base64 payload; alternatively upload a file.
- `mimetype`: Optional image or video MIME type; inferred when possible.
- `fileName`: Optional media filename.
- `buttons`: 1–3 buttons.
- `buttons[].type`: reply, url, call, or copy.
- `buttons[].displayText`: 1–20 characters.
- `buttons[].id`: Reply only: 1–200 characters; unique.
- `buttons[].url`: URL only: HTTP(S), up to 2,048 characters.
- `buttons[].phoneNumber`: Call only: up to 32 characters and 6–20 digits.
- `buttons[].copyCode`: Copy only: 1–120 characters.

## Edit Sent Message

`PATCH /instances/{instanceId}/messages/{messageId}` (https://botifiy.com/whatsapp-api/docs/reference/editMessage)

WhatsApp allows editing for 15 minutes after the original send time. Repeated edits are supported while the message remains eligible and inside that window.

- `text`: Non-empty replacement text.

## Delete Message

`DELETE /instances/{instanceId}/messages/{messageId}` (https://botifiy.com/whatsapp-api/docs/reference/deleteMessage)

WhatsApp allows delete for everyone for up to two days after sending. Delivery or read status does not prevent deletion.


## React to Message

`POST /instances/{instanceId}/messages/{messageId}/reaction` (https://botifiy.com/whatsapp-api/docs/reference/reactToMessage)

- `emoji`: Exactly one emoji to add or replace; use an empty string to remove your reaction.

## Check WhatsApp Numbers

`POST /instances/{instanceId}/contacts/whatsapp-numbers` (https://botifiy.com/whatsapp-api/docs/reference/checkWhatsAppNumbers)

You can check up to 20 unique phone numbers per request. Split larger lists into smaller batches to keep checks fast and reliable.


## List Webhook Events

`GET /instances/{instanceId}/webhook-events` (https://botifiy.com/whatsapp-api/docs/reference/listWebhookEvents)

Returns up to the 100 most recent webhook events for the instance, newest first.

