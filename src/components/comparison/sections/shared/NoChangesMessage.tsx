import Admonition from '@theme/Admonition';

type NoChangesMessageProps = {
  readonly message: string;
};

export const NoChangesMessage: React.FC<NoChangesMessageProps> = ({
  message,
}) => {
  return (
    <Admonition type="success" title="No changes detected">
      {message}
    </Admonition>
  );
};
