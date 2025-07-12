import React from 'react';

const RiskTooltip = ({ message }: { message: string }) => (
  <span className="ms-1 text-warning-emphasis" data-bs-toggle="tooltip" title={message} style={{ cursor: 'help' }}>
    <i className="bi bi-info-circle"></i>
  </span>
);

export default RiskTooltip;
