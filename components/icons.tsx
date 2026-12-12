// أيقونات الـ dock مرسومة SVG inline زي النسخة المعتمدة بالظبط.
export function DockMark() {
  return (
    <svg className="mark" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="aq-mark"><path d="M11.4 3L12 4.8V8.4L8.6 21.6H2.8Z"/><path d="M12.6 3L12 4.8V8.4L15.4 21.6H21.2Z"/><path d="M6.04 14.6H17.96L19.26 17.4H4.74Z"/></clipPath></defs><g clipPath="url(#aq-mark)"><rect width="24" height="24" fill="#fff"/><rect x="12" width="12" height="24" fill="#d4d4d4"/></g></svg>
  );
}

export function DockFolderIcon() {
  return (
    <svg className="dico" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="dq-fo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f8cff"/><stop offset="1" stopColor="#4050e2"/></linearGradient><linearGradient id="dq-fo-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28"/><stop offset=".6" stopColor="#fff" stopOpacity="0"/></linearGradient></defs><rect width="24" height="24" rx="7" fill="url(#dq-fo)"/><rect width="24" height="24" rx="7" fill="url(#dq-fo-l)"/><path d="M4.3 8.2a2.4 2.4 0 0 1 2.4-2.4h2.9c.7 0 1.3.3 1.7.9l.7 1h5.6a2.4 2.4 0 0 1 2.4 2.4v6a2.4 2.4 0 0 1-2.4 2.4H6.7a2.4 2.4 0 0 1-2.4-2.4V8.2Z" fill="#fff"/></svg>
  );
}

export function DockGridIcon() {
  return (
    <svg className="dico" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="dq-gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#59c0ff"/><stop offset="1" stopColor="#1a7de0"/></linearGradient><linearGradient id="dq-gr-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28"/><stop offset=".6" stopColor="#fff" stopOpacity="0"/></linearGradient></defs><rect width="24" height="24" rx="7" fill="url(#dq-gr)"/><rect width="24" height="24" rx="7" fill="url(#dq-gr-l)"/><rect x="4.7" y="4.7" width="6" height="6" rx="1.6" fill="#fff"/><rect x="13.3" y="4.7" width="6" height="6" rx="1.6" fill="#fff"/><rect x="4.7" y="13.3" width="6" height="6" rx="1.6" fill="#fff"/><rect x="13.3" y="13.3" width="6" height="6" rx="1.6" fill="#fff"/></svg>
  );
}

export function DockChatIcon() {
  return (
    <svg className="dico" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="dq-wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4ade80"/><stop offset="1" stopColor="#13a45b"/></linearGradient><linearGradient id="dq-wa-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28"/><stop offset=".6" stopColor="#fff" stopOpacity="0"/></linearGradient></defs><rect width="24" height="24" rx="7" fill="url(#dq-wa)"/><rect width="24" height="24" rx="7" fill="url(#dq-wa-l)"/><rect x="4.7" y="6.3" width="14.6" height="9.1" rx="3.1" fill="#fff"/><path d="M8.5 15.2h3.3l-3.3 3.2z" fill="#fff"/></svg>
  );
}

// أيقونات التواصل.
export function WhatsAppIcon() {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
  );
}

export function TikTokIcon() {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
  );
}

