import React, { useState } from 'react'

export function CustomizeDrawer({
  open,
  onClose,
  data,
  onChange,
  onReset,
}) {
  const [copied, setCopied] = useState(false)

  if (!open) return null

  const buildShareUrl = () => {
    const params = new URLSearchParams()
    if (data.recipient) params.set('to', data.recipient)
    if (data.sender) params.set('from', data.sender)
    if (data.coverSubtitle) params.set('sub', data.coverSubtitle)
    if (data.message) params.set('msg', data.message)
    return `${window.location.origin}${window.location.pathname}?${params.toString()}`
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildShareUrl())
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback if clipboard API is unavailable
      window.prompt('Copy your personalized Christmas letter link:', buildShareUrl())
    }
  }

  return (
    <div
      className="drawer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Customize Christmas Letter"
    >
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-title-row">
          <h2>Personalize Your Letter</h2>
          <button
            type="button"
            className="pill-btn"
            onClick={onClose}
            style={{ padding: '6px 12px' }}
          >
            Done
          </button>
        </div>

        <div className="field-group">
          <label htmlFor="recipient-input">Recipient (Front Cover &amp; Letter)</label>
          <input
            id="recipient-input"
            type="text"
            value={data.recipient}
            placeholder="e.g. Alex"
            onChange={(e) => onChange({ ...data, recipient: e.target.value })}
          />
        </div>

        <div className="field-group">
          <label htmlFor="subtitle-input">Cover Tagline</label>
          <input
            id="subtitle-input"
            type="text"
            value={data.coverSubtitle}
            placeholder="e.g. A Christmas Letter"
            onChange={(e) => onChange({ ...data, coverSubtitle: e.target.value })}
          />
        </div>

        <div className="field-group">
          <label htmlFor="message-input">Your Christmas Letter</label>
          <textarea
            id="message-input"
            rows={7}
            value={data.message}
            onChange={(e) => onChange({ ...data, message: e.target.value })}
          />
        </div>

        <div className="field-group">
          <label htmlFor="sender-input">From</label>
          <input
            id="sender-input"
            type="text"
            value={data.sender}
            placeholder="Your name"
            onChange={(e) => onChange({ ...data, sender: e.target.value })}
          />
        </div>

        <div className="share-box">
          <p>
            Share a custom link so when he opens it, the card starts closed like a 1-page book with your letter inside.
          </p>
          <button type="button" className="pill-btn primary" onClick={handleCopy}>
            {copied ? 'Link Copied!' : 'Copy Shareable Link'}
          </button>
        </div>

        <button
          type="button"
          className="pill-btn"
          onClick={onReset}
          style={{ alignSelf: 'flex-start', fontSize: '12.5px' }}
        >
          Reset to Default
        </button>
      </aside>
    </div>
  )
}
