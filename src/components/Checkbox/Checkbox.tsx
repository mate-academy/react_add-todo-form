import React from 'react';

interface Props {
  completed: boolean;
  onChange: (isCheck: boolean) => void;
}

export const Checkbox: React.FC<Props> = ({ completed, onChange }) => {
  return (
    <div className="field">
      <div className="control">
        <label className="checkbox">
          <input
            type="checkbox"
            checked={completed}
            onChange={event => onChange(event.target.checked)}
          />
          Completed
        </label>
      </div>
    </div>
  );
};
