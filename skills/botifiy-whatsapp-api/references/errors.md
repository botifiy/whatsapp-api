# Error codes

Source: https://botifiy.com/whatsapp-api/docs/errors

Every error has an `error` message. Errors from sending and instance actions also have an `errorCode`, a `retryable` flag, and an `action`. Retry only when `retryable` is true, and reuse the same `idempotency-key` when you retry a send. A `429` response has `retryAfterSeconds`: wait that long, then retry.

- `DEPENDENCY_UNAVAILABLE` (HTTP 503, retryable: yes, action: `retry_later_with_new_idempotency_key`): A service required to send the message is temporarily unavailable.
- `INSTANCE_DISCONNECTED` (HTTP 409, retryable: no, action: `connect_instance`): WhatsApp instance is disconnected. Connect it before sending messages.
- `INSTANCE_FAILED` (HTTP 409, retryable: no, action: `recover_instance`): WhatsApp instance is in a failed state. Recover or reconnect it before sending messages.
- `INSTANCE_LOGGED_OUT` (HTTP 409, retryable: no, action: `reconnect_instance`): WhatsApp instance is logged out. Reconnect it before sending messages.
- `INSTANCE_NOT_AUTHENTICATED` (HTTP 409, retryable: no, action: `complete_instance_authentication`): WhatsApp instance is not authenticated. Complete the connection before sending messages.
- `INSTANCE_NOT_READY` (HTTP 503, retryable: yes, action: `wait_until_connected`): WhatsApp instance is temporarily not ready to send messages.
- `INSTANCE_SESSION_INVALID` (HTTP 409, retryable: no, action: `reconnect_instance`): WhatsApp rejected the message because the device session or addressing data is no longer valid.
- `INSTANCE_SUSPENDED` (HTTP 409, retryable: no, action: `activate_instance`): WhatsApp instance is suspended and cannot send messages.
- `INTERNAL_ERROR` (HTTP 500, retryable: no, action: `contact_support_if_persistent`): An internal error prevented the message from being sent.
- `INVALID_MESSAGE_ID` (HTTP 400, retryable: no, action: `correct_message_id`): Message ID is invalid
- `INVALID_REACTION` (HTTP 400, retryable: no, action: `correct_reaction`): emoji must contain exactly one emoji, or be an empty string to remove the reaction
- `INVALID_REPLY_REFERENCE` (HTTP 400, retryable: no, action: `correct_reply_reference`): replyToMessageId must be an internal Botifiy message UUID.
- `MEDIA_NOT_READY` (HTTP 422, retryable: no, action: `verify_media_and_send_again`): The message media is missing or is not ready to be sent.
- `MESSAGE_DELETE_KEY_MISSING` (HTTP 409, retryable: no, action: `contact_support`): The WhatsApp message key required to delete this message is unavailable.
- `MESSAGE_DELETE_NOT_ALLOWED` (HTTP 409, retryable: no, action: `choose_an_outbound_sent_message`): Only successfully sent outbound WhatsApp messages can be deleted for everyone.
- `MESSAGE_DELETE_WINDOW_EXPIRED` (HTTP 409, retryable: no, action: `delete_locally_if_needed`): WhatsApp no longer allows this message to be deleted for everyone because the two-day window has expired.
- `MESSAGE_DELIVERY_FAILED` (HTTP 502, retryable: no, action: `inspect_message_and_instance`): Message delivery failed.
- `MESSAGE_EDIT_KEY_MISSING` (HTTP 409, retryable: no, action: `choose_another_message`): The stored WhatsApp message information required to edit this message is unavailable.
- `MESSAGE_EDIT_NOT_ALLOWED` (HTTP 422, retryable: no, action: `choose_an_editable_outbound_text_message`): Only successfully sent, non-deleted outbound API text messages can be edited.
- `MESSAGE_EDIT_TEXT_INVALID` (HTTP 400, retryable: no, action: `correct_text`): text must be a non-empty string.
- `MESSAGE_EDIT_WINDOW_EXPIRED` (HTTP 409, retryable: no, action: `send_a_new_message`): WhatsApp no longer allows this message to be edited because the 15-minute window has expired.
- `MESSAGE_EXPIRED` (HTTP 410, retryable: yes, action: `retry_later_with_new_idempotency_key`): WhatsApp could not send the message before its delivery deadline, so it was cancelled and will not be sent.
- `MESSAGE_NOT_FOUND` (HTTP 404, retryable: no, action: `correct_message_id`): Message not found
- `MESSAGE_REACTION_KEY_MISSING` (HTTP 409, retryable: no, action: `choose_another_message`): The stored WhatsApp message information required to send a reaction is unavailable.
- `MESSAGE_REACTION_NOT_ALLOWED` (HTTP 422, retryable: no, action: `choose_another_message`): This WhatsApp message cannot receive a reaction.
- `MESSAGE_READ_KEY_MISSING` (HTTP 409, retryable: no, action: `choose_another_message`): The stored WhatsApp message information required to mark this message as read is unavailable.
- `MESSAGE_READ_NOT_ALLOWED` (HTTP 422, retryable: no, action: `choose_an_inbound_message`): Only an inbound WhatsApp message from another participant can be marked as read.
- `MESSAGE_STATE_INCONSISTENT` (HTTP 500, retryable: no, action: `contact_support`): Message state could not be retrieved.
- `MESSAGE_STILL_PROCESSING` (HTTP 202, retryable: no, action: `query_message_status`): The message is still being processed. Do not resend it; query its status using messageId.
- `QUEUE_UNAVAILABLE` (HTTP 503, retryable: yes, action: `retry_later_with_new_idempotency_key`): Message queue is temporarily unavailable.
- `RECIPIENT_CHECK_UNAVAILABLE` (HTTP 503, retryable: yes, action: `retry_later`): WhatsApp recipient verification is temporarily unavailable.
- `RECIPIENT_NOT_ON_WHATSAPP` (HTTP 422, retryable: no, action: `correct_recipient`): Recipient is not registered on WhatsApp.
- `REPLY_MESSAGE_NOT_FOUND` (HTTP 404, retryable: no, action: `correct_reply_reference`): Quoted message was not found in this instance and conversation.
- `REPLY_MESSAGE_UNAVAILABLE` (HTTP 422, retryable: no, action: `choose_another_message`): Quoted message is unavailable, deleted, unsent, or has no usable WhatsApp content.
- `VOICE_CONVERSION_FAILED` (HTTP 422, retryable: no, action: `use_supported_audio`): The audio could not be converted to a WhatsApp voice note.
- `WHATSAPP_ACCOUNT_RESTRICTED` (HTTP 422, retryable: no, action: `resolve_whatsapp_account_restriction`): WhatsApp rejected the message because the account is restricted or the contact privacy token is unavailable.
- `WHATSAPP_MESSAGE_REJECTED` (HTTP 422, retryable: no, action: `inspect_recipient_and_account`): WhatsApp rejected the message.
- `WHATSAPP_NEW_CHAT_BLOCKED` (HTTP 422, retryable: no, action: `wait_for_whatsapp_reachout_access`): Botifiy blocked this new WhatsApp conversation because WhatsApp reported a reach-out restriction, warning, or nearly exhausted new-chat quota.
- `WHATSAPP_OPERATION_FAILED` (HTTP 502, retryable: no, action: `inspect_instance_and_request`): WhatsApp operation failed.
- `WHATSAPP_PROTECTION_STATUS_UNAVAILABLE` (HTTP 503, retryable: yes, action: `retry_later`): Botifiy could not verify WhatsApp new-chat safety, so it did not send this new conversation.
