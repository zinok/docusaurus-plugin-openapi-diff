import React from 'react';

export type ErrorMessageProps = {
  readonly message: string;
};

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => (
  <div className="alert alert--danger margin-bottom--md">{message}</div>
);
