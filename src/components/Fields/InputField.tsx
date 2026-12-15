type Props = {
  value: string;
  onChange: (value: string) => void;
  showError: boolean;
};

export const InputField = ({ value, onChange, showError }: Props) => {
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
      />
      {showError && <span className="error">Please enter a title</span>}
    </div>
  );
};
