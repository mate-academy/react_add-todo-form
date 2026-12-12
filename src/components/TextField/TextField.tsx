interface Props {
  title: string;
  hasError: boolean;
  onChange: (newValue: string) => void;
}

export const TextField: React.FC<Props> = ({ title, onChange, hasError }) => {
  return (
    <div className="field">
      <div className="control">
        <label htmlFor="titleInput" className="label">
          Title:
        </label>

        <input
          id="titleInput"
          type="text"
          className="input"
          placeholder="Enter a title"
          data-cy="titleInput"
          value={title}
          onChange={event => onChange(event.target.value)}
        />
      </div>

      {hasError && <span className="error">Please enter a title</span>}
    </div>
  );
};
