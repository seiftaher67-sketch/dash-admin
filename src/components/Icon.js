function Icon({ children, className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className}>
      {children}
    </svg>
  );
}

export function iconFor(name, className) {
  const props = { className };

  if (name === 'grid') {
    return <Icon {...props}><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" /></Icon>;
  }

  if (name === 'building') {
    return <Icon {...props}><path d="M5 21V4h14v17" /><path d="M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1" /></Icon>;
  }

  if (name === 'owner') {
    return <Icon {...props}><path d="M16 19a4 4 0 0 0-8 0" /><path d="M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /><path d="m17 11 2 2 4-5" /></Icon>;
  }

  if (name === 'users') {
    return <Icon {...props}><path d="M16 19a4 4 0 0 0-8 0" /><path d="M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /><path d="M22 19a3 3 0 0 0-5-2.2M2 19a3 3 0 0 1 5-2.2" /></Icon>;
  }

  if (name === 'doc') {
    return <Icon {...props}><path d="M7 3h8l4 4v14H7z" /><path d="M15 3v5h4M10 13h6M10 17h6" /></Icon>;
  }

  if (name === 'card') {
    return <Icon {...props}><path d="M3 7h18v10H3z" /><path d="M3 10h18M7 14h4" /></Icon>;
  }

  if (name === 'chat') {
    return <Icon {...props}><path d="M4 5h16v11H7l-3 3z" /><path d="M8 9h8M8 13h5" /></Icon>;
  }

  if (name === 'clock') {
    return <Icon {...props}><path d="M12 7v5l3 2" /><path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></Icon>;
  }

  if (name === 'tools') {
    return <Icon {...props}><path d="m14.7 6.3 3-3 3 3-3 3-3-3Z" /><path d="M3 21l7.5-7.5M14 14l7 7M3 3l6 6" /></Icon>;
  }

  if (name === 'bell') {
    return <Icon {...props}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></Icon>;
  }

  if (name === 'search') {
    return <Icon {...props}><path d="M21 21l-4.3-4.3" /><circle cx="11" cy="11" r="7" /></Icon>;
  }

  if (name === 'pin') {
    return <Icon {...props}><path d="M12 21s6-5.7 6-11A6 6 0 1 0 6 10c0 5.3 6 11 6 11Z" /><path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /></Icon>;
  }

  if (name === 'trash') {
    return <Icon {...props}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></Icon>;
  }

  if (name === 'edit') {
    return <Icon {...props}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></Icon>;
  }

  if (name === 'eye') {
    return <Icon {...props}><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></Icon>;
  }

  return <Icon {...props}><path d="M12 5v14M5 12h14" /></Icon>;
}

export default Icon;
