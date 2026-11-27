import React from 'react';
export default function SectionTitle({ title, action = 'VIEW ALL' }) {
  return <div className="section-title"><h2>{title}</h2><button className="text-button" type="button">{action}<span> ↗</span></button></div>;
}
