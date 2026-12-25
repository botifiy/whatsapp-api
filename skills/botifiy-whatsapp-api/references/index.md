# Botifiy API documentation

Source: https://botifiy.com/whatsapp-api/docs

Botifiy API is managed WhatsApp API infrastructure built on Baileys. Link a number with a QR code, then send and receive every message type through a REST API and signed webhooks, for a flat $10 per number per month, with no per-message fees and no message caps.

Botifiy API is unofficial. It isn't affiliated with Meta or WhatsApp.

- Base URL: `https://panel.botifiy.com/api`
- Authentication: `x-api-key: YOUR_API_KEY`
- Format: JSON requests and responses, signed JSON webhooks
- OpenAPI 3.1: https://botifiy.com/whatsapp-api/openapi.json

## Guides

- [Quickstart](./quickstart.md): Connect a WhatsApp number with a QR code, send a text message, and receive replies on a webhook with Botifiy API.
- [Authentication](./authentication.md): Authenticate Botifiy API requests with the x-api-key header. Scopes, where to keep your key, and what 401, 403 and 429 mean.
- [Webhooks](./webhooks.md): Receive WhatsApp messages and status updates on your webhook. The 18 events, the envelope, HMAC signature checks, and replay.
- [Responsible use](./responsible-use.md): How Botifiy API checks recipients, pauses new chats when WhatsApp restricts a number, and how to handle retries and errors safely.
- [MCP server and agent skill](./mcp.md): Connect Claude, Cursor or VS Code to WhatsApp with the Botifiy MCP server: link a number, send messages and set up webhooks by asking in plain language.
- [Limits](./limits.md)
- [Error codes](./errors.md)

## Auth

- [Current API Key](./reference/getCurrentApiKey.md): `GET /auth/me`

## Instances

- [List Instances](./reference/listInstances.md): `GET /instances`
- [Create Instance](./reference/createInstance.md): `POST /instances`
- [Get Instance](./reference/getInstance.md): `GET /instances/{instanceId}`
- [Delete Instance](./reference/deleteInstance.md): `DELETE /instances/{instanceId}`
- [Get QR Code](./reference/getInstanceQrCode.md): `GET /instances/{instanceId}/qr`
- [Connect Instance](./reference/connectInstance.md): `POST /instances/{instanceId}/connect`
- [Get Call Settings](./reference/getCallSettings.md): `GET /instances/{instanceId}/call-settings`
- [Update Call Settings](./reference/updateCallSettings.md): `PATCH /instances/{instanceId}/call-settings`
- [Disconnect Instance](./reference/disconnectInstance.md): `POST /instances/{instanceId}/disconnect`
- [Logout Instance](./reference/logoutInstance.md): `POST /instances/{instanceId}/logout`
- [Recover Instance](./reference/recoverInstance.md): `POST /instances/{instanceId}/recover`

## Webhooks

- [List Webhooks](./reference/listWebhooks.md): `GET /instances/{instanceId}/webhooks`
- [Create Webhook](./reference/createWebhook.md): `POST /instances/{instanceId}/webhooks`
- [Update Webhook](./reference/updateWebhook.md): `PATCH /instances/{instanceId}/webhooks/{webhookId}`
- [Delete Webhook](./reference/deleteWebhook.md): `DELETE /instances/{instanceId}/webhooks/{webhookId}`
- [List Webhook Event Types](./reference/listWebhookEventTypes.md): `GET /webhook-event-types`
- [List Webhook Events](./reference/listWebhookEvents.md): `GET /instances/{instanceId}/webhook-events`
- [Replay Webhook Event](./reference/replayWebhookEvent.md): `POST /instances/{instanceId}/webhook-events/{eventId}/replay`

## Messaging

- [Text Message](./reference/sendTextMessage.md): `POST /instances/{instanceId}/messages/text`
- [Update Presence](./reference/updatePresence.md): `POST /instances/{instanceId}/presence`
- [Contact Message](./reference/sendContactMessage.md): `POST /instances/{instanceId}/messages/contact`
- [Location Message](./reference/sendLocationMessage.md): `POST /instances/{instanceId}/messages/location`
- [Media Message](./reference/sendMediaMessage.md): `POST /instances/{instanceId}/messages/media`
- [Image Message](./reference/sendImageMessage.md): `POST /instances/{instanceId}/messages/image`
- [Video Message](./reference/sendVideoMessage.md): `POST /instances/{instanceId}/messages/video`
- [Document Message](./reference/sendDocumentMessage.md): `POST /instances/{instanceId}/messages/document`
- [Audio Message](./reference/sendAudioMessage.md): `POST /instances/{instanceId}/messages/audio`
- [Voice Message](./reference/sendVoiceMessage.md): `POST /instances/{instanceId}/messages/voice`
- [Sticker Message](./reference/sendStickerMessage.md): `POST /instances/{instanceId}/messages/sticker`
- [Poll Message](./reference/sendPollMessage.md): `POST /instances/{instanceId}/messages/poll`
- [List Message](./reference/sendListMessage.md): `POST /instances/{instanceId}/messages/list`
- [Interactive Buttons](./reference/sendInteractiveButtonsMessage.md): `POST /instances/{instanceId}/messages/interactive-buttons`
- [Poll Results](./reference/getPollResults.md): `GET /instances/{instanceId}/messages/{messageId}/poll/results`
- [Message Status](./reference/getMessage.md): `GET /instances/{instanceId}/messages/{messageId}`
- [Edit Sent Message](./reference/editMessage.md): `PATCH /instances/{instanceId}/messages/{messageId}`
- [Delete Message](./reference/deleteMessage.md): `DELETE /instances/{instanceId}/messages/{messageId}`
- [React to Message](./reference/reactToMessage.md): `POST /instances/{instanceId}/messages/{messageId}/reaction`
- [Mark Message as Read](./reference/markMessageAsRead.md): `POST /instances/{instanceId}/messages/{messageId}/read`

## WhatsApp Numbers

- [Check WhatsApp Numbers](./reference/checkWhatsAppNumbers.md): `POST /instances/{instanceId}/contacts/whatsapp-numbers`

## Groups

- [List Groups](./reference/listGroups.md): `GET /instances/{instanceId}/groups`
- [Create Group](./reference/createGroup.md): `POST /instances/{instanceId}/groups`
- [Get Group](./reference/getGroup.md): `GET /instances/{instanceId}/groups/{groupJid}`
- [Group Participants](./reference/listGroupParticipants.md): `GET /instances/{instanceId}/groups/{groupJid}/participants`
- [Update Group Subject](./reference/updateGroupSubject.md): `POST /instances/{instanceId}/groups/{groupJid}/subject`
- [Update Group Description](./reference/updateGroupDescription.md): `POST /instances/{instanceId}/groups/{groupJid}/description`
- [Add Participants](./reference/addGroupParticipants.md): `POST /instances/{instanceId}/groups/{groupJid}/participants/add`
- [Remove Participants](./reference/removeGroupParticipants.md): `POST /instances/{instanceId}/groups/{groupJid}/participants/remove`
- [Group Invite Code](./reference/getGroupInviteCode.md): `POST /instances/{instanceId}/groups/{groupJid}/invite-code`
- [Leave Group](./reference/leaveGroup.md): `POST /instances/{instanceId}/groups/{groupJid}/leave`

## Limits

- [Account Limits](./reference/getLimits.md): `GET /limits`
- [Instance Limits](./reference/getInstanceLimits.md): `GET /instances/{instanceId}/limits`

There's no self-serve sign-up. Your 3-day free trial starts with a WhatsApp message: https://wa.me/201098169094
