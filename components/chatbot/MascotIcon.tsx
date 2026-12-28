'use client';

import React from 'react';

interface MascotIconProps {
  size?: 'sm' | 'md' | 'lg';
}

export default function MascotIcon({ size = 'lg' }: MascotIconProps) {
  return (
    <span className={`pnx-fab-mascot is-${size}`} aria-hidden="true">
      <span className="pnx-fab-ear pnx-fab-ear-l" />
      <span className="pnx-fab-ear pnx-fab-ear-r" />
      <span className="pnx-fab-body">
        <span className="pnx-fab-sheen" />
        <span className="pnx-fab-eye pnx-fab-eye-l" />
        <span className="pnx-fab-eye pnx-fab-eye-r" />
        <span className="pnx-fab-smile" />
      </span>
    </span>
  );
}
