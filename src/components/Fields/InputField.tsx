import { useState } from 'react';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export const InputField = ({ value, onChange }: Props) => {
  const [touched, setTouched] = useState(false);
  const hasError = touched && value.trim() === '';

  return (
    <div className="field">
      <label htmlFor="titleInput">Title:</label>
      <input
        id="titleInput"
        type="text"
        data-cy="titleInput"
        name="title"
        placeholder="Enter a title"
        value={value}
        onChange={event => onChange(event.target.value)}
        onBlur={() => setTouched(true)}
      />
      {hasError && <span className="error">Please enter a title</span>}
    </div>
  );
};
